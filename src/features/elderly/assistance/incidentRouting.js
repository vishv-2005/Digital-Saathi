/**
 * Pure deterministic incident routing engine for Phase 8 Help Now.
 * Ephemeral in-memory educational navigation — zero persistence, zero AI triage.
 */

export const INCIDENT_CATEGORIES = [
  {
    id: 'financial-fraud',
    labels: {
      en: 'I may have lost money in a scam',
      hi: 'शायद ठगी में मेरे पैसे चले गए हैं',
      gu: 'કદાચ છેતરપિંડીમાં મારા પૈસા ગયા છે',
    },
  },
  {
    id: 'suspicious-call-msg',
    labels: {
      en: 'I received a suspicious call, SMS, or WhatsApp message',
      hi: 'मुझे संदिग्ध कॉल, SMS या व्हाट्सएप संदेश मिला है',
      gu: 'મને શંકાસ્પદ કૉલ, SMS કે વોટ્સએપ મેસેજ આવ્યો છે',
    },
  },
  {
    id: 'lost-phone',
    labels: {
      en: 'I have lost my phone (or it may be stolen)',
      hi: 'मेरा फ़ोन खो गया है (या चोरी हो गया है)',
      gu: 'મારો ફોન ખોવાઈ ગયો છે (અથવા ચોરાઈ ગયો છે)',
    },
  },
  {
    id: 'account-compromise',
    labels: {
      en: 'Someone may have accessed my account',
      hi: 'शायद किसी ने मेरा खाता खोल लिया है',
      gu: 'કદાચ કોઈએ મારું ખાતું ખોલી નાખ્યું છે',
    },
  },
  {
    id: 'digital-arrest',
    labels: {
      en: 'Someone is threatening me or claiming "digital arrest"',
      hi: 'कोई मुझे धमका रहा है या "डिजिटल अरेस्ट" कह रहा है',
      gu: 'કોઈ મને ધમકાવે છે અથવા "ડિજિટલ અરેસ્ટ" કહે છે',
    },
  },
  {
    id: 'remote-access',
    labels: {
      en: 'Someone asked me to share my screen or install an unfamiliar app',
      hi: 'किसी ने स्क्रीन शेयर करने या अनजान ऐप डालने को कहा है',
      gu: 'કોઈએ સ્ક્રીન શેર કરવા કે અજાણી એપ નાખવા કહ્યું છે',
    },
  },
  {
    id: 'shared-credentials',
    labels: {
      en: 'I may have shared an OTP, PIN, or password',
      hi: 'शायद मैंने OTP, PIN या पासवर्ड बता दिया है',
      gu: 'કદાચ મેં OTP, PIN કે પાસવર્ડ જણાવી દીધો છે',
    },
  },
  {
    id: 'not-sure',
    labels: {
      en: 'I am not sure what happened — show general safe steps',
      hi: 'मुझे पक्का नहीं पता क्या हुआ — सामान्य सुरक्षित कदम दिखाएं',
      gu: 'મને ચોક્કસ ખબર નથી શું થયું — સામાન્ય સુરક્ષિત પગલાં બતાવો',
    },
  },
];

const VALID_INCIDENT_IDS = new Set(INCIDENT_CATEGORIES.map((c) => c.id));

export function routeIncident({
  incidentId = 'not-sure',
  financialLoss = 'unsure',
  immediatePhysicalDanger = 'no',
  deviceType = 'not_sure',
} = {}) {
  const safeId = VALID_INCIDENT_IDS.has(incidentId) ? incidentId : 'not-sure';
  const immediateActions = [];
  const relevantOfficialResourceIds = [];
  const followUpActions = [];
  const safetyWarnings = [];

  const addUnique = (arr, item) => {
    if (!arr.includes(item)) arr.push(item);
  };

  // Physical danger is NEVER suppressed
  if (immediatePhysicalDanger === 'yes') {
    addUnique(immediateActions, 'call-112-physical-safety');
    addUnique(relevantOfficialResourceIds, 'mha-erss-112');
    addUnique(safetyWarnings, 'physical-safety-first');
  }

  const hasFinancialConcern =
    safeId === 'financial-fraud' ||
    safeId === 'shared-credentials' ||
    safeId === 'remote-access' ||
    financialLoss === 'yes';

  if (hasFinancialConcern) {
    addUnique(immediateActions, 'stop-suspicious-contact');
    addUnique(immediateActions, 'contact-own-bank');
    addUnique(immediateActions, 'call-1930-report');
    addUnique(immediateActions, 'report-cybercrime-portal');
    addUnique(relevantOfficialResourceIds, 'i4c-cybercrime');
    addUnique(relevantOfficialResourceIds, 'rbi-banking');
    addUnique(followUpActions, 'preserve-evidence-safely');
    addUnique(safetyWarnings, 'no-recovery-guarantee');
  }

  if (safeId === 'digital-arrest') {
    addUnique(immediateActions, 'disconnect-digital-arrest');
    addUnique(immediateActions, 'talk-trusted-person');
    addUnique(immediateActions, 'report-cybercrime-portal');
    addUnique(relevantOfficialResourceIds, 'i4c-cybercrime');
    addUnique(safetyWarnings, 'digital-arrest-not-real');
  }

  if (safeId === 'remote-access') {
    addUnique(immediateActions, 'end-screen-sharing');
    addUnique(immediateActions, 'use-other-trusted-device');
  }

  if (safeId === 'suspicious-call-msg') {
    addUnique(immediateActions, 'stop-suspicious-contact');
    if (financialLoss !== 'yes') {
      addUnique(followUpActions, 'report-chakshu-comms');
      addUnique(relevantOfficialResourceIds, 'sanchar-saathi-chakshu');
    }
    addUnique(followUpActions, 'talk-trusted-person');
  }

  if (safeId === 'lost-phone') {
    addUnique(immediateActions, 'ensure-physical-safety');
    addUnique(immediateActions, 'contact-telecom-sim-block');
    addUnique(immediateActions, 'contact-own-bank');
    addUnique(immediateActions, 'lock-device-official');
    addUnique(followUpActions, 'file-police-and-ceir');
    addUnique(relevantOfficialResourceIds, 'sanchar-saathi-ceir');
    if (deviceType === 'android') addUnique(relevantOfficialResourceIds, 'google-find-hub');
    else if (deviceType === 'iphone') addUnique(relevantOfficialResourceIds, 'apple-lost-iphone');
    else {
      addUnique(relevantOfficialResourceIds, 'google-find-hub');
      addUnique(relevantOfficialResourceIds, 'apple-lost-iphone');
    }
    addUnique(safetyWarnings, 'sim-vs-ceir-distinction');
    addUnique(safetyWarnings, 'remote-erase-caution');
  }

  if (safeId === 'account-compromise') {
    addUnique(immediateActions, 'use-other-trusted-device');
    addUnique(immediateActions, 'official-account-recovery');
    addUnique(followUpActions, 'review-sessions-and-2sv');
  }

  if (safeId === 'not-sure') {
    addUnique(immediateActions, 'stop-suspicious-contact');
    addUnique(immediateActions, 'talk-trusted-person');
    addUnique(immediateActions, 'contact-own-bank');
    addUnique(immediateActions, 'call-1930-report');
    addUnique(relevantOfficialResourceIds, 'i4c-cybercrime');
    addUnique(relevantOfficialResourceIds, 'sanchar-saathi-chakshu');
  }

  return {
    incidentId: safeId,
    immediateActions,
    relevantOfficialResourceIds,
    followUpActions,
    safetyWarnings,
  };
}
