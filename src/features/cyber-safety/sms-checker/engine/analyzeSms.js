import { ENGINE_VERSION, RISK_LEVELS } from './constants.js';
import { validateSmsInput, normalizeSmsText } from './normalize.js';
import { ORIGINAL_SCAM_PATTERNS, evaluateOriginalRules } from './originalRules.js';
import { evaluateExtendedRules } from './multilingualRules.js';
import { analyzeUrlsLocally } from './urlAnalyzer.js';

const RISK_LABEL_KEYS = Object.freeze({
  [RISK_LEVELS.LOW]: 'sms.risk.low',
  [RISK_LEVELS.MEDIUM]: 'sms.risk.medium',
  [RISK_LEVELS.HIGH]: 'sms.risk.high',
  [RISK_LEVELS.UNKNOWN]: 'sms.risk.unknown',
});

function selectRecommendations(riskLevel, categories, urlSummary) {
  if (riskLevel === RISK_LEVELS.UNKNOWN) {
    return ['sms.advice.checkInputAndRetry'];
  }
  if (riskLevel === RISK_LEVELS.LOW) {
    return [
      'sms.advice.stayAlertAlways',
      'sms.advice.neverShareOtp',
      'sms.advice.verifyOfficialSource',
    ];
  }

  const recs = new Set([
    'sms.advice.neverShareOtp',
    'sms.advice.verifyOfficialSource',
    'sms.advice.doNotPayUnderPressure',
  ]);

  if (urlSummary.count > 0 || urlSummary.hasSuspiciousUrl) {
    recs.add('sms.advice.doNotClickLinks');
  }

  if (
    categories.includes('banking_fraud') ||
    categories.includes('upi_fraud') ||
    categories.includes('kyc_fraud') ||
    categories.includes('otp_theft')
  ) {
    recs.add('sms.advice.contactBankOfficial');
  }

  recs.add('sms.advice.askTrustedPerson');
  recs.add('sms.advice.report1930');

  return Array.from(recs);
}

/**
 * Deterministic, client-side, privacy-preserving SMS fraud analyzer.
 * Never returns raw SMS content, never makes network calls, never persists data.
 */
export function analyzeSms({ message } = {}) {
  const validation = validateSmsInput(message);
  if (!validation.ok) {
    return {
      engineVersion: ENGINE_VERSION,
      riskLevel: RISK_LEVELS.UNKNOWN,
      riskLabelKey: RISK_LABEL_KEYS[RISK_LEVELS.UNKNOWN],
      categories: [],
      indicators: [],
      recommendationKeys: selectRecommendations(RISK_LEVELS.UNKNOWN, [], {
        count: 0,
        hasSuspiciousUrl: false,
        malformedCount: 0,
      }),
      disclaimerKey: 'sms.disclaimer',
      analysisStatus: validation.status,
      errorKey: validation.errorKey,
      urlSummary: {
        count: 0,
        hasSuspiciousUrl: false,
        malformedCount: 0,
      },
    };
  }

  const { normalized } = normalizeSmsText(message);
  const original = evaluateOriginalRules(normalized);
  const extended = evaluateExtendedRules(normalized);
  const urlAnalysis = analyzeUrlsLocally(normalized);

  const indicators = [];
  const seenMessageKeys = new Set();
  const categories = new Set(extended.categories);

  const addIndicator = (ind) => {
    // Deduplicate identical warning messageKeys while preserving highest severity
    if (seenMessageKeys.has(ind.messageKey)) return;
    seenMessageKeys.add(ind.messageKey);
    indicators.push(ind);
  };

  // Add extended indicators first (context-aware & multilingual)
  for (const ind of extended.indicators) {
    addIndicator(ind);
  }

  // Add URL indicators
  for (const ind of urlAnalysis.indicators) {
    addIndicator(ind);
    categories.add('phishing_link');
  }

  // Add original regex indicators (respecting defensive advice suppression for ORIG-RX-04)
  for (const origRule of original.matchedRegexes) {
    if (origRule.id === 'ORIG-RX-04' && extended.defensive) {
      continue;
    }
    const meta = ORIGINAL_SCAM_PATTERNS.find((r) => r.id === origRule.id);
    if (meta) {
      addIndicator({
        ruleId: meta.id,
        source: 'original',
        type: meta.type,
        severity: meta.severity,
        messageKey: meta.messageKey,
      });
    }
  }

  // Note: Bare original keywords (ORIG-KW-*) alone do NOT trigger high/medium risk
  // to avoid false positives on legitimate bank/OTP/Aadhaar notifications.
  if (original.matchedKeywords.length > 0 && indicators.length > 0) {
    if (original.messageType === 'financial') categories.add('banking_fraud');
    if (original.messageType === 'identity') categories.add('identity_theft');
  }

  const highCount = indicators.filter((i) => i.severity === 'high').length;
  const mediumCount = indicators.filter((i) => i.severity === 'medium').length;
  const distinctTypes = new Set(indicators.map((i) => i.type)).size;

  let riskLevel = RISK_LEVELS.LOW;
  if (
    highCount >= 1 ||
    mediumCount >= 2 ||
    (mediumCount >= 1 && urlAnalysis.hasSuspiciousUrl && distinctTypes >= 2)
  ) {
    riskLevel = RISK_LEVELS.HIGH;
  } else if (mediumCount >= 1) {
    riskLevel = RISK_LEVELS.MEDIUM;
  }

  const categoryList = Array.from(categories);
  const urlSummary = {
    count: urlAnalysis.count,
    hasSuspiciousUrl: urlAnalysis.hasSuspiciousUrl,
    malformedCount: urlAnalysis.malformedCount,
  };

  return {
    engineVersion: ENGINE_VERSION,
    riskLevel,
    riskLabelKey: RISK_LABEL_KEYS[riskLevel],
    categories: categoryList,
    indicators,
    recommendationKeys: selectRecommendations(riskLevel, categoryList, urlSummary),
    disclaimerKey: 'sms.disclaimer',
    analysisStatus: 'completed',
    errorKey: null,
    urlSummary,
  };
}
