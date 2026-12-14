/**
 * Transparent, local link-text inspector for the Women portal.
 *
 * Safety rules for this module:
 *  - It only looks at the characters in the URL text.
 *  - It never fetches, opens, previews, resolves or follows the address.
 *  - Nothing is sent to a server and nothing is stored.
 *
 * Scoring: matched weights are added and capped at 100.
 * Dangerous schemes and installable files floor the score at 75.
 */

import { CHECKER_TRANSLATIONS } from './checkerTranslations';

const RISK_HIGH = 45;
const RISK_MEDIUM = 20;

const SHORTENERS = [
  'bit.ly',
  'tinyurl.com',
  't.co',
  'rb.gy',
  'cutt.ly',
  'is.gd',
  'shorturl.at',
  'tiny.cc',
  'rebrand.ly',
  'ow.ly',
  'buff.ly',
  'shorte.st',
  'adf.ly',
  'bit.do',
  'v.gd',
  's.id',
  'clck.ru',
];

const RISKY_TLDS = new Set([
  'xyz',
  'top',
  'click',
  'link',
  'shop',
  'site',
  'online',
  'live',
  'icu',
  'buzz',
  'rest',
  'fit',
  'tk',
  'ml',
  'ga',
  'cf',
  'gq',
  'work',
  'loan',
  'win',
  'bid',
  'date',
  'review',
  'country',
  'stream',
  'download',
]);

const FREE_HOSTS = [
  'weebly.com',
  'wixsite.com',
  'blogspot.com',
  'wordpress.com',
  'github.io',
  'netlify.app',
  'vercel.app',
  'pages.dev',
  'glitch.me',
  'web.app',
  'firebaseapp.com',
];

const BRANDS = [
  { token: 'paytm', domains: ['paytm.com', 'paytmbank.com'] },
  { token: 'phonepe', domains: ['phonepe.com'] },
  { token: 'googlepay', domains: ['google.com', 'google.co.in'] },
  { token: 'sbi', domains: ['sbi.co.in', 'onlinesbi.sbi', 'sbicard.com'] },
  { token: 'hdfc', domains: ['hdfcbank.com', 'hdfc.com'] },
  { token: 'icici', domains: ['icicibank.com', 'icici.com'] },
  { token: 'axis', domains: ['axisbank.com'] },
  { token: 'kotak', domains: ['kotak.com', 'kotakbank.com'] },
  { token: 'rbi', domains: ['rbi.org.in'] },
  { token: 'amazon', domains: ['amazon.in', 'amazon.com'] },
  { token: 'flipkart', domains: ['flipkart.com'] },
  { token: 'myntra', domains: ['myntra.com'] },
  { token: 'irctc', domains: ['irctc.co.in', 'irctc.com'] },
  { token: 'uidai', domains: ['uidai.gov.in'] },
  { token: 'aadhaar', domains: ['uidai.gov.in'] },
  { token: 'incometax', domains: ['incometax.gov.in', 'incometaxindia.gov.in'] },
  { token: 'gst', domains: ['gst.gov.in'] },
  { token: 'epfo', domains: ['epfindia.gov.in'] },
  { token: 'whatsapp', domains: ['whatsapp.com', 'wa.me'] },
  { token: 'facebook', domains: ['facebook.com', 'fb.com'] },
  { token: 'instagram', domains: ['instagram.com'] },
  { token: 'netflix', domains: ['netflix.com'] },
  { token: 'airtel', domains: ['airtel.in'] },
  { token: 'jio', domains: ['jio.com', 'jiomart.com'] },
  { token: 'vodafone', domains: ['vodafone.in', 'vi.in'] },
  { token: 'lic', domains: ['licindia.in'] },
  { token: 'indiapost', domains: ['indiapost.gov.in'] },
  { token: 'blue dart', domains: ['bluedart.com'] },
  { token: 'bluedart', domains: ['bluedart.com'] },
  { token: 'delhivery', domains: ['delhivery.com'] },
  { token: 'dtdc', domains: ['dtdc.in'] },
];

const CREDENTIAL_WORDS = /(?:login|log-in|signin|sign-in|verify|verification|kyc|account|update|secure|security|password|otp|pin|unlock|validate|confirm)/i;
const PAYMENT_WORDS = /(?:payment|pay|refund|reward|cashback|prize|lottery|winner|win|gift|claim|bonus|offer|free|discount|wallet)/i;
const REDIRECT_PARAMS = /(?:^|[?&])(?:url|redirect|redirect_uri|next|target|continue|return|returnurl|goto)=/i;

function normalizeHost(host) {
  return String(host || '').toLowerCase().replace(/\.$/, '');
}

function isIpHost(host) {
  return /^\d{1,3}(?:\.\d{1,3}){3}$/.test(host) || host.includes(':');
}

function hasNonAscii(value) {
  return /[^\u0000-\u007f]/.test(value);
}

function registrableDomain(host) {
  const labels = host.split('.').filter(Boolean);
  if (labels.length <= 2) return host;
  // This is intentionally approximate: enough for a transparent warning, not a DNS lookup.
  const secondLevel = labels[labels.length - 2];
  if (['co', 'com', 'net', 'org', 'gov', 'ac', 'edu', 'nic'].includes(secondLevel)) {
    return labels.slice(-3).join('.');
  }
  return labels.slice(-2).join('.');
}

function hostMatchesDomain(host, domain) {
  return host === domain || host.endsWith(`.${domain}`);
}

function findBrand(host, pathAndQuery) {
  const compactHost = host.replace(/[^a-z0-9]/g, '');
  const compactPath = pathAndQuery.replace(/[^a-z0-9]/g, '');
  for (const brand of BRANDS) {
    const token = brand.token.replace(/[^a-z0-9]/g, '');
    const inHost = compactHost.includes(token);
    const inPath = compactPath.includes(token);
    if (!inHost && !inPath) continue;
    const official = brand.domains.some((domain) => hostMatchesDomain(host, domain));
    return { brand, inHost, inPath, official };
  }
  return null;
}

function parseLink(raw) {
  const trimmed = String(raw || '').trim();
  if (!trimmed) return null;
  let candidate = trimmed;
  const hasScheme = /^[a-z][a-z0-9+.-]*:/i.test(candidate);
  if (!hasScheme) candidate = `http://${candidate}`;

  try {
    const url = new URL(candidate);
    const scheme = url.protocol.replace(':', '').toLowerCase();
    const host = normalizeHost(url.hostname);
    const isWebScheme = scheme === 'http' || scheme === 'https';
    return {
      raw: trimmed,
      scheme,
      isWebScheme,
      host,
      hostWithPort: normalizeHost(url.host),
      port: url.port,
      pathname: url.pathname || '/',
      search: url.search || '',
      pathAndQuery: `${url.pathname || '/'}${url.search || ''}`,
      labels: host.split('.').filter(Boolean),
      tld: host.split('.').filter(Boolean).pop() || '',
      registrable: registrableDomain(host),
      hrefForParsingOnly: url.href,
      hasScheme,
    };
  } catch {
    return null;
  }
}

const RULES = [
  {
    id: 'script-scheme',
    label: 'Uses javascript: or data: instead of a normal web address',
    weight: 40,
    critical: true,
    category: 'Dangerous link',
    test: ({ parsed }) => {
      if (!parsed || !['javascript', 'data', 'vbscript', 'file'].includes(parsed.scheme)) return '';
      return `${parsed.scheme}:`;
    },
  },
  {
    id: 'executable-file',
    label: 'Points to an app, executable or archive file',
    weight: 25,
    critical: true,
    category: 'Malware risk',
    test: ({ parsed }) => {
      const match = parsed?.pathname.match(/\.(?:apk|exe|msi|scr|bat|cmd|vbs|js|jar|zip|rar|7z)(?:$|[?#])/i);
      return match ? match[0] : '';
    },
  },
  {
    id: 'ip-address',
    label: 'Uses a raw IP address instead of a domain name',
    weight: 18,
    critical: false,
    category: 'Hidden destination',
    test: ({ parsed }) => (parsed && isIpHost(parsed.host) ? parsed.host : ''),
  },
  {
    id: 'brand-in-host',
    label: "A brand name appears in a domain that is not the brand's official domain",
    weight: 18,
    critical: false,
    category: 'Brand impersonation',
    test: ({ parsed, brand }) =>
      parsed && brand && brand.inHost && !brand.official ? brand.brand.token : '',
  },
  {
    id: 'shortener',
    label: 'Uses a link shortener that hides the destination',
    weight: 16,
    critical: false,
    category: 'Hidden destination',
    test: ({ parsed }) => {
      if (!parsed) return '';
      return SHORTENERS.find((shortener) => hostMatchesDomain(parsed.host, shortener)) || '';
    },
  },
  {
    id: 'at-symbol',
    label: 'Uses @ in the address to hide the real destination',
    weight: 15,
    critical: false,
    category: 'Hidden destination',
    test: ({ raw }) => {
      const beforePath = raw.split(/[/?#]/)[0] || '';
      return beforePath.includes('@') ? '@' : '';
    },
  },
  {
    id: 'punycode',
    label: 'Uses a punycode (xn--) host, often used for lookalike domains',
    weight: 14,
    critical: false,
    category: 'Lookalike domain',
    test: ({ parsed }) => (parsed?.host.includes('xn--') ? parsed.host : ''),
  },
  {
    id: 'risky-tld',
    label: 'Uses a top-level domain commonly seen in scam links',
    weight: 12,
    critical: false,
    category: 'High-risk domain',
    test: ({ parsed }) => (parsed && RISKY_TLDS.has(parsed.tld) ? `.${parsed.tld}` : ''),
  },
  {
    id: 'unicode-host',
    label: 'Host contains non-English lookalike characters',
    weight: 12,
    critical: false,
    category: 'Lookalike domain',
    test: ({ parsed }) => (parsed && hasNonAscii(parsed.host) ? parsed.host : ''),
  },
  {
    id: 'encoded-trick',
    label: 'Contains encoded characters that can disguise the path',
    weight: 12,
    critical: false,
    category: 'Hidden destination',
    test: ({ raw }) => {
      const match = raw.match(/%00|%2f|%5c|%252f|%255c|%2e%2e/i);
      return match ? match[0] : '';
    },
  },
  {
    id: 'credential-words',
    label: 'Contains login, verify, KYC or account wording',
    weight: 10,
    critical: false,
    category: 'Credential phishing',
    test: ({ parsed }) => {
      const match = `${parsed?.host || ''}${parsed?.pathAndQuery || ''}`.match(CREDENTIAL_WORDS);
      return match ? match[0] : '';
    },
  },
  {
    id: 'payment-words',
    label: 'Contains payment, refund, prize or offer wording',
    weight: 9,
    critical: false,
    category: 'Payment scam',
    test: ({ parsed }) => {
      const match = `${parsed?.host || ''}${parsed?.pathAndQuery || ''}`.match(PAYMENT_WORDS);
      return match ? match[0] : '';
    },
  },
  {
    id: 'status-subdomain',
    label: 'Starts with a security-themed subdomain such as secure- or verify-',
    weight: 9,
    critical: false,
    category: 'Brand impersonation',
    test: ({ parsed }) => {
      const first = parsed?.labels?.[0] || '';
      return /^(?:secure|security|verify|verification|login|account|update|auth|signin|banking|support)-/i.test(first)
        ? first
        : '';
    },
  },
  {
    id: 'redirect-param',
    label: 'Contains a redirect parameter that can hide the destination',
    weight: 9,
    critical: false,
    category: 'Hidden destination',
    test: ({ parsed }) => {
      const match = `?${parsed?.search?.replace(/^\?/, '') || ''}`.match(REDIRECT_PARAMS);
      return match ? match[0].replace(/^[?&]/, '') : '';
    },
  },
  {
    id: 'too-many-subdomains',
    label: 'Uses an unusually deep subdomain chain',
    weight: 8,
    critical: false,
    category: 'Hidden destination',
    test: ({ parsed }) => (parsed && parsed.labels.length >= 5 ? `${parsed.labels.length} parts` : ''),
  },
  {
    id: 'hyphen-heavy',
    label: 'Host uses several hyphens, a common lookalike pattern',
    weight: 8,
    critical: false,
    category: 'Lookalike domain',
    test: ({ parsed }) => {
      const count = (parsed?.host.match(/-/g) || []).length;
      return count >= 2 ? `${count} hyphens` : '';
    },
  },
  {
    id: 'double-slash',
    label: 'Contains a suspicious double slash or backslash in the path',
    weight: 8,
    critical: false,
    category: 'Hidden destination',
    test: ({ parsed, raw }) => {
      if (raw.includes('\\')) return '\\';
      return parsed?.pathname.includes('//') ? '//' : '';
    },
  },
  {
    id: 'brand-in-path',
    label: 'A brand name appears only in the path or query, not in the real domain',
    weight: 7,
    critical: false,
    category: 'Brand impersonation',
    test: ({ brand }) => (brand && brand.inPath && !brand.inHost && !brand.official ? brand.brand.token : ''),
  },
  {
    id: 'long-url',
    label: 'Address is unusually long',
    weight: 7,
    critical: false,
    category: 'Hidden destination',
    test: ({ raw }) => (raw.length >= 120 ? `${raw.length} characters` : ''),
  },
  {
    id: 'digits-in-host',
    label: 'Host contains many digits',
    weight: 6,
    critical: false,
    category: 'Lookalike domain',
    test: ({ parsed }) => {
      const count = (parsed?.host.match(/\d/g) || []).length;
      return count >= 3 ? `${count} digits` : '';
    },
  },
  {
    id: 'free-hosting',
    label: 'Uses a free hosting or page-builder subdomain',
    weight: 6,
    critical: false,
    category: 'Unverified website',
    test: ({ parsed }) => {
      if (!parsed) return '';
      return FREE_HOSTS.find((domain) => hostMatchesDomain(parsed.host, domain)) || '';
    },
  },
  {
    id: 'nonstandard-port',
    label: 'Uses a non-standard port number',
    weight: 10,
    critical: false,
    category: 'Hidden destination',
    test: ({ parsed }) => {
      if (!parsed?.port) return '';
      return ['80', '443'].includes(parsed.port) ? '' : `:${parsed.port}`;
    },
  },
  {
    id: 'no-https',
    label: 'Does not use a secure https:// connection',
    weight: 10,
    critical: false,
    category: 'Insecure connection',
    test: ({ parsed }) => (parsed && parsed.scheme === 'http' ? 'http://' : ''),
  },
  {
    id: 'no-dot-host',
    label: 'Host has no dot, so it is not a normal public website',
    weight: 10,
    critical: false,
    category: 'Invalid address',
    test: ({ parsed }) =>
      parsed && parsed.isWebScheme && parsed.host && !parsed.host.includes('.') && parsed.host !== 'localhost'
        ? parsed.host
        : '',
  },
];

const CRITICAL_RULE_IDS = new Set(
  RULES.filter((rule) => rule.critical).map((rule) => rule.id)
);

function riskFromScore(score) {
  if (score >= RISK_HIGH) return 'HIGH';
  if (score >= RISK_MEDIUM) return 'MEDIUM';
  return 'LOW';
}

function buildActions(risk, matchedIds, _matched, language = 'en') {
  const txt = CHECKER_TRANSLATIONS[language]?.linkText;
  const actions = [];

  if (matchedIds.has('script-scheme') || matchedIds.has('executable-file')) {
    actions.push(
      txt?.actionDanger ||
        'Do not open this link or install any file it offers. Close the message and delete it if it came from an unknown sender.'
    );
  }
  if (matchedIds.has('brand-in-host') || matchedIds.has('brand-in-path') || matchedIds.has('status-subdomain')) {
    actions.push(
      txt?.actionBrand ||
        'Open the official app or type the organisation’s official website address yourself instead of using this link.'
    );
  }
  if (
    matchedIds.has('credential-words') ||
    matchedIds.has('payment-words') ||
    matchedIds.has('shortener') ||
    matchedIds.has('at-symbol')
  ) {
    actions.push(
      txt?.actionCred ||
        'Never enter passwords, OTPs, PINs, card details or personal information after tapping a link you did not expect.'
    );
  }
  if (matchedIds.has('redirect-param') || matchedIds.has('encoded-trick') || matchedIds.has('double-slash')) {
    actions.push(
      txt?.actionRedirect ||
        'Treat the visible address as unreliable. It may redirect to a different website than it appears to show.'
    );
  }
  if (matchedIds.has('no-https')) {
    actions.push(
      txt?.actionNoHttps ||
        'Avoid entering any information on a page without https://. The connection is not secure.'
    );
  }
  if (matchedIds.has('shortener')) {
    actions.push(
      txt?.actionShortener ||
        'Ask the sender for the full destination, or find the official page yourself rather than unpacking the short link.'
    );
  }
  if (!actions.length) {
    actions.push(
      txt?.actionDefault ||
        'Do not tap, open, preview or share this link until you have verified the sender and the official website through a separate channel.'
    );
  }
  if (risk !== 'LOW') {
    actions.push(
      txt?.actionOpened ||
        'If you already opened the link, close the page, do not enter anything, and follow the “I clicked a link” emergency guide.'
    );
  }
  actions.push(
    txt?.actionReport ||
      'Report a suspicious link to the platform or to cybercrime.gov.in. For money lost, call 1930 immediately.'
  );
  return [...new Set(actions)];
}

function buildExplanation({ risk, matched, critical, category }, language = 'en') {
  const txt = CHECKER_TRANSLATIONS[language]?.linkText;
  if (!matched.length) {
    return (
      txt?.explainNone ||
      'No known warning pattern matched the text you entered. That does not prove the link is safe: a new scam can use a clean-looking address. Verify the sender and type the official website address yourself.'
    );
  }
  if (critical) {
    return (
      txt?.explainCritical ||
      'This link uses a dangerous address type or points to an installable file. Opening it can run code or install malware. The score is deliberately floored at 75 for this signal.'
    );
  }
  if (risk === 'HIGH') {
    return txt?.explainHigh
      ? txt.explainHigh.replace('{count}', String(matched.length)).replace('{category}', category)
      : `This link matches ${matched.length} warning pattern${matched.length === 1 ? '' : 's'}, led by ${category.toLowerCase()}. Treat it as unsafe until you verify it through an official app or a website address you type yourself.`;
  }
  if (risk === 'MEDIUM') {
    return txt?.explainMedium
      ? txt.explainMedium.replace('{count}', String(matched.length)).replace('{category}', category)
      : `This link matches ${matched.length} warning pattern${matched.length === 1 ? '' : 's'}, including ${category.toLowerCase()}. It may be legitimate, but slow down and verify before tapping or entering anything.`;
  }
  return (
    txt?.explainLow ||
    'Only a mild warning pattern matched. This is not proof of fraud, but avoid entering personal information unless you are certain of the destination.'
  );
}

function emptyChecks(language = 'en') {
  const ruleTrans = CHECKER_TRANSLATIONS[language]?.linkRules || {};
  return RULES.map((rule) => ({
    id: rule.id,
    label: ruleTrans[rule.id]?.label || rule.label,
    weight: rule.weight,
    critical: Boolean(rule.critical),
    category: ruleTrans[rule.id]?.category || rule.category,
    matched: false,
    evidence: '',
  }));
}

export function analyzeLinkLocally(text, language = 'en') {
  const input = String(text || '').trim();
  const trans = CHECKER_TRANSLATIONS[language];
  const ruleTrans = trans?.linkRules || {};
  const txt = trans?.linkText;

  if (!input) {
    return {
      type: 'link',
      source: 'local',
      score: 0,
      risk: 'LOW',
      category: txt?.noLinkCategory || 'No link entered',
      critical: false,
      parsed: null,
      matched: [],
      checks: emptyChecks(language),
      explanation:
        txt?.noLinkExplanation ||
        'Paste the link as text to inspect its address without opening it.',
      actions: [
        txt?.noLinkAction ||
          'Paste the URL text only. Never tap a suspicious link to test it.',
      ],
      disclaimer:
        txt?.disclaimerEmpty ||
        'Local URL-text analysis. The link is never opened, fetched, previewed or followed. Nothing is uploaded or stored.',
    };
  }

  const parsed = parseLink(input);
  const brand = parsed ? findBrand(parsed.host, parsed.pathAndQuery) : null;

  if (!parsed) {
    return {
      type: 'link',
      source: 'local',
      score: 25,
      risk: 'MEDIUM',
      category: txt?.unrecognisedCategory || 'Unrecognised link text',
      critical: false,
      parsed: null,
      matched: [],
      checks: emptyChecks(language),
      explanation:
        txt?.unrecognisedExplanation ||
        'This does not look like a complete web address. That may be a typo, an incomplete message, or deliberately broken text. Do not guess or open it.',
      actions: txt?.unrecognisedActions || [
        'Check the full text of the message and copy the complete address if one is present.',
        'Do not add missing letters or guess a website address from a suspicious message.',
        'Verify through the organisation’s official app or a website address you type yourself.',
      ],
      disclaimer:
        txt?.disclaimerEmpty ||
        'Local URL-text analysis. The link is never opened, fetched, previewed or followed. Nothing is uploaded or stored.',
    };
  }

  const checks = RULES.map((rule) => {
    let evidence = '';
    try {
      evidence = rule.test({ parsed, raw: input, brand }) || '';
    } catch {
      evidence = '';
    }
    return {
      id: rule.id,
      label: ruleTrans[rule.id]?.label || rule.label,
      weight: rule.weight,
      critical: Boolean(rule.critical),
      category: ruleTrans[rule.id]?.category || rule.category,
      matched: Boolean(evidence),
      evidence: String(evidence).slice(0, 100),
    };
  });

  const matched = checks.filter((check) => check.matched);
  const matchedIds = new Set(matched.map((check) => check.id));
  const critical = matched.some((check) => check.critical);
  const rawScore = matched.reduce((sum, check) => sum + check.weight, 0);
  const score = Math.min(100, critical ? Math.max(rawScore, 75) : rawScore);
  const risk = riskFromScore(score);
  const topMatch = [...matched].sort((a, b) => b.weight - a.weight)[0];
  const category = topMatch ? topMatch.category : txt?.noWarningCategory || 'No warning pattern matched';

  return {
    type: 'link',
    source: 'local',
    score,
    risk,
    category,
    critical,
    parsed: {
      host: parsed.hostWithPort,
      domain: parsed.registrable,
      scheme: parsed.scheme,
      tld: parsed.tld,
      path: parsed.pathname,
      query: parsed.search,
    },
    matched,
    checks,
    explanation: buildExplanation({ risk, matched, critical, category }, language),
    actions: buildActions(risk, matchedIds, matched, language),
    disclaimer:
      txt?.disclaimerFull ||
      'Local URL-text analysis. The link is never opened, fetched, previewed or followed. This is educational guidance, not a guarantee or legal advice.',
    criticalRuleIds: [...CRITICAL_RULE_IDS],
  };
}
