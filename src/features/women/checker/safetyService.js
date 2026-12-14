import { analyzeMessageLocally } from './messageRules';
import { analyzeLinkLocally } from './linkRules';
import { CHECKER_TRANSLATIONS } from './checkerTranslations';

/**
 * Optional analysis service wrapper.
 *
 * By default everything stays on the device and uses the transparent local
 * rule sets. If VITE_WOMEN_SAFETY_API points to a trusted endpoint, the text
 * can be sent there instead. The URL itself is still never opened or fetched.
 *
 * Set VITE_WOMEN_SAFETY_API only if you operate that service and have told
 * users what it does. Never point it at a third-party URL.
 */
const ENDPOINT = import.meta.env?.VITE_WOMEN_SAFETY_API || '';

function localAnalyze(type, text, language = 'en') {
  return type === 'message'
    ? analyzeMessageLocally(text, language)
    : analyzeLinkLocally(text, language);
}

function withLocalFallback(type, text, reason, language = 'en') {
  const local = localAnalyze(type, text, language);
  const note =
    CHECKER_TRANSLATIONS[language]?.service?.fallbackNote ||
    ' The optional analysis service was unavailable, so this result is from the local checker.';
  return {
    ...local,
    fallback: true,
    fallbackReason: reason,
    disclaimer: `${local.disclaimer}${note}`,
  };
}

async function analyzeWithApi(type, text, language = 'en') {
  try {
    const controller = typeof AbortController === 'function' ? new AbortController() : null;
    const timer = controller
      ? window.setTimeout(() => controller.abort(), 7000)
      : null;

    let response;
    try {
      response = await fetch(ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ type, text, language }),
        signal: controller?.signal,
      });
    } finally {
      if (timer) window.clearTimeout(timer);
    }

    if (!response.ok) {
      return withLocalFallback(type, text, `The analysis service returned ${response.status}.`, language);
    }

    const data = await response.json();
    if (!data || typeof data !== 'object' || typeof data.score !== 'number') {
      return withLocalFallback(type, text, 'The analysis service returned an unexpected result.', language);
    }

    const score = Math.max(0, Math.min(100, Math.round(data.score)));
    const risk = ['LOW', 'MEDIUM', 'HIGH'].includes(data.risk)
      ? data.risk
      : score >= 70
        ? 'HIGH'
        : score >= 35
          ? 'MEDIUM'
          : 'LOW';

    return {
      ...data,
      type,
      source: 'api',
      score,
      risk,
      matched: Array.isArray(data.matched) ? data.matched : [],
      checks: Array.isArray(data.checks) ? data.checks : [],
      actions: Array.isArray(data.actions) ? data.actions : [],
      disclaimer:
        data.disclaimer ||
        'Analysed by the configured service. This is educational guidance, not a guarantee or legal advice.',
    };
  } catch {
    return withLocalFallback(
      type,
      text,
      'The optional analysis service could not be reached.',
      language
    );
  }
}

export function analyzeSafetyText(type, text, language = 'en') {
  if (!ENDPOINT) {
    return Promise.resolve(localAnalyze(type, text, language));
  }
  return analyzeWithApi(type, text, language);
}

export function isRemoteAnalysisConfigured() {
  return Boolean(ENDPOINT);
}
