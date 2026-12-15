/**
 * Safe, synthetic, educational message examples for practicing fraud recognition.
 * All phone numbers, URLs, and names are fictional/reserved.
 */

export const SAMPLE_SMS_EXAMPLES = {
  en: [
    {
      id: 'en-scam-kyc',
      audience: 'elderly',
      kind: 'scam',
      label: 'SMS · KYC Block + OTP Trap',
      text: 'URGENT: Your bank KYC has expired and your account will be blocked today. Share OTP 4821 at https://bit.ly/example-kyc-update immediately.',
    },
    {
      id: 'en-chat',
      audience: 'general',
      kind: 'scam',
      label: 'WhatsApp · New number',
      text: 'Mum, this is my new number. Can you transfer money for me?',
    },
    {
      id: 'en-mail',
      audience: 'general',
      kind: 'scam',
      label: 'Email · Mailbox warning',
      text: 'Subject: Mailbox full\nSign in to keep receiving emails.',
    },
    {
      id: 'en-scam-job',
      audience: 'women',
      kind: 'scam',
      label: 'Fake Work-From-Home Job',
      text: 'Part-time work from home job: Earn Rs 5000 daily! Pay Rs 499 registration fee via UPI PIN to claim your offer at https://example-jobs.xyz/join',
    },
    {
      id: 'en-scam-gaming',
      audience: 'kids',
      kind: 'scam',
      label: 'Free Gaming Reward Trap',
      text: 'Congratulations! Claim 5000 free diamonds and gaming reward now at http://192.0.2.10/free-diamonds before offer expires!',
    },
    {
      id: 'en-safe-otp',
      audience: 'general',
      kind: 'safe',
      label: 'Legitimate Security Tip',
      text: 'Bank Security Tip: Never share your OTP, PIN, or CVV with anyone, even if they claim to be bank staff.',
    },
  ],
  hi: [
    {
      id: 'hi-scam-kyc',
      audience: 'elderly',
      kind: 'scam',
      label: 'SMS · KYC बंद + OTP जाल',
      text: 'चेतावनी: आपका बैंक केवाईसी समाप्त हो गया है और खाता बंद हो जाएगा। कृपया अपना ओटीपी 4821 तुरंत भेजें: https://bit.ly/example-kyc',
    },
    {
      id: 'hi-chat',
      audience: 'general',
      kind: 'scam',
      label: 'WhatsApp · नया नंबर',
      text: 'माँ, यह मेरा नया नंबर है। मुझे पैसे भेजो।',
    },
    {
      id: 'hi-mail',
      audience: 'general',
      kind: 'scam',
      label: 'ईमेल की चेतावनी',
      text: 'विषय: ईमेल खाता बंद होने वाला है।\nजारी रखने के लिए लिंक पर क्लिक करें।',
    },
    {
      id: 'hi-scam-job',
      audience: 'women',
      kind: 'scam',
      label: 'नकली घर बैठे नौकरी',
      text: 'घर बैठे ऑनलाइन नौकरी से रोज़ाना 5000 रुपये कमाएं! रजिस्ट्रेशन फीस जमा करने के लिए लिंक पर क्लिक करें: https://example-job.xyz',
    },
    {
      id: 'hi-scam-gaming',
      audience: 'kids',
      kind: 'scam',
      label: 'मुफ्त गेम इनाम का झांसा',
      text: 'बधाई हो! अपने गेम के लिए फ्री डायमंड और गेम इनाम पाने के लिए तुरंत https://bit.ly/example-game पर क्लिक करें।',
    },
    {
      id: 'hi-safe-tip',
      audience: 'general',
      kind: 'safe',
      label: 'सुरक्षित बैंक सलाह',
      text: 'बैंक सुरक्षा सलाह: अपना ओटीपी, पिन या पासवर्ड किसी को न बताएं।',
    },
  ],
  gu: [
    {
      id: 'gu-scam-kyc',
      audience: 'elderly',
      kind: 'scam',
      label: 'SMS · KYC બંધ + OTP જાળ',
      text: 'તાત્કાલિક: તમારું બેંક ખાતું અને કેવાયસી બંધ થઈ જશે. ચાલુ રાખવા તમારો ઓટીપી 4821 તરત જ મોકલો: https://bit.ly/example-kyc',
    },
    {
      id: 'gu-chat',
      audience: 'general',
      kind: 'scam',
      label: 'WhatsApp · નવો નંબર',
      text: 'મમ્મી, મારો નંબર બદલાયો છે. મને પૈસા મોકલો.',
    },
    {
      id: 'gu-mail',
      audience: 'general',
      kind: 'scam',
      label: 'ઈમેલની ચેતવણી',
      text: 'વિષય: ઈમેલ એકાઉન્ટ બંધ થશે.\nચાલુ રાખવા લિંક પર ક્લિક કરો.',
    },
    {
      id: 'gu-scam-job',
      audience: 'women',
      kind: 'scam',
      label: 'નકલી ઘરે બેઠા નોકરી',
      text: 'ઘરે બેઠા ઓનલાઈન નોકરીથી રોજ 5000 રૂપિયા કમાઓ! રજીસ્ટ્રેશન ફી ભરવા લિંક પર ક્લિક કરો: https://example-job.xyz',
    },
    {
      id: 'gu-scam-gaming',
      audience: 'kids',
      kind: 'scam',
      label: 'મફત ગેમ ઇનામની લાલચ',
      text: 'અભિનંદન! તમારી ગેમ માટે ફ્રી ડાયમંડ અને ગેમ ઇનામ મેળવવા તરત જ https://bit.ly/example-game પર ક્લિક કરો.',
    },
    {
      id: 'gu-safe-tip',
      audience: 'general',
      kind: 'safe',
      label: 'સુરક્ષિત બેંક સૂચના',
      text: 'સુરક્ષા સૂચના: તમારો ઓટીપી, પિન કે પાસવર્ડ કોઈને ન આપો.',
    },
  ],
};

export function getSampleMessages(language = 'en', audience = 'general') {
  const list = SAMPLE_SMS_EXAMPLES[language] || SAMPLE_SMS_EXAMPLES.en;
  if (!audience || audience === 'general') return list;
  // Put audience-relevant examples first while keeping all examples accessible
  return [...list].sort((a, b) => {
    const aMatch = a.audience === audience ? 0 : 1;
    const bMatch = b.audience === audience ? 0 : 1;
    return aMatch - bMatch;
  });
}
