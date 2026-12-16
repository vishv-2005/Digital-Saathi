/**
 * Verified Official Source Register, Helplines, and Exact Hostname Allowlist for Phase 8.
 * Actual review date: 2026-12-11.
 */

export const OFFICIAL_HELPLINES = Object.freeze({
  emergency112: '112',
  cyberFraud1930: '1930',
});

export const ASSISTANCE_SOURCES = [
  {
    sourceId: 'i4c-cybercrime',
    organization: 'I4C / Ministry of Home Affairs',
    serviceName: 'National Cyber Crime Reporting Portal & Helpline 1930',
    sourceTitle: 'Citizen Financial Cyber Fraud Reporting and Management System',
    officialUrl: 'https://cybercrime.gov.in/',
    applicableCountry: 'India',
    supportedRequirementIds: ['HN-F02', 'HN-F06', 'R-01'],
    actualReviewDate: '2026-12-11',
    verificationStatus: 'verified',
    relevantLimitations: 'Digital Shaathi cannot submit complaints on the user’s behalf; calling 1930 does not guarantee fund recovery.',
  },
  {
    sourceId: 'mha-erss-112',
    organization: 'Ministry of Home Affairs',
    serviceName: 'Emergency Response Support System (112)',
    sourceTitle: 'ERSS Single Emergency Number 112',
    officialUrl: 'https://www.mha.gov.in/emergency-response-support-system-erss',
    applicableCountry: 'India',
    supportedRequirementIds: ['HN-F04', 'R-01'],
    actualReviewDate: '2026-12-11',
    verificationStatus: 'verified',
    relevantLimitations: 'For immediate physical danger and emergencies; not for routine digital messages.',
  },
  {
    sourceId: 'rbi-banking',
    organization: 'Reserve Bank of India',
    serviceName: 'RBI Consumer Awareness',
    sourceTitle: 'Official Banking Fraud Awareness',
    officialUrl: 'https://www.rbi.org.in/',
    applicableCountry: 'India',
    supportedRequirementIds: ['HN-F02'],
    actualReviewDate: '2026-12-11',
    verificationStatus: 'verified',
    relevantLimitations: 'Users should contact their own bank via official passbook/card channels.',
  },
  {
    sourceId: 'sanchar-saathi-ceir',
    organization: 'Department of Telecommunications (DoT)',
    serviceName: 'Sanchar Saathi — CEIR',
    sourceTitle: 'Block Lost/Stolen Mobile Handset (CEIR)',
    officialUrl: 'https://ceir.sancharsaathi.gov.in/Home/',
    applicableCountry: 'India',
    supportedRequirementIds: ['LP-F03', 'LP-F04'],
    actualReviewDate: '2026-12-11',
    verificationStatus: 'verified',
    relevantLimitations: 'Requires police complaint and replacement SIM per official CEIR rules; separate from SIM blocking.',
  },
  {
    sourceId: 'sanchar-saathi-chakshu',
    organization: 'Department of Telecommunications (DoT)',
    serviceName: 'Sanchar Saathi — Chakshu',
    sourceTitle: 'Report Suspected Fraud Communications',
    officialUrl: 'https://sancharsaathi.gov.in/',
    applicableCountry: 'India',
    supportedRequirementIds: ['HN-F03'],
    actualReviewDate: '2026-12-11',
    verificationStatus: 'verified',
    relevantLimitations: 'For suspected fraud communications; actual financial loss must go to bank, 1930, and cybercrime.gov.in.',
  },
  {
    sourceId: 'google-find-hub',
    organization: 'Google',
    serviceName: 'Android Find Hub / Find My Device',
    sourceTitle: 'Find, Secure, or Erase a Lost Android Device',
    officialUrl: 'https://support.google.com/android/answer/6160491?hl=en-IN',
    applicableCountry: 'Global / India',
    supportedRequirementIds: ['LP-F01', 'LP-F05'],
    actualReviewDate: '2026-12-11',
    verificationStatus: 'verified',
    relevantLimitations: 'Remote erase permanently deletes data and may remove tracking ability.',
  },
  {
    sourceId: 'apple-lost-iphone',
    organization: 'Apple',
    serviceName: 'Find My & Activation Lock',
    sourceTitle: 'If Your iPhone Is Lost or Stolen',
    officialUrl: 'https://support.apple.com/en-in/120837',
    applicableCountry: 'Global / India',
    supportedRequirementIds: ['LP-F02', 'LP-F05'],
    actualReviewDate: '2026-12-11',
    verificationStatus: 'verified',
    relevantLimitations: 'Never remove a missing iPhone from your Apple Account while missing, as that disables Activation Lock.',
  },
  {
    sourceId: 'digilocker-official',
    organization: 'MeitY / NeGD',
    serviceName: 'DigiLocker',
    sourceTitle: 'Official Digital Document Wallet',
    officialUrl: 'https://www.digilocker.gov.in/',
    applicableCountry: 'India',
    supportedRequirementIds: ['GS-F01', 'GS-F04'],
    actualReviewDate: '2026-12-11',
    verificationStatus: 'verified',
    relevantLimitations: 'Digital Shaathi is independent and does not connect to DigiLocker.',
  },
  {
    sourceId: 'umang-official',
    organization: 'MeitY / NeGD',
    serviceName: 'UMANG',
    sourceTitle: 'Unified Mobile Application for New-age Governance',
    officialUrl: 'https://web.umang.gov.in/',
    applicableCountry: 'India',
    supportedRequirementIds: ['GS-F02', 'GS-F04'],
    actualReviewDate: '2026-12-11',
    verificationStatus: 'verified',
    relevantLimitations: 'Service availability varies by state and department.',
  },
  {
    sourceId: 'myscheme-official',
    organization: 'MeitY / NeGD',
    serviceName: 'myScheme',
    sourceTitle: 'National Scheme Discovery Portal',
    officialUrl: 'https://www.myscheme.gov.in/',
    applicableCountry: 'India',
    supportedRequirementIds: ['GS-F03', 'GS-F04'],
    actualReviewDate: '2026-12-11',
    verificationStatus: 'verified',
    relevantLimitations: 'Discovering a scheme does not guarantee eligibility or approval.',
  },
];

const ALLOWED_HOSTNAMES = new Set([
  'cybercrime.gov.in',
  'www.cybercrime.gov.in',
  'www.mha.gov.in',
  'www.rbi.org.in',
  'sancharsaathi.gov.in',
  'ceir.sancharsaathi.gov.in',
  'support.google.com',
  'support.apple.com',
  'www.digilocker.gov.in',
  'web.umang.gov.in',
  'www.myscheme.gov.in',
  'www.cert-in.org.in',
]);

/**
 * Validates that a URL uses HTTPS, has no embedded credentials, and matches the exact allowlist.
 */
export function isAllowedOfficialUrl(rawUrl) {
  if (typeof rawUrl !== 'string' || !rawUrl) return false;
  try {
    const parsed = new URL(rawUrl);
    if (parsed.protocol !== 'https:') return false;
    if (parsed.username || parsed.password) return false;
    return ALLOWED_HOSTNAMES.has(parsed.hostname.toLowerCase());
  } catch {
    return false;
  }
}
