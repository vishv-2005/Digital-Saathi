/**
 * Direct JavaScript port of the original detection rules from:
 * https://github.com/securitywithhem/Fake-SMS-Detection-System.git
 * Commit: f66092f6ba77d683233c2eff301e4899ba541e5c
 * File: Fake Sms Detection System/final_script.py
 */

export const ORIGINAL_GOVERNMENT_KEYWORDS = Object.freeze([
  { id: 'ORIG-KW-01', keyword: 'aadhaar', category: 'identity' },
  { id: 'ORIG-KW-02', keyword: 'pan card', category: 'identity' },
  { id: 'ORIG-KW-03', keyword: 'income tax', category: 'government' },
  { id: 'ORIG-KW-04', keyword: 'gst', category: 'government' },
  { id: 'ORIG-KW-05', keyword: 'epf', category: 'government' },
  { id: 'ORIG-KW-06', keyword: 'pm kisan', category: 'government' },
  { id: 'ORIG-KW-07', keyword: 'pmjay', category: 'government' },
  { id: 'ORIG-KW-08', keyword: 'uidai', category: 'identity' },
  { id: 'ORIG-KW-09', keyword: 'itr', category: 'government' },
  { id: 'ORIG-KW-10', keyword: 'seva kendra', category: 'government' },
  { id: 'ORIG-KW-11', keyword: 'kyc', category: 'kyc' },
  { id: 'ORIG-KW-12', keyword: 'upi', category: 'financial' },
  { id: 'ORIG-KW-13', keyword: 'bank', category: 'financial' },
  { id: 'ORIG-KW-14', keyword: 'neft', category: 'financial' },
  { id: 'ORIG-KW-15', keyword: 'rtgs', category: 'financial' },
  { id: 'ORIG-KW-16', keyword: 'voter id', category: 'identity' },
  { id: 'ORIG-KW-17', keyword: 'pf withdrawal', category: 'financial' },
  { id: 'ORIG-KW-18', keyword: 'tax refund', category: 'government' },
]);

export const ORIGINAL_SCAM_PATTERNS = Object.freeze([
  {
    id: 'ORIG-RX-01',
    source: '\\b(verify|update|reactivate)\\b.*\\b(aadhaar|pan|kyc)\\b',
    regex: /\b(verify|update|reactivate)\b.*\b(aadhaar|pan|kyc)\b/,
    type: 'kyc_impersonation',
    severity: 'high',
    messageKey: 'sms.warning.kycThreat',
  },
  {
    id: 'ORIG-RX-02',
    source: '\\b(won|winner|prize|reward)\\b.*\\b(gov|government|india)\\b',
    regex: /\b(won|winner|prize|reward)\b.*\b(gov|government|india)\b/,
    type: 'lottery_prize',
    severity: 'high',
    messageKey: 'sms.warning.lotteryPrize',
  },
  {
    id: 'ORIG-RX-03',
    source: '\\b(urgent|immediate)\\b.*\\b(action|response)\\b',
    regex: /\b(urgent|immediate)\b.*\b(action|response)\b/,
    type: 'urgency_pressure',
    severity: 'medium',
    messageKey: 'sms.warning.urgency',
  },
  {
    id: 'ORIG-RX-04',
    source: '\\b(otp|password|pin)\\b.*\\b(share|provide|enter)\\b',
    regex: /\b(otp|password|pin)\b.*\b(share|provide|enter)\b/,
    type: 'credential_request',
    severity: 'high',
    messageKey: 'sms.warning.otpRequest',
  },
  {
    id: 'ORIG-RX-05',
    source: '\\b\\d{4}[\\s-]?\\d{4}[\\s-]?\\d{4}\\b',
    regex: /\b\d{4}[\s-]?\d{4}[\s-]?\d{4}\b/,
    type: 'sensitive_id_number',
    severity: 'medium',
    messageKey: 'sms.warning.sensitiveId',
  },
  {
    id: 'ORIG-RX-06',
    source: '\\b[A-Z]{5}\\d{4}[A-Z]{1}\\b',
    // Preserves original Python behavior where msg_lower prevented uppercase match.
    // Intentional case-insensitive fix is applied in extended rules (EXT-ID-PAN).
    regex: /\b[A-Z]{5}\d{4}[A-Z]{1}\b/,
    type: 'sensitive_id_number',
    severity: 'medium',
    messageKey: 'sms.warning.sensitiveId',
  },
]);

export function analyzeOriginalMessageType(message) {
  const lower = String(message ?? '').toLowerCase();
  if (['bank', 'upi', 'account', 'money', 'payment'].some((w) => lower.includes(w))) {
    return 'financial';
  }
  if (['aadhaar', 'pan', 'voter', 'identity'].some((w) => lower.includes(w))) {
    return 'identity';
  }
  return 'general';
}

export function evaluateOriginalRules(message) {
  const msgLower = String(message ?? '').toLowerCase();
  const matchedPatterns = [];
  const matchedKeywords = [];
  const matchedRegexes = [];

  for (const entry of ORIGINAL_GOVERNMENT_KEYWORDS) {
    if (msgLower.includes(entry.keyword)) {
      matchedPatterns.push(`Contains sensitive keyword: ${entry.keyword}`);
      matchedKeywords.push(entry);
    }
  }

  for (const entry of ORIGINAL_SCAM_PATTERNS) {
    if (entry.regex.test(msgLower)) {
      matchedPatterns.push(`Matches suspicious pattern: ${entry.source}`);
      matchedRegexes.push(entry);
    }
  }

  return {
    isFake: matchedPatterns.length > 0,
    matchedPatterns,
    matchedKeywords,
    matchedRegexes,
    messageType: analyzeOriginalMessageType(msgLower),
  };
}
