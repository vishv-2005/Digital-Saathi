/**
 * Phase 8 Family Safety, Code-Word Awareness, Trusted-Person Guidance & Learn Together (FS-01 to FS-08).
 * Never collects real family phone numbers, contacts, or real code words.
 */

export const TRUSTED_PERSON_RULES = [
  {
    id: 'tp-control',
    labels: {
      en: 'Keep control of your own phone and ask the helper to explain each step before tapping.',
      hi: 'अपना फ़ोन अपने पास रखें और बदलाव से पहले हर कदम समझें।',
      gu: 'તમારો ફોન તમારી પાસે રાખો અને દરેક પગલું સમજાવવા કહો.',
    },
  },
  {
    id: 'tp-no-secrets',
    labels: {
      en: 'Never share banking PINs, OTPs, or passwords — even with someone helping you.',
      hi: 'मदद लेने पर भी कभी बैंकिंग PIN, OTP या पासवर्ड साझा न करें।',
      gu: 'મદદ લેતી વખતે પણ ક્યારેય બેંકિંગ PIN, OTP કે પાસવર્ડ શેર ન કરો.',
    },
  },
  {
    id: 'tp-verify-independent',
    labels: {
      en: 'Verify urgent money requests using a previously saved number or another trusted family member.',
      hi: 'अचानक पैसे मांगने वाले संदेश की जांच पुराने सेव नंबर या किसी अन्य परिजन से करें।',
      gu: 'તાત્કાલિક પૈસાની વિનંતીની તપાસ જૂના સેવ કરેલા નંબર પરથી કરો.',
    },
  },
];

export const CODE_WORD_GUIDE = {
  title: {
    en: 'Family Code-Word Awareness (Private Offline Agreement)',
    hi: 'पारिवारिक कोड-वर्ड जागरूकता (निजी ऑफ़लाइन सहमति)',
    gu: 'કૌટુંબિક કોડ-વર્ડ જાગૃતિ (ખાનગી ઓફલાઇન સમજૂતી)',
  },
  points: {
    en: [
      'Trusted people can agree in person on a private verification phrase for emergencies.',
      'Digital Shaathi NEVER asks you to type or save your real family code word.',
      'A code word is an extra check — always verify urgent money requests independently too.',
      'If a code word may have been exposed, agree on a new one privately in person.',
    ],
    hi: [
      'भरोसेमंद परिजन आमने-सामने मिलकर एक निजी पहचान शब्द तय कर सकते हैं।',
      'Digital Shaathi कभी आपका असली पारिवारिक कोड-वर्ड नहीं मांगता और न सहेजता है।',
      'कोड-वर्ड एक अतिरिक्त जांच है — फिर भी पैसे के अनुरोध की स्वतंत्र जांच करें।',
      'यदि कोड-वर्ड किसी को पता चल जाए, तो आपस में नया शब्द तय कर लें।',
    ],
    gu: [
      'વિશ્વસનીય પરિવારજનો રૂબરૂમાં એક ખાનગી ઓળખ શબ્દ નક્કી કરી શકે છે.',
      'Digital Shaathi ક્યારેય તમારો સાચો કૌટુંબિક કોડ-વર્ડ માંગતું કે સેવ કરતું નથી.',
      'કોડ-વર્ડ વધારાની તપાસ છે — છતાં પૈસાની વિનંતીની સ્વતંત્ર ચકાસણી કરો.',
      'જો કોડ-વર્ડ જાહેર થઈ જાય, તો રૂબરૂમાં નવો શબ્દ નક્કી કરો.',
    ],
  },
};

export const LEARN_TOGETHER_STEPS = [
  {
    id: 'lt-1',
    labels: {
      en: '1. Let the elder learner read or listen to the activity goal.',
      hi: '1. वरिष्ठ शिक्षार्थी को लक्ष्य पढ़ने या सुनने दें।',
      gu: '1. વડીલ શીખનારને પ્રવૃત્તિનો હેતુ વાંચવા કે સાંભળવા દો.',
    },
  },
  {
    id: 'lt-2',
    labels: {
      en: '2. Give time to try independently without taking the phone away.',
      hi: '2. फ़ोन हाथ से लिए बिना स्वयं प्रयास करने का समय दें।',
      gu: '2. ફોન હાથમાંથી લીધા વગર જાતે પ્રયાસ કરવાનો સમય આપો.',
    },
  },
  {
    id: 'lt-3',
    labels: {
      en: '3. Offer small hints calmly and never ask for real passwords or OTPs.',
      hi: '3. शांत रहकर छोटे संकेत दें और कभी असली पासवर्ड या OTP न पूछें।',
      gu: '3. શાંતિથી નાની સૂચના આપો અને ક્યારેય સાચા પાસવર્ડ કે OTP ન પૂછો.',
    },
  },
];

export const FAMILY_SCENARIOS = [
  {
    id: 'fs-impersonation-01',
    titles: {
      en: 'Suspicious Urgent Family Message',
      hi: 'परिवार के नाम पर संदिग्ध संदेश',
      gu: 'પરિવારના નામે શંકાસ્પદ મેસેજ',
    },
    prompt: {
      en: 'An unfamiliar number using your relative’s photo asks for ₹5,000 urgently without calling. What is safe?',
      hi: 'रिश्तेदार की फोटो वाला अनजान नंबर बिना कॉल किए तुरंत ₹5,000 मांगता है। सुरक्षित क्या है?',
      gu: 'સંબંધીનો ફોટો ધરાવતો અજાણ્યો નંબર કૉલ કર્યા વગર તરત ₹5,000 માંગે છે. સુરક્ષિત શું છે?',
    },
    correctChoiceId: 'call-saved-and-verify',
    choices: [
      {
        id: 'call-saved-and-verify',
        labels: {
          en: 'Do not pay under pressure — call their original saved number or another family member to verify',
          hi: 'दबाव में पैसे न भेजें — पुराने सेव नंबर या दूसरे परिजन को कॉल करके जांचें',
          gu: 'દબાણમાં પૈસા ન મોકલો — જૂના સેવ કરેલા નંબર કે અન્ય પરિવારજનને કૉલ કરી તપાસો',
        },
      },
      {
        id: 'pay-right-away',
        labels: {
          en: 'Transfer ₹5,000 right away',
          hi: 'तुरंत ₹5,000 भेज दें',
          gu: 'તરત ₹5,000 મોકલી દો',
        },
      },
    ],
  },
  {
    id: 'fs-legit-verify-02',
    titles: {
      en: 'Legitimate Expected Family Request (Balanced Check)',
      hi: 'परिवार का वास्तविक अपेक्षित अनुरोध (संतुलित जांच)',
      gu: 'પરિવારની સાચી અપેક્ષિત વિનંતી (સમતોલ તપાસ)',
    },
    prompt: {
      en: 'You just spoke with your daughter on her saved number, and she asked for the grocery bill amount you discussed together. You verified it directly with her. What should you do?',
      hi: 'आपने अभी अपनी बेटी से उनके सेव नंबर पर बात की और उन्होंने तय किराना बिल भेजने को कहा। आपने खुद पुष्टि कर ली है। अब क्या करें?',
      gu: 'તમે હમણાં જ તમારી દીકરી સાથે સેવ કરેલા નંબર પર વાત કરી અને નક્કી કરેલ કરિયાણાનું બિલ મોકલવા કહ્યું. તમે ખાતરી કરી લીધી છે. હવે શું કરવું?',
    },
    correctChoiceId: 'proceed-after-direct-verify',
    choices: [
      {
        id: 'proceed-after-direct-verify',
        labels: {
          en: 'Because you verified directly on her known number, it is safe to proceed carefully',
          hi: 'चूंकि आपने ज्ञात नंबर पर सीधे बात करके पुष्टि की है, अब सावधानी से आगे बढ़ सकते हैं',
          gu: 'તમે જાણીતા નંબર પર સીધી વાત કરીને ખાતરી કરી હોવાથી હવે સાવચેતીથી આગળ વધી શકો છો',
        },
      },
      {
        id: 'assume-every-family-msg-scam',
        labels: {
          en: 'Block your daughter’s saved number permanently',
          hi: 'बेटी का सेव नंबर हमेशा के लिए ब्लॉक कर दें',
          gu: 'દીકરીનો સેવ કરેલો નંબર કાયમ માટે બ્લોક કરી દો',
        },
      },
    ],
  },
];
