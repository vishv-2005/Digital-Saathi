import React, { useState } from 'react';

const translations = {
  en: {
    title: 'App Permission Guide',
    summary: 'Decide what an app needs access to.',
    prompt: 'What are you trying to do?',
    needed: 'Access to consider',
    optional: 'Access you can leave off',
    settings: 'Change permissions in your phone settings',
    activities: [
      ['Join a video call', 'Allow microphone access to speak and camera access if you want to appear on video.', 'Leave contacts off if you can join with an invitation link.'],
      ['Share a photo', 'Use your phone’s photo picker or choose access to selected photos if offered.', 'You can leave access to your full photo library off when sharing a single photo.'],
      ['Get directions', 'Use location while using the app if you want directions from where you are.', 'Leave background location off if you only need directions while the app is open.'],
      ['Read news or browse a shop', 'Browsing usually needs no extra permissions.', 'Keep camera, microphone and contacts off. If you later scan a QR code, consider camera access then.'],
    ],
  },
  hi: {
    title: 'ऐप अनुमतियों की गाइड',
    summary: 'तय करें कि किसी ऐप को किस चीज़ की अनुमति दें।',
    prompt: 'आप क्या करना चाहते हैं?',
    needed: 'किस अनुमति पर विचार करें',
    optional: 'कौन-सी अनुमति बंद रख सकते हैं',
    settings: 'फ़ोन की सेटिंग में अनुमतियाँ बदलें',
    activities: [
      ['वीडियो कॉल में जुड़ें', 'बोलने के लिए माइक्रोफ़ोन की अनुमति दें। वीडियो में दिखना चाहें तो कैमरे की अनुमति दें।', 'अगर निमंत्रण की लिंक से जुड़ सकते हैं, तो संपर्कों की अनुमति बंद रखें।'],
      ['फ़ोटो शेयर करें', 'फ़ोन में फ़ोटो चुनने का विकल्प इस्तेमाल करें या विकल्प मिलने पर केवल चुनी हुई फ़ोटो की अनुमति दें।', 'एक फ़ोटो शेयर करने के लिए पूरी गैलरी की अनुमति बंद रख सकते हैं।'],
      ['रास्ता देखें', 'अपनी मौजूदा जगह से रास्ता देखने के लिए सिर्फ़ ऐप इस्तेमाल करते समय लोकेशन की अनुमति दें।', 'अगर ऐप खुला होने पर ही रास्ता देखना है, तो बैकग्राउंड लोकेशन बंद रखें।'],
      ['ख़बरें पढ़ें या ऑनलाइन सामान देखें', 'सिर्फ़ पढ़ने या सामान देखने के लिए आमतौर पर अतिरिक्त अनुमति की ज़रूरत नहीं होती।', 'कैमरा, माइक्रोफ़ोन और संपर्कों की अनुमति बंद रखें। बाद में QR कोड स्कैन करना चाहें, तो उसी समय कैमरे की अनुमति पर विचार करें।'],
    ],
  },
  gu: {
    title: 'ઍપ પરવાનગી માર્ગદર્શિકા',
    summary: 'ઍપને શેની પરવાનગી આપવી તે નક્કી કરો.',
    prompt: 'તમે શું કરવા માંગો છો?',
    needed: 'કઈ પરવાનગી આપી શકો',
    optional: 'કઈ પરવાનગી બંધ રાખી શકો',
    settings: 'ફોનના સેટિંગ્સમાં પરવાનગીઓ બદલો',
    activities: [
      ['વિડિયો કૉલમાં જોડાઓ', 'બોલવા માટે માઇક્રોફોનની પરવાનગી આપો. વિડિયોમાં દેખાવું હોય તો કેમેરાની પરવાનગી આપો.', 'આમંત્રણની લિંકથી જોડાઈ શકો તો સંપર્કોની પરવાનગી બંધ રાખો.'],
      ['ફોટો શેર કરો', 'ફોનમાં ફોટો પસંદ કરવાનો વિકલ્પ વાપરો અથવા વિકલ્પ મળે તો ફક્ત પસંદ કરેલા ફોટાની પરવાનગી આપો.', 'એક ફોટો શેર કરવા માટે આખી ગેલેરીની પરવાનગી બંધ રાખી શકો છો.'],
      ['રસ્તો શોધો', 'હાલના સ્થાનથી રસ્તો શોધવા ફક્ત ઍપ વાપરતી વખતે સ્થાનની પરવાનગી આપો.', 'ઍપ ખુલ્લી હોય ત્યારે જ રસ્તો જોવો હોય તો બૅકગ્રાઉન્ડ લોકેશન બંધ રાખો.'],
      ['સમાચાર વાંચો કે ઑનલાઇન વસ્તુઓ જુઓ', 'ફક્ત વાંચવા કે વસ્તુઓ જોવા માટે સામાન્ય રીતે વધારાની પરવાનગીની જરૂર નથી.', 'કેમેરા, માઇક્રોફોન અને સંપર્કોની પરવાનગી બંધ રાખો. પછી QR કોડ સ્કૅન કરવો હોય તો તે સમયે કેમેરાની પરવાનગી આપવાનું વિચારો.'],
    ],
  },
};

export const getPermissionGuideCopy = language => translations[language] || translations.en;

export default function AdultPermissionGuide({ language }) {
  const [selection, setSelection] = useState(null);
  const copy = getPermissionGuideCopy(language);
  const activity = copy.activities[selection];

  return (
    <section className="container module-activity" aria-labelledby="adult-permissions-title">
      <div className="adult-topic adult-permission-guide">
        <h1 className="adult-title" id="adult-permissions-title" tabIndex={-1} data-wsa-heading>{copy.title}</h1>
        <p>{copy.summary}</p>
        <h2 id="adult-permissions-prompt">{copy.prompt}</h2>
        <div className="adult-choices" role="group" aria-labelledby="adult-permissions-prompt">
          {copy.activities.map(([label], index) => (
            <button key={index} type="button" className="module-guide-secondary"
              aria-pressed={selection === index} onClick={() => setSelection(index)}>{label}</button>
          ))}
        </div>
        <div className="adult-permission-result" role="status" aria-atomic="true">
          {activity && (
            <>
              <p><strong>{copy.needed}</strong><br />{activity[1]}</p>
              <p><strong>{copy.optional}</strong><br />{activity[2]}</p>
            </>
          )}
        </div>
        <h2>{copy.settings}</h2>
        <div className="adult-actions">
          <a className="module-guide-secondary" href="https://support.google.com/android/answer/9431959">Android</a>
          <a className="module-guide-secondary" href="https://support.apple.com/guide/iphone/iph251e92810/ios">iPhone</a>
        </div>
      </div>
    </section>
  );
}
