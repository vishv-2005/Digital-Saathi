import { MAX_SMS_LENGTH } from './constants.js';

const ZERO_WIDTH_RE = /[\u200B-\u200D\uFEFF]/g;
const CONTROL_CHARS_RE = /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g;

export function validateSmsInput(input) {
  if (typeof input !== 'string') {
    return {
      ok: false,
      status: 'invalid_input',
      errorKey: 'sms.error.invalidInput',
    };
  }

  if (input.length > MAX_SMS_LENGTH) {
    return {
      ok: false,
      status: 'too_long',
      errorKey: 'sms.error.tooLong',
    };
  }

  const trimmed = input.trim();
  if (!/[\p{L}\p{N}]/u.test(trimmed)) {
    return {
      ok: false,
      status: 'invalid_input',
      errorKey: 'sms.error.empty',
    };
  }

  return {
    ok: true,
    status: 'completed',
    errorKey: null,
  };
}

export function normalizeSmsText(input) {
  const canonical = String(input ?? '').normalize('NFKC');
  const withoutInvisible = canonical.replace(ZERO_WIDTH_RE, '').replace(CONTROL_CHARS_RE, ' ');
  const normalized = withoutInvisible
    .replace(/\r\n?/g, '\n')
    .replace(/[ \t]+/g, ' ')
    .replace(/[’‘]/g, "'")
    .replace(/\b[oO][ .-]?[tT][ .-]?[pP]\b/g, 'OTP')
    .replace(/\b(k)[ .-]?[y][ .-]?[c]\b/gi, 'KYC')
    .trim();

  return {
    normalized,
    lower: normalized.toLowerCase(),
  };
}
