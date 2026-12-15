import { test } from 'node:test';
import assert from 'node:assert/strict';
import { analyzeSms } from '../engine/index.js';
import { getSmsText } from '../data/smsTranslations.js';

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
