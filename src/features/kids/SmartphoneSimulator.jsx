import React, { useState } from 'react';
import { Smartphone, Wifi, ShieldCheck, Lock, Download, CheckCircle2, AlertTriangle } from 'lucide-react';
import { useLanguage } from '../../hooks/useLanguage';
import { useProgress } from '../../hooks/useProgress';
import GameFeedback from '../../components/GameFeedback';

const SIM_CONTENT = {
  en: {
    title: 'Smartphone Safety Simulator (Fictional Device)',
    subtitle: 'Practise checking Wi-Fi, app permissions, privacy settings, and app downloads on a safe virtual phone.',
    tasks: [
      {
        id: 'wifi',
        tab: 'Wi-Fi Settings',
        prompt: 'You want to do school homework. Which Wi-Fi network should you connect to?',
        options: [
          { label: 'Free_Airport_Public_Open (No Password)', safe: false },
          { label: 'Home_Family_WiFi (Secured WPA2)', safe: true },
        ],
        successMsg: 'Correct! Password-protected home Wi-Fi keeps your browsing private and safer.',
        failMsg: 'Careful! Open public Wi-Fi without a password is not safe for personal accounts.',
      },
      {
        id: 'permissions',
        tab: 'App Permissions',
        prompt: 'A new "Flashlight" app asks for access to Contacts, Location, and Camera. What should you choose?',
        options: [
          { label: 'Allow All Permissions', safe: false },
          { label: 'Deny Unnecessary Permissions', safe: true },
        ],
        successMsg: 'Great choice! A flashlight app does not need your contacts or location.',
        failMsg: 'Watch out! Allowing unnecessary permissions exposes your private information.',
      },
      {
        id: 'privacy',
        tab: 'Privacy Settings',
        prompt: 'Your learning profile visibility is currently set to "Public (Anyone Online)". What should you do?',
        options: [
          { label: 'Switch to "Private (Friends & Family Only)"', safe: true },
          { label: 'Keep it "Public" so strangers can view it', safe: false },
        ],
        successMsg: 'Smart! Private profiles protect your name, photos, and school details from strangers.',
        failMsg: 'Public profiles let unknown people view your details. Always keep profiles private.',
      },
      {
        id: 'download',
        tab: 'App Download',
        prompt: 'You want to install a dictionary app. Which source is safe?',
        options: [
          { label: 'Official App Store (Verified Publisher)', safe: true },
          { label: 'Random APK link from an unknown chat', safe: false },
        ],
        successMsg: 'Well done! Official app stores check apps for safety before you download them.',
        failMsg: 'Never install unknown APK files from random chat links — they may contain harmful software.',
      },
    ],
    completedLabel: 'Tasks Completed',
  },
  hi: {
    title: 'स्मार्टफोन सुरक्षा सिमुलेटर (काल्पनिक डिवाइस)',
    subtitle: 'एक सुरक्षित वर्चुअल फ़ोन पर वाई-फ़ाई, ऐप अनुमतियाँ, गोपनीयता सेटिंग्स और ऐप डाउनलोड जांचने का अभ्यास करें।',
    tasks: [
      {
        id: 'wifi',
        tab: 'वाई-फ़ाई सेटिंग्स',
        prompt: 'आपको स्कूल का होमवर्क करना है। आप किस वाई-फ़ाई नेटवर्क से जुड़ेंगे?',
        options: [
          { label: 'Free_Public_Open (बिना पासवर्ड)', safe: false },
          { label: 'Home_Family_WiFi (सुरक्षित पासवर्ड)', safe: true },
        ],
        successMsg: 'सही! पासवर्ड से सुरक्षित होम वाई-फ़ाई आपकी ब्राउज़िंग को निजी रखता है।',
        failMsg: 'सावधान! बिना पासवर्ड वाला खुला सार्वजनिक वाई-फ़ाई सुरक्षित नहीं होता।',
      },
      {
        id: 'permissions',
        tab: 'ऐप अनुमतियाँ',
        prompt: 'एक नया "टॉर्च" ऐप कॉन्टैक्ट्स, लोकेशन और कैमरा की अनुमति मांगता है। आप क्या चुनेंगे?',
        options: [
          { label: 'सभी अनुमतियाँ स्वीकार करें', safe: false },
          { label: 'अनावश्यक अनुमतियाँ अस्वीकार करें', safe: true },
        ],
        successMsg: 'बहुत बढ़िया! टॉर्च ऐप को आपके कॉन्टैक्ट्स या लोकेशन की जरूरत नहीं है।',
        failMsg: 'ध्यान रखें! अनावश्यक अनुमतियाँ देने से आपकी निजी जानकारी उजागर हो सकती है।',
      },
      {
        id: 'privacy',
        tab: 'गोपनीयता सेटिंग्स',
        prompt: 'आपकी प्रोफ़ाइल अभी "Public (कोई भी देख सकता है)" पर है। आपको क्या करना चाहिए?',
        options: [
          { label: '"Private (केवल मित्र और परिवार)" पर बदलें', safe: true },
          { label: '"Public" ही रहने दें', safe: false },
        ],
        successMsg: 'स्मार्ट! निजी प्रोफ़ाइल आपके नाम और फोटो को अजनबियों से बचाती है।',
        failMsg: 'सार्वजनिक प्रोफ़ाइल से अजनबी आपकी जानकारी देख सकते हैं। हमेशा इसे निजी रखें।',
      },
      {
        id: 'download',
        tab: 'ऐप डाउनलोड',
        prompt: 'आपको एक डिक्शनरी ऐप इंस्टॉल करना है। कौन सा स्रोत सुरक्षित है?',
        options: [
          { label: 'आधिकारिक ऐप स्टोर (सत्यापित प्रकाशक)', safe: true },
          'अनजान चैट से मिला APK लिंक',
        ].map((o) => (typeof o === 'string' ? { label: o, safe: false } : o)),
        successMsg: 'शाबाश! आधिकारिक ऐप स्टोर डाउनलोड से पहले ऐप्स की सुरक्षा जांचते हैं।',
        failMsg: 'अनजान चैट लिंक से कभी भी APK फ़ाइलें इंस्टॉल न करें।',
      },
    ],
    completedLabel: 'पूर्ण किए गए कार्य',
  },
  gu: {
    title: 'સ્માર્ટફોન સુરક્ષા સિમ્યુલેટર (કાલ્પનિક ડિવાઇસ)',
    subtitle: 'સુરક્ષિત વર્ચ્યુઅલ ફોન પર Wi-Fi, એપ પરવાનગીઓ, પ્રાઇવસી સેટિંગ્સ અને એપ ડાઉનલોડ તપાસવાનો અભ્યાસ કરો.',
    tasks: [
      {
        id: 'wifi',
        tab: 'Wi-Fi સેટિંગ્સ',
        prompt: 'તમારે શાળાનું હોમવર્ક કરવું છે. તમે કયા Wi-Fi નેટવર્ક સાથે જોડાશો?',
        options: [
          { label: 'Free_Public_Open (પાસવર્ડ વિના)', safe: false },
          { label: 'Home_Family_WiFi (સુરક્ષિત પાસવર્ડ)', safe: true },
        ],
        successMsg: 'સાચું! પાસવર્ડથી સુરક્ષિત ઘરનું Wi-Fi તમારી બ્રાઉઝિંગને ખાનગી રાખે છે.',
        failMsg: 'સાવધાન! પાસવર્ડ વિનાનું ખુલ્લું જાહેર Wi-Fi સુરક્ષિત હોતું નથી.',
      },
      {
        id: 'permissions',
        tab: 'એપ પરવાનગીઓ',
        prompt: 'એક નવી "ફ્લેશલાઇટ" એપ કોન્ટેક્ટ્સ, લોકેશન અને કેમેરાની પરવાનગી માંગે છે. તમે શું પસંદ કરશો?',
        options: [
          { label: 'બધી પરવાનગીઓ સ્વીકારો', safe: false },
          { label: 'બિનજરૂરી પરવાનગીઓ નકારો', safe: true },
        ],
        successMsg: 'ખૂબ સરસ! ફ્લેશલાઇટ એપને તમારા કોન્ટેક્ટ્સ કે લોકેશનની જરૂર નથી.',
        failMsg: 'ધ્યાન રાખો! બિનજરૂરી પરવાનગીઓ આપવાથી તમારી અંગત માહિતી જોખમાય છે.',
      },
      {
        id: 'privacy',
        tab: 'પ્રાઇવસી સેટિંગ્સ',
        prompt: 'તમારી પ્રોફાઇલ હાલમાં "Public (કોઈપણ જોઈ શકે)" પર છે. તમારે શું કરવું જોઈએ?',
        options: [
          { label: '"Private (માત્ર મિત્રો અને પરિવાર)" પર બદલો', safe: true },
          { label: '"Public" જ રહેવા દો', safe: false },
        ],
        successMsg: 'સરસ! ખાનગી પ્રોફાઇલ તમારા નામ અને ફોટાને અજાણ્યા લોકોથી સુરક્ષિત રાખે છે.',
        failMsg: 'જાહેર પ્રોફાઇલ અજાણ્યા લોકોને તમારી વિગતો જોવા દે છે. હંમેશા ખાનગી રાખો.',
      },
      {
        id: 'download',
        tab: 'એપ ડાઉનલોડ',
        prompt: 'તમારે ડિક્શનરી એપ ઇન્સ્ટોલ કરવી છે. કયો સ્ત્રોત સુરક્ષિત છે?',
        options: [
          { label: 'સત્તાવાર એપ સ્ટોર (ચકાસાયેલ પ્રકાશક)', safe: true },
          { label: 'અજાણી ચેટમાંથી મળેલી APK લિંક', safe: false },
        ],
        successMsg: 'શાબાશ! સત્તાવાર એપ સ્ટોર ડાઉનલોડ કરતા પહેલા એપ્સની સુરક્ષા તપાસે છે.',
        failMsg: 'અજાણી ચેટ લિંકમાંથી ક્યારેય APK ફાઇલો ઇન્સ્ટોલ કરશો નહીં.',
      },
    ],
    completedLabel: 'પૂર્ણ કરેલા કાર્યો',
  },
};

const TASK_ICONS = {
  wifi: Wifi,
  permissions: ShieldCheck,
  privacy: Lock,
  download: Download,
};

export default function SmartphoneSimulator() {
  const { language } = useLanguage();
  const { completeGame } = useProgress();
  const content = SIM_CONTENT[language] || SIM_CONTENT.en;

  const [activeTaskIdx, setActiveTaskIdx] = useState(0);
  const [selectedIdx, setSelectedIdx] = useState(null);
  const [solvedIds, setSolvedIds] = useState([]);

  const task = content.tasks[activeTaskIdx];
  const IconComp = TASK_ICONS[task.id] || Smartphone;
  const chosen = selectedIdx !== null ? task.options[selectedIdx] : null;

  const handleSelectOption = (idx) => {
    setSelectedIdx(idx);
    const opt = task.options[idx];
    if (opt.safe && !solvedIds.includes(task.id)) {
      const nextSolved = [...solvedIds, task.id];
      setSolvedIds(nextSolved);
      if (nextSolved.length === content.tasks.length) {
        completeGame('smartphone-simulator', 2, content.title);
      }
    }
  };

  return (
    <div className="sim-shell">
      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 10, marginBottom: 14 }}>
        <div>
          <h3 style={{ margin: '0 0 4px', display: 'flex', alignItems: 'center', gap: 8 }}>
            <Smartphone size={22} color="#0284c7" aria-hidden="true" />
            {content.title}
          </h3>
          <p style={{ margin: 0, color: 'var(--ds-text-muted)', fontSize: '0.94rem' }}>{content.subtitle}</p>
        </div>
        <span className="section-badge" style={{ marginBottom: 0 }}>
          {content.completedLabel}: {solvedIds.length} / {content.tasks.length}
        </span>
      </div>

      <div className="sim-phone-frame">
        <div className="sim-phone-notch" aria-hidden="true">
          <span>Digital Saathi Virtual Phone</span>
          <span>10:30 AM • Demo</span>
        </div>

        <div className="sim-phone-tabs" role="tablist" aria-label={content.title}>
          {content.tasks.map((tItem, idx) => {
            const TabIcon = TASK_ICONS[tItem.id] || Smartphone;
            const isDone = solvedIds.includes(tItem.id);
            return (
              <button
                key={tItem.id}
                type="button"
                role="tab"
                aria-selected={activeTaskIdx === idx}
                className={`sim-phone-tab ${activeTaskIdx === idx ? 'active' : ''}`}
                onClick={() => {
                  setActiveTaskIdx(idx);
                  setSelectedIdx(null);
                }}
              >
                <TabIcon size={15} aria-hidden="true" />
                <span>{tItem.tab}</span>
                {isDone && <CheckCircle2 size={14} color="#16a34a" aria-hidden="true" />}
              </button>
            );
          })}
        </div>

        <div className="sim-phone-screen">
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
            <div style={{ width: 40, height: 40, borderRadius: 12, background: '#e0f2fe', color: '#0284c7', display: 'grid', placeItems: 'center' }}>
              <IconComp size={20} aria-hidden="true" />
            </div>
            <strong style={{ fontSize: '1.05rem', color: 'var(--ds-navy)' }}>{task.prompt}</strong>
          </div>

          <div className="option-btn-grid">
            {task.options.map((opt, idx) => {
              let cls = 'option-choice-btn';
              if (selectedIdx === idx) {
                cls += opt.safe ? ' selected-correct' : ' selected-wrong';
              }
              return (
                <button
                  key={idx}
                  type="button"
                  className={cls}
                  onClick={() => handleSelectOption(idx)}
                >
                  {selectedIdx === idx &&
                    (opt.safe ? (
                      <CheckCircle2 size={18} aria-hidden="true" />
                    ) : (
                      <AlertTriangle size={18} aria-hidden="true" />
                    ))}
                  <span>{opt.label}</span>
                </button>
              );
            })}
          </div>

          {chosen && (
            <GameFeedback
              type={chosen.safe ? 'success' : 'danger'}
              title={chosen.safe ? 'Safe Choice!' : 'Risky Choice!'}
              explanation={chosen.safe ? task.successMsg : task.failMsg}
            />
          )}
        </div>
      </div>
    </div>
  );
}
