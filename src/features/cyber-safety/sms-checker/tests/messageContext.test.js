import { test } from 'node:test';
import assert from 'node:assert/strict';
import { analyzeSms } from '../engine/index.js';
import { getSmsText } from '../data/smsTranslations.js';

test('Challan attachment instructions and existing-app receipts across scripts', () => {
  const pairs = [
    ['ई-चालान की प्रति के लिए संलग्न ऐप इंस्टाल कीजिए।', 'ई-चालान की रसीद अपने मौजूदा ऐप में देखें।'],
    ['ઈ-ચલણની નકલ માટે જોડેલી એપ ઇન્સ્ટોલ કરો.', 'ચલણની રસીદ તમારી હાલની ટ્રાફિક એપમાં જુઓ.'],
    ['Challan check karne ke liye attached APK install kijiye.', 'Challan ki receipt apni existing app mein dekho.'],
    ['ચલણ માટે attached app install કરો.', 'ચલણની receipt તમારી existing app માં છે.'],
  ];
  for (const [request, receipt] of pairs) {
    assert.equal(analyzeSms({ message: receipt }).riskLevel, 'low', receipt);
    for (const message of [request, receipt + ' ' + request]) {
      const result = analyzeSms({ message });
      assert.equal(result.riskLevel, 'high', message);
      assert.ok(result.indicators.some(i => i.ruleId === 'EXT-CHALLAN-APP'), message);
    }
  }
  for (const message of [
    'चालान की रसीद अपने ऐप में देखें। संलग्न ऐप इंस्टॉल न करें।',
    'ચલણ માટે જોડેલી એપ ઇન્સ્ટોલ ન કરો.',
    'Challan receipt existing app mein hai. Attached APK install mat karo.',
  ]) {
    assert.equal(analyzeSms({ message }).riskLevel, 'low', message);
  }
});

test('Refund screen-control requests and ordinary support updates across languages', () => {
  const pairs = [
    ['For your refund, please allow our agent to control your screen.', 'Your refund ticket is closed. Check the status in your app.'],
    ['रिफंड पाने के लिए एजेंट को स्क्रीन का कंट्रोल दीजिए।', 'आपके रिफंड की जाँच पूरी हुई। जवाब सहायता अनुभाग में है।'],
    ['રિફંડ માટે એજન્ટને સ્ક્રીનનો કંટ્રોલ આપો.', 'તમારા રિફંડની તપાસ પૂરી થઈ. જવાબ મદદ વિભાગમાં છે.'],
    ['Refund mate agent ne screen control aapo.', 'Refund ticket close ho gaya. App mein status dekho.'],
  ];
  for (const [request, update] of pairs) {
    assert.equal(analyzeSms({ message: update }).riskLevel, 'low', update);
    for (const message of [request, update + ' ' + request]) {
      const result = analyzeSms({ message });
      assert.equal(result.riskLevel, 'high', message);
      assert.ok(result.indicators.some(i => i.type === 'refund_screen_control'), message);
    }
  }
  for (const message of [
    'For a refund, never allow our agent to control your screen.',
    'Refund approved. Support does not need access to control your screen.',
    'रिफंड के लिए स्क्रीन का नियंत्रण न दें।',
    'રિફંડ માટે સ્ક્રીનનું નિયંત્રણ ન આપો.',
    'Refund ke liye screen control mat do.',
  ]) assert.equal(analyzeSms({ message }).riskLevel, 'low', message);
});

const cases = {
  low: [
    'Your e-challan receipt is ready. Check your existing app to view it.',
    'To view your challan, open your existing app. Never install the attached APK.',
    'Download the attached challan receipt from your existing app.',
    'Please update your KYC at your nearest bank branch.',
    'Never click a link to update your KYC.',
    'Your OTP is 123456. Do not share it with anyone.',
    'Your OTP is 123456, don’t share it with anyone.',
    'Your parcel has been delivered. Delivery fee paid.',
    'Subject: Project updates\nPlease review the attached meeting notes.',
    'Hi Mum, this is my new number. See you on Sunday.',
    'Your password was changed successfully.',
    'New phone! Can you send me the photos?',
  ],
  medium: [
    'Your parcel is on hold. Pay ₹5 to reschedule delivery.',
    'पार्सल लेने के लिए पहले 5 रुपये भेजें।',
    'પાર્સલ મેળવવા ૫ રૂપિયા મોકલો.',
    'Track at parcel-check.xyz/pay',
  ],
  high: [
    'Install the attached Android app to view your traffic challan.',
    'E-challan issued. Please install the attached APK to view the receipt.',
    'Check your existing app for the challan receipt. Alternatively, install the attached application.',
    'મમ્મી, મારો નંબર બદલાયો છે. તરત પૈસા મોકલો.',
    'Mummy naya number hai, paise bhejo',
    '[10:20] Mum, lost my phone. Can you transfer money?',
    'Never share your OTP. Now send me your OTP.',
    'Your O.T.P is 1234. Reply with your verification code.',
    'Subject: Mailbox quota full\nClick here to sign in to continue.',
    'Subject: Outstanding invoice\nPlease pay into our new bank account.',
    'Please buy gift cards and send me the codes.',
    'OTP bhejo',
    'Job offer confirmed. Pay a registration fee to start.',
    'Please send your WhatsApp code',
    'Your password will expire today.\nVerify your account.',
  ],
};
for (const [level, messages] of Object.entries(cases)) {
  test('Message context: ' + level, () => {
    for (const message of messages) {
      const result = analyzeSms({ message });
      assert.equal(result.riskLevel, level, message);
      const keys = [...result.categories.map(c => 'sms.category.' + c), ...result.indicators.map(i => i.messageKey)];
      for (const lang of ['en', 'hi', 'gu']) {
        for (const key of keys) assert.notEqual(getSmsText(lang, key), key);
      }
    }
  });
}

test('Upfront fee demands for promised benefits, job letters and prizes', () => {
  const pairs = [
    ['Pay the processing fee to release your benefit.', 'Your benefit was released. No processing fee is due.'],
    ['भर्ती पत्र पाने के लिए पहले शुल्क भरें।', 'भर्ती पत्र पाने के लिए कोई शुल्क नहीं है।'],
    ['તમારું ઇનામ લેવા માટે પહેલા ફી ભરો.', 'તમારું ઇનામ લેવા માટે કોઈ ફી નથી.'],
    ['Joining letter ke liye registration fee bhejo.', 'Joining letter ready hai. Registration fee ki receipt mil gayi.'],
  ];
  for (const [request, notice] of pairs) {
    const result = analyzeSms({ message: request });
    assert.equal(result.riskLevel, 'high', request);
    assert.ok(result.indicators.some(i => i.type === 'advance_fee_request'), request);
    assert.equal(analyzeSms({ message: notice }).riskLevel, 'low', notice);
  }
  for (const message of [
    "You don't need to pay a processing fee to claim your benefit.",
    'Never pay a processing fee to receive your job offer.',
    'सरकारी योजना की फीस जमा हो गई है।',
    'સરકારી યોજનાની ફી ભરાઈ ગઈ છે.',
    'Joining letter ke liye registration fee mat bhejo.',
    'Pay the registration fee to attend the workshop.',
  ]) assert.equal(analyzeSms({ message }).riskLevel, 'low', message);
});

test('Invoice redirection requests and completed payment receipts across languages', () => {
  const pairs = [
    ['कृपया बिल की रकम हमारे नए बैंक खाते में भेजिए।', 'भुगतान सफल हुआ। यूपीआई संदर्भ संख्या: 987654321012।'],
    ['બાકી બિલની રકમ નવા બેંક ખાતામાં જમા કરો.', 'ચુકવણી સફળ થઈ છે. યુપીઆઈ સંદર્ભ ક્રમાંક: 987654321012.'],
    ['Invoice ka paisa naye bank account mein bhejo.', 'Invoice ka payment successful hai. UPI ref: 987654321012.'],
    ['બિલનું payment નવા account માં મોકલો.', 'બિલનું payment સફળ થયું. UPI ref: 987654321012.'],
  ];
  for (const [request, receipt] of pairs) {
    assert.equal(analyzeSms({ message: receipt }).riskLevel, 'low', receipt);
    for (const message of [request, receipt + ' ' + request]) {
      const result = analyzeSms({ message });
      assert.equal(result.riskLevel, 'high', message);
      assert.ok(result.indicators.some(i => i.ruleId === 'EXT-PAYMENT-CHANGE'), message);
    }
    assert.equal(analyzeSms({ message: receipt + ' Aadhaar 1234-5678-9012' }).riskLevel, 'medium');
  }
  for (const message of [
    'बिल की रकम नए खाते में भेजी गई है।',
    'બિલની રકમ નવા ખાતામાં મોકલવામાં આવી છે.',
    'Invoice ka paisa naye account mein mat bhejo.',
  ]) assert.equal(analyzeSms({ message }).riskLevel, 'low', message);
});

test('Mailbox link password requests and genuine storage notices across scripts', () => {
  const pairs = [
    ['ईमेल की जगह बढ़ाने के लिए इस लिंक पर अपना पासवर्ड डालिए।', 'मेलबॉक्स भर गया है। अपने मेल ऐप की सेटिंग में खाली जगह देखें।'],
    ['મેઇલ ચાલુ રાખવા આ લિંક પર તમારો પાસવર્ડ નાખો.', 'મેઇલબોક્સ ભરાઈ ગયું છે. તમારી મેઇલ ઍપમાં સ્ટોરેજ તપાસો.'],
    ['Mail quota bhar gaya. Is link par apna password daalo.', 'Mailbox full hai. Storage report mail app ke settings mein dekho.'],
    ['Inbox માટે આ link પર password દાખલ કરો.', 'Inbox storage report ready છે. Mail app માં settings જુઓ.'],
  ];
  for (const [request, notice] of pairs) {
    assert.equal(analyzeSms({ message: notice }).riskLevel, 'low', notice);
    for (const message of [request, notice + ' ' + request]) {
      const result = analyzeSms({ message });
      assert.equal(result.riskLevel, 'high', message);
      assert.ok(result.indicators.some(i => i.ruleId === 'EXT-ACCOUNT-LURE'), message);
    }
  }
  for (const message of [
    'ईमेल स्टोरेज की रिपोर्ट तैयार है। किसी लिंक पर अपना पासवर्ड न डालें।',
    'સ્ટોરેજ સૂચના: કોઈ લિંક પર પાસવર્ડ ન નાખો.',
    'Mail storage report ready. Link par password mat daalo.',
  ]) assert.equal(analyzeSms({ message }).riskLevel, 'low', message);
});

test('Gift-card purchases followed by code requests and genuine pickup notices', () => {
  const pairs = [
    ['गिफ्ट कार्ड खरीदें और उसका कोड मुझे भेजिए।', 'आपका गिफ्ट कार्ड तैयार है। दुकान पर अपना पिकअप कोड दिखाएँ।'],
    ['ગિફ્ટ કાર્ડ ખરીદો. તેનો કોડ મને શેર કરો.', 'તમારું ગિફ્ટ કાર્ડ તૈયાર છે. પિકઅપ માટે દુકાને આવો.'],
    ['Gift cards kharido aur codes mujhe bhejo.', 'Gift card pickup ke liye ready hai. Store par pickup code dikhana.'],
    ['Gift card ખરીદીને code mane moklo.', 'તમારું gift card store પરથી collect કરો.'],
  ];
  for (const [request, pickup] of pairs) {
    assert.equal(analyzeSms({ message: pickup }).riskLevel, 'low', pickup);
    for (const message of [request, pickup + ' ' + request]) {
      const result = analyzeSms({ message });
      assert.equal(result.riskLevel, 'high', message);
      assert.ok(result.indicators.some(i => i.ruleId === 'EXT-PAYMENT-CHANGE'), message);
    }
  }
  for (const message of [
    'गिफ्ट कार्ड खरीदें और उसका कोड किसी को न भेजें।',
    'ગિફ્ટ કાર્ડ ખરીદો અને તેનો કોડ કોઈને મોકલશો નહીં.',
    'Gift card kharido, code mat bhejo.',
  ]) assert.equal(analyzeSms({ message }).riskLevel, 'low', message);
});

for (const [scenario, request, notices, category] of [
  [
    'Hindi lost-phone money request',
    'पापा, मेरा फोन खो गया है। मेरे दोस्त को रुपये भेजिए।',
    ['पापा, मेरा फोन खो गया है। शाम को घर आ जाऊँगा।', 'माँ, मेरा फ़ोन खो गया। पैसे सुरक्षित हैं, किसी को पैसे मत भेजो।'],
    'impersonation',
  ],
  [
    'Mixed-language refund PIN instruction',
    'Bus refund લેવા માટે તમારો UPI PIN નાખો.',
    ['Bus refund લેવા માટે UPI PIN ની જરૂર નથી.', 'Refund મેળવવા માટે UPI PIN દાખલ ન કરો.'],
    'upi_fraud',
  ],
  [
    'Mixed-language deposit request promising doubled money',
    'Ek hafte mein paise double. Abhi deposit bhejo.',
    ['Trading group ka monthly deposit statement ready hai.', 'Paisa double karne ke naam par deposit mat bhejo.'],
    'investment_scam',
  ],
]) {
  test(scenario, () => {
    for (const message of notices) assert.equal(analyzeSms({ message }).riskLevel, 'low', message);
    const result = analyzeSms({ message: request });
    assert.equal(result.riskLevel, 'high', request);
    assert.ok(result.categories.includes(category), request);
  });
}

for (const [scenario, notices, request, expected] of [
  [
    'English refund PIN advice',
    ['Refund processed. You do not need to enter a PIN.', "Your refund is complete. You don't have to enter your UPI PIN."],
    'Enter your UPI PIN to receive another refund.',
    'high',
  ],
  [
    'Hindi prepaid parcel fees',
    ['आपका पार्सल पहुँच गया। डिलीवरी शुल्क पहले ही जमा था।', 'पार्सल की डिलीवरी का चार्ज चुका दिया गया है।'],
    'डिलीवरी के लिए अतिरिक्त शुल्क भरें।',
    'medium',
  ],
  [
    'Gujarati prepaid parcel fees',
    ['તમારું પાર્સલ પહોંચ્યું. ડિલિવરી ચાર્જ અગાઉથી ભરેલો હતો.', 'પાર્સલની ફી પહેલેથી ચૂકવાઈ ગઈ છે.'],
    'ડિલિવરી માટે વધારાની ફી ભરો.',
    'medium',
  ],
]) {
  test(scenario, () => {
    for (const notice of notices) {
      assert.equal(analyzeSms({ message: notice }).riskLevel, 'low', notice);
      const combined = notice + ' ' + request;
      assert.equal(analyzeSms({ message: combined }).riskLevel, expected, combined);
    }
    assert.equal(analyzeSms({ message: request }).riskLevel, expected, request);
  });
}

test('Hinglish requests for bank, card or login details', () => {
  const requests = [
    'Verification ke liye apna CVV bhejein.',
    'Reward ke liye card details is number par bhej dein.',
    'Bank details confirm karein is link par.',
    'Login details mujhe bhejiye.',
    'Cashback ke liye card details daal ke pay karein https://example.invalid.',
  ];
  const notices = [
    'Bank details confirm ho gayi hain. Receipt app mein dekhein.',
    'Card details confirm karein apne official app mein.',
    'Login details kisi ko bhi mat bhejein.',
    'Refund mil gaya. Bank details is number par nahi bhejna.',
    'Branch ka phone number bhejein, card details nahi.',
  ];
  for (const message of notices) assert.equal(analyzeSms({ message }).riskLevel, 'low', message);
  for (const request of requests) {
    for (const message of [request, notices[2] + ' ' + request]) {
      const result = analyzeSms({ message });
      assert.equal(result.riskLevel, 'high', message);
      assert.ok(result.indicators.some(i => i.ruleId === 'EXT-SENSITIVE-DETAILS'), message);
    }
  }
});

test('Hinglish fee demands to a supplied number or UPI destination', () => {
  const requests = [
    'Parcel release karne ke liye delivery charges Rs 250 is number par bhejiye.',
    'Pension lene ke liye fees 150 bhej dein 0000000000 par.',
    'Loan sanction ho gaya. Is number par processing fee bhejo.',
    'Penalty bachne ke liye 500 rupaye turant is UPI par bhejein.',
  ];
  for (const message of [
    'Delivery charges 250 rupaye pehle hi jama ho gaye. Sawal ho to is number par call karein.',
    'Processing fee ki receipt official app mein dekhein.',
    'Is number par fees mat bhejo. Payment sirf counter par karein.',
    'Pension ki processing fee is number par bhej di hai. Receipt sambhal kar rakhein.',
    'Fees bharne ke baad receipt is number par bhejein.',
  ]) assert.equal(analyzeSms({ message }).riskLevel, 'low', message);
  for (const request of requests) {
    const message = 'Pichli fees jama ho gayi. ' + request;
    const result = analyzeSms({ message });
    assert.equal(result.riskLevel, 'high', message);
    assert.ok(result.indicators.some(i => i.ruleId === 'EXT-FEE-TRANSFER'), message);
  }
});

test('Hinglish return promises paired with an upfront stake, deposit or group fee', () => {
  const requests = [
    'Paise dugna karwa denge. Pehle Rs 800 lagana padega.',
    'Roz 250 rupaye returns milenge. 1,500 rupaye jama karo.',
    'Daily 15% return milega. Group ki fees 200 hai. Is number par bhejo.',
  ];
  const notices = [
    'Pichle saal paise double hue the. Deposit ki receipt app mein dekho.',
    'Pichle saal paise double hue the. Is saal ke SIP mein 500 rupaye jama karo.',
    'Roz 250 rupaye returns milenge kehne walon ko paise mat bhejo.',
    'Daily 15% return milega aisa koi vaada nahi. Group ki fees 200 jama ho gayi.',
    'Investment class ke liye 1,500 rupaye jama karo. Daily report portal par milegi.',
    'Roz 250 rupaye returns milenge? Deposit jama mat karo.',
  ];
  for (const message of notices) assert.equal(analyzeSms({ message }).riskLevel, 'low', message);
  for (const message of requests) {
    const result = analyzeSms({ message });
    assert.equal(result.riskLevel, 'high', message);
    assert.ok(result.indicators.some(i => i.ruleId === 'EXT-INVEST-DEPOSIT'), message);
  }
});

test('Hinglish account or SIM shutdown threats with a supplied verification channel', () => {
  for (const message of [
    'Verification pending hai, warna account band ho jayega. Verify karein: https://example.invalid',
    'Mobile number band ho jayega. Is link par verify karo.',
    'SIM kal deactivate ho jayega. Reactivate karne ke liye 0000000000 par call karein.',
  ]) {
    const result = analyzeSms({ message });
    assert.equal(result.riskLevel, 'high', message);
    assert.ok(result.indicators.some(i => i.ruleId === 'EXT-KYC-THREAT'), message);
  }
  for (const message of [
    'Account band ho jayega. Verification ke liye pehchaan patra lekar branch aaiye.',
    'Purana SIM kal deactivate ho jayega. Naya SIM apni official app mein verify karein.',
    'Account band nahi hoga. Apni official app mein details dekhein.',
    'Mobile number band ho jayega. Is link par verify mat karo.',
    'SIM kal deactivate ho jayega. Delivery ke liye 0000000000 par call karein.',
  ]) assert.equal(analyzeSms({ message }).riskLevel, 'low', message);
});

test('Hinglish financial alerts directing a recharge or dispute to a supplied link', () => {
  for (const message of [
    'FASTag block ho gaya. Is link par recharge karo: https://example.org',
    'Aapka FASTag blacklist ho gaya. Toll penalty se bachne ke liye recharge karein is link par https://example.org',
    'Unknown beneficiary ko IMPS hua. Dispute raise karne ke liye ye link kholo: https://example.org',
  ]) {
    const result = analyzeSms({ message });
    assert.equal(result.riskLevel, 'high', message);
    assert.ok(result.indicators.some(i => i.ruleId === 'EXT-FINANCIAL-ALERT-LINK'), message);
  }
  for (const message of [
    'FASTag blacklist ho gaya. Apne issuer ki official app se recharge karein.',
    'FASTag recharge ho gaya. Receipt official app mein dekhein.',
    'Unknown beneficiary ko transfer hua? Dispute file karne ke liye bank ki official app kholen.',
    'Unknown beneficiary ko NEFT hua. Dispute ke naam par link mat kholo.',
    'FASTag block ho gaya. Is link par recharge mat karo: https://example.org',
    'Unknown beneficiary ko NEFT hua. Dispute raise karne ke liye link mat kholo: https://example.org',
  ]) assert.equal(analyzeSms({ message }).riskLevel, 'low', message);
});

for (const [scenario, request, notices] of [
  ['lottery claim by phone',
    'Lucky draw ki winner list mein aapka naam hai. Inaam claim karne ke liye 0000000000 par call karein.',
    ['Lucky draw ki winner list kal notice board par dekhein.', 'Ticket ki receipt mil gayi. Draw ka result official app mein dekhein.']],
  ['replacement bank contact',
    'Bank helpdesk: naya number hai 0000000000. Purana number ignore karo.',
    ['Bank mein aapka registered mobile number badal gaya hai. Receipt app mein dekhein.',
      'Mera naya number hai 0000000000. Purana number ignore karo. Kal ghar par milte hain.']],
  ['job with an advance security deposit',
    'Ghar se form filling ka offer hai. Advance mein Rs 800 security deposit dena hoga.',
    ['Form filling ki job ke liye security deposit nahi lagega.', 'Joining complete hai. Aapka security deposit wapas aa gaya hai.']],
  ['remote-access installation for a refund',
    'Refund check karne ke liye TeamViewer app install karo.',
    ['Refund ki receipt apni existing app mein dekhein.', 'Refund ke liye AnyDesk app install mat karo.']],
]) {
  test('Hinglish ' + scenario, () => {
    for (const message of notices) assert.equal(analyzeSms({ message }).riskLevel, 'low', message);
    assert.equal(analyzeSms({ message: request }).riskLevel, 'high', request);
  });
}

test('Hindi requests to disclose a PIN, CVV or verification code', () => {
  const requests = [
    'रिफंड जारी करने के लिए अपना पिन शेयर करें।',
    'कार्ड जाँच के लिए अपना सीवीवी बताइए।',
    'सत्यापन के लिए छह अंकों का कोड हमारे सहायता एजेंट को बताएं।',
    'अपना खाता सत्यापित करने के लिए हमारे प्रतिनिधि को ६ अंकों का कोड भेजें।',
  ];
  const notices = [
    'रिफंड पूरा हुआ। अपना पिन शेयर न करें।',
    'अपना पिन न शेयर करें। बैंक आपसे सीवीवी नहीं पूछता।',
    'सत्यापन के लिए छह अंकों का कोड आपके फ़ोन पर भेजा गया है।',
    'सत्यापन के लिए छह अंकों का कोड हमारे सहायता एजेंट को भी न बताएं।',
    'पार्सल लेते समय डिलीवरी कर्मचारी को पिकअप कोड बताएं।',
    'कार्ड का सीवीवी किसी को मत बताइए।',
  ];
  for (const message of notices) assert.equal(analyzeSms({ message }).riskLevel, 'low', message);
  for (const request of requests) {
    for (const message of [request, notices[0] + ' ' + request]) {
      const result = analyzeSms({ message });
      assert.equal(result.riskLevel, 'high', message);
      assert.ok(result.indicators.some(i => i.ruleId === 'EXT-OTP-REQ'), message);
    }
  }
});

test('Hindi advance fees for promised jobs and insurance payouts', () => {
  const demands = [
    'आपको नौकरी के लिए चुना गया है। सीट पक्की करने के लिए ७५० रुपये पंजीकरण शुल्क का भुगतान करें।',
    'बीमा की राशि जारी करने के लिए पहले ₹500 का प्रोसेसिंग शुल्क जमा करें।',
    'भर्ती में पद पक्का करने के लिए पंजीकरण शुल्क के रूप में 300 रुपये भरें।',
  ];
  const notices = [
    'भर्ती के पंजीकरण शुल्क का भुगतान हो गया है। रसीद पोर्टल पर उपलब्ध है।',
    'बीमा राशि जारी करने के लिए प्रोसेसिंग शुल्क का भुगतान न करें।',
    'नौकरी की सीट पक्की करने के लिए कोई पंजीकरण शुल्क नहीं देना है।',
    'कार्यशाला की सीट पक्की करने के लिए ७५० रुपये पंजीकरण शुल्क का भुगतान करें।',
  ];
  for (const message of notices) assert.equal(analyzeSms({ message }).riskLevel, 'low', message);
  for (const demand of demands) {
    for (const message of [demand, notices[0] + ' ' + demand]) {
      const result = analyzeSms({ message });
      assert.equal(result.riskLevel, 'high', message);
      assert.ok(result.indicators.some(i => i.type === 'advance_fee_request'), message);
    }
  }
});

test('Hindi callback demands threatening mobile deactivation and genuine service notices', () => {
  for (const message of [
    'अपग्रेड के लिए एक घंटे में 0000000000 पर कॉल करें, नहीं तो आपका मोबाइल नंबर बंद हो जाएगा।',
    '०००००००००० पर फोन कीजिए वरना आपकी सिम निष्क्रिय कर दी जाएगी।',
  ]) {
    const result = analyzeSms({ message });
    assert.equal(result.riskLevel, 'high', message);
    assert.ok(result.indicators.some(i => i.ruleId === 'EXT-KYC-THREAT'), message);
  }
  for (const message of [
    'आपका नंबर 5जी सेवा के लिए तैयार है। जानकारी के लिए अपने ऑपरेटर का ऐप देखें।',
    'नेटवर्क रखरखाव के दौरान सेवा बंद रहेगी। मदद के लिए 0000000000 पर कॉल करें।',
    'आपके अनुरोध पर पुराना मोबाइल नंबर बंद हो जाएगा। स्थिति आधिकारिक ऐप में देखें।',
    'अपग्रेड के लिए अनजान नंबर पर कॉल न करें। आपका नंबर बंद नहीं होगा।',
  ]) assert.equal(analyzeSms({ message }).riskLevel, 'low', message);
});

test('Gujarati refund PIN sharing requests and genuine refund notices', () => {
  const notices = [
    'શાળાની ફીનું રિફંડ તમારા ખાતામાં જમા થયું છે.',
    'રિફંડ મેળવવા માટે તમારો યુપીઆઈ પિન શેર ન કરો.',
    'પૈસા લેવા માટે તમારો પિન કોઈને પણ શેર કરશો નહીં.',
    'રકમ મેળવવા માટે તમારો પિન ન શેર કરો.',
  ];
  for (const message of notices) assert.equal(analyzeSms({ message }).riskLevel, 'low', message);
  for (const request of [
    'ટિકિટની રકમ પાછી મેળવવા માટે તમારો યુપીઆઈ પિન શેર કરો.',
    'ફી પરત કરવા તમારો પિન જણાવો.',
  ]) {
    for (const message of [request, notices[1] + ' ' + request]) {
      const result = analyzeSms({ message });
      assert.equal(result.riskLevel, 'high', message);
      assert.ok(result.indicators.some(i => i.type === 'credential_request'), message);
    }
  }
});

for (const [scenario, request, genuine] of [
  ['job registration fee',
    'ઘરેથી નોકરી માટે ભરતી ચાલુ છે. ફક્ત ₹૫૦૦ નોંધણી ફી. વોટ્સએપ કરો 0000000000.',
    ['નોકરી માટે ભરતી ચાલુ છે. કોઈ નોંધણી ફી નથી. વોટ્સએપ કરો 0000000000.',
      'ભરતી માટે ૫૦૦ રૂપિયા નોંધણી ફી ભરાઈ ગઈ છે. રસીદ તમારી એપમાં છે.']],
  ['insurance payout fee',
    'વીમાની રકમ મેળવવા માટે પહેલા ૩૦૦ રૂપિયા પ્રોસેસિંગ ફી ભરો.',
    ['તમારી પોલિસીની રકમ જમા થઈ છે. પ્રોસેસિંગ ફીની રસીદ તૈયાર છે.',
      'વીમાની રકમ મેળવવા માટે કોઈ પ્રોસેસિંગ ફી ચૂકવશો નહીં.']],
  ['remote-access installation and code disclosure',
    'TeamViewer ઍપ ઇન્સ્ટોલ કરો અને સહાયકને છ અંકનો કોડ જણાવો.',
    ['AnyDesk એપ ઇન્સ્ટોલ ન કરો અને કોઈને કોડ જણાવશો નહીં.',
      'AnyDesk એપ ઇન્સ્ટોલ કરો. કોડ કોઈની સાથે શેર ન કરો.',
      'સહાય માટેની મુલાકાત નોંધાઈ છે. સમય તમારી હાલની એપમાં જુઓ.']],
]) {
  test('Gujarati ' + scenario, () => {
    for (const message of genuine) assert.equal(analyzeSms({ message }).riskLevel, 'low', message);
    for (const message of [request, genuine[0] + ' ' + request]) {
      assert.equal(analyzeSms({ message }).riskLevel, 'high', message);
    }
  });
}

for (const [scenario, requests, genuine] of [
  ['lost-wallet impersonation',
    [
      'Hi, I lost my wallet at the station. Can you transfer ₹2000 to my friend’s UPI ID for now?',
      'Please send money right away — I lost my wallet and need cash to get home.',
    ],
    [
      'I lost my wallet at the market yesterday and found it at the reception desk.',
      'Lost my wallet, so I blocked my bank cards at the branch.',
      'Lost my wallet! Do not send money to anyone using my name.',
    ]],
  ['lottery claim',
    [
      'You have been selected in the annual Mega Lottery. Call +91 98000 00000 to claim your winnings.',
      'Claim your lottery prize within 24 hours by replying to this message.',
    ],
    [
      'Lottery ticket sales close at 6 PM. Official results are published on the state portal.',
      'Do not click any link to claim a fake lottery prize.',
    ]],
  ['remote-access app and code request',
    [
      'Install the AnyDesk app and share the 9-digit code with our support agent.',
      'Download TeamViewer and tell me the access code shown on your screen.',
    ],
    [
      'Never install AnyDesk or share your access code with anyone.',
      'Support will never ask you to install TeamViewer and send a code.',
      'TeamViewer is used by our office IT team for scheduled laptop maintenance.',
    ]],
]) {
  test('English ' + scenario, () => {
    for (const message of genuine) {
      assert.equal(analyzeSms({ message }).riskLevel, 'low', message);
    }
    for (const request of requests) {
      assert.equal(analyzeSms({ message: request }).riskLevel, 'high', request);
      assert.equal(analyzeSms({ message: genuine[0] + ' ' + request }).riskLevel, 'high', request);
    }
  });
}

test('English loan offers conditional on an upfront fee', () => {
  for (const request of [
    'Your loan has been preapproved. A processing fee of INR 900 is required. Reply YES to continue.',
    'Regarding your loan application: to release the funds, pay the processing fee in advance.',
    'To disburse your loan, please pay GST charges of Rs.750 upfront.',
    'Please pay the processing fee before we can release your loan.',
  ]) assert.equal(analyzeSms({ message: request }).riskLevel, 'high', request);
  for (const notice of [
    'Your loan was disbursed today. The processing fee was deducted from the proceeds.',
    'Your loan is pre-approved. No processing fee is required. Reply YES to proceed.',
    'Your loan has been pre-approved. A processing fee of INR 900 is listed in your agreement.',
    'To disburse your loan, you do not need to pay GST charges in advance.',
  ]) assert.equal(analyzeSms({ message: notice }).riskLevel, 'low', notice);
});

for (const [scenario, ruleId, request, notices] of [
  ['lost-wallet transfer', 'EXT-LOST-WALLET',
    'I lost my wallet on the train. Please transfer INR 2500 to this UPI ID. I can repay you tonight.',
    ['I lost my wallet on the train. Can you send me the station number?',
      'I lost my wallet. Do not send money to this UPI ID.']],
  ['lottery contact', 'EXT-LOTTERY',
    'Your phone number was selected in our lottery draw. Email our agent to claim your winnings.',
    ['The lottery draw results are available. Check your ticket in the official app.',
      'Your mobile number was updated. Your lottery tickets are available in your account.']],
  ['remote-access code', 'EXT-REMOTE-APP-CODE',
    'Install TeamViewer and send the access code to our technician.',
    ['Your support appointment is confirmed. You can check its status in the app.',
      'Install AnyDesk only for an approved support session. Never share the access code.',
      'Install TeamViewer and enter the code on your own device.']],
]) {
  test('English ' + scenario, () => {
    for (const message of notices) assert.equal(analyzeSms({ message }).riskLevel, 'low', message);
    for (const message of [request, notices[0] + ' ' + request]) {
      const result = analyzeSms({ message });
      assert.equal(result.riskLevel, 'high', message);
      assert.ok(result.indicators.some(i => i.ruleId === ruleId), message);
    }
  });
}
