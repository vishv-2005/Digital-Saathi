const URL_CANDIDATE_RE =
  /(?<![\w@.-])(?:[a-z0-9-]{1,63}\.){1,6}(?:xyz|top|click|vip|icu|buzz|tk|work)\b(?:\/[^\s<>"\x27]*)?|(?:https?|javascript|data|vbscript):\/\/[^\s<>"']+|(?:javascript|data|vbscript):[^\s<>"']+|(?:www\.)[^\s<>"']+|(?:bit\.ly|tinyurl\.com|t\.co|goo\.gl|rb\.gy|cutt\.ly|is\.gd|ow\.ly|shorturl\.at)\/[^\s<>"']*/gi;

const SHORTENER_HOSTS = new Set([
  'bit.ly',
  'tinyurl.com',
  't.co',
  'goo.gl',
  'rb.gy',
  'cutt.ly',
  'is.gd',
  'ow.ly',
  'shorturl.at',
]);

const RISKY_TLDS = new Set([
  'top',
  'xyz',
  'click',
  'tk',
  'ml',
  'ga',
  'cf',
  'gq',
  'buzz',
  'work',
  'icu',
  'vip',
]);

const BRAND_IMPERSONATION_TOKENS = [
  'sbi',
  'hdfc',
  'icici',
  'axis',
  'kotak',
  'paytm',
  'phonepe',
  'gpay',
  'aadhaar',
  'uidai',
  'kyc',
  'epfo',
  'irctc',
  'incometax',
  'gov-in',
  'amazon-offer',
  'flipkart-offer',
];

const OFFICIAL_SUFFIXES = ['.gov.in', '.nic.in', '.sbi.co.in', '.onlinesbi.sbi', '.hdfcbank.com', '.icicibank.com'];

const IPV4_RE = /^\d{1,3}(?:\.\d{1,3}){3}$/;

function isOfficialHost(hostname) {
  return OFFICIAL_SUFFIXES.some((suffix) => hostname === suffix.slice(1) || hostname.endsWith(suffix));
}

function hasMixedScript(hostname) {
  const hasLatin = /[a-z]/i.test(hostname);
  const hasNonAscii = /[^\x00-\x7F]/.test(hostname);
  return hasLatin && hasNonAscii;
}

export function analyzeUrlsLocally(normalizedText) {
  const rawMatches = normalizedText.match(URL_CANDIDATE_RE) || [];
  const indicators = [];
  const seenRuleIds = new Set();
  let malformedCount = 0;

  const pushIndicator = (indicator) => {
    if (seenRuleIds.has(indicator.ruleId)) return;
    seenRuleIds.add(indicator.ruleId);
    indicators.push(indicator);
  };

  for (const raw of rawMatches) {
    const cleaned = raw.replace(/[.,!?;:)]+$/, '');
    const lowerRaw = cleaned.toLowerCase();

    if (
      lowerRaw.startsWith('javascript:') ||
      lowerRaw.startsWith('data:') ||
      lowerRaw.startsWith('vbscript:')
    ) {
      pushIndicator({
        ruleId: 'URL-01',
        source: 'url',
        type: 'dangerous_url_scheme',
        severity: 'high',
        messageKey: 'sms.warning.dangerousLink',
      });
      continue;
    }

    const withProtocol = /^https?:\/\//i.test(cleaned) ? cleaned : `https://${cleaned}`;
    let parsed;
    try {
      parsed = new URL(withProtocol);
    } catch {
      malformedCount += 1;
      pushIndicator({
        ruleId: 'URL-07',
        source: 'url',
        type: 'malformed_url',
        severity: 'medium',
        messageKey: 'sms.warning.malformedLink',
      });
      continue;
    }

    const hostname = (parsed.hostname || '').toLowerCase();
    if (!hostname || !hostname.includes('.')) {
      if (!IPV4_RE.test(hostname)) {
        malformedCount += 1;
        pushIndicator({
          ruleId: 'URL-07',
          source: 'url',
          type: 'malformed_url',
          severity: 'medium',
          messageKey: 'sms.warning.malformedLink',
        });
        continue;
      }
    }

    if (parsed.username || parsed.password) {
      pushIndicator({
        ruleId: 'URL-03',
        source: 'url',
        type: 'userinfo_url',
        severity: 'high',
        messageKey: 'sms.warning.deceptiveLink',
      });
    }

    if (IPV4_RE.test(hostname) || hostname.startsWith('[')) {
      pushIndicator({
        ruleId: 'URL-02',
        source: 'url',
        type: 'ip_url',
        severity: 'high',
        messageKey: 'sms.warning.ipLink',
      });
    }

    if (SHORTENER_HOSTS.has(hostname)) {
      pushIndicator({
        ruleId: 'URL-04',
        source: 'url',
        type: 'shortened_url',
        severity: 'medium',
        messageKey: 'sms.warning.shortenedLink',
      });
    }

    if (hostname.includes('xn--') || hasMixedScript(hostname)) {
      pushIndicator({
        ruleId: 'URL-05',
        source: 'url',
        type: 'punycode_or_mixed_script',
        severity: 'medium',
        messageKey: 'sms.warning.lookalikeLink',
      });
    }

    const tld = hostname.split('.').pop() || '';
    const hasRiskyTld = RISKY_TLDS.has(tld);
    const hasBrandToken =
      !isOfficialHost(hostname) &&
      BRAND_IMPERSONATION_TOKENS.some((token) => hostname.includes(token));

    if (hasRiskyTld || hasBrandToken) {
      pushIndicator({
        ruleId: 'URL-06',
        source: 'url',
        type: 'suspicious_domain',
        severity: 'medium',
        messageKey: 'sms.warning.suspiciousLink',
      });
    }
  }

  return {
    count: rawMatches.length,
    malformedCount,
    hasSuspiciousUrl: indicators.length > 0,
    indicators,
  };
}
