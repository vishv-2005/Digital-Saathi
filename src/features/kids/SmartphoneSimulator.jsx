import React, { useEffect, useRef, useState } from 'react';
import { Smartphone, Wifi, ShieldCheck, Lock, Download, CheckCircle2, AlertTriangle, Signal, BatteryFull, ChevronRight } from 'lucide-react';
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
  const tabsRef = useRef(null);
  const tabRefs = useRef([]);

  // Keep the active tab visible when the strip overflows (desktop and mobile).
  useEffect(() => {
    const bar = tabsRef.current;
    const btn = tabRefs.current[activeTaskIdx];
    if (!bar || !btn) return;
    const left = btn.offsetLeft - (bar.clientWidth - btn.offsetWidth) / 2;
    bar.scrollLeft = Math.max(0, left);
  }, [activeTaskIdx]);

  const handleTabKeyDown = (event, idx) => {
    const last = content.tasks.length - 1;
    let next = null;
    if (event.key === 'ArrowRight') next = idx === last ? 0 : idx + 1;
    else if (event.key === 'ArrowLeft') next = idx === 0 ? last : idx - 1;
    else if (event.key === 'Home') next = 0;
    else if (event.key === 'End') next = last;
    if (next === null) return;
    event.preventDefault();
    setActiveTaskIdx(next);
    setSelectedIdx(null);
    tabRefs.current[next]?.focus();
  };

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
      <div className="sim-shell-head">
        <div>
          <h3 className="sim-title">
            <Smartphone size={22} aria-hidden="true" />
            {content.title}
          </h3>
          <p className="sim-subtitle">{content.subtitle}</p>
        </div>
        <span className="section-badge sim-count-badge">
          {content.completedLabel}: {solvedIds.length} / {content.tasks.length}
        </span>
      </div>

      <div className="sim-stage">
        <div className="sim-phone" role="group" aria-label={content.title}>
          <span className="sim-side-btn sim-side-btn--vol-up" aria-hidden="true" />
          <span className="sim-side-btn sim-side-btn--vol-down" aria-hidden="true" />
          <span className="sim-side-btn sim-side-btn--power" aria-hidden="true" />

          <div className="sim-phone-inner">
            <div className="sim-status-bar" aria-hidden="true">
              <span className="sim-status-time">9:41</span>
              <span className="sim-island" />
              <span className="sim-status-icons">
                <Signal size={14} strokeWidth={2.6} />
                <Wifi size={14} strokeWidth={2.6} />
                <BatteryFull size={18} strokeWidth={2} />
              </span>
            </div>

            <div className="sim-app">
              <div className="sim-app-header">
                <span className="sim-app-icon"><IconComp size={20} aria-hidden="true" /></span>
                <div className="sim-app-heading">
                  <strong>{task.tab}</strong>
                  <span>{content.completedLabel} {solvedIds.length}/{content.tasks.length}</span>
                </div>
              </div>

              <div className="sim-phone-tabs" role="tablist" aria-label={content.title} ref={tabsRef}>
                {content.tasks.map((tItem, idx) => {
                  const TabIcon = TASK_ICONS[tItem.id] || Smartphone;
                  const isDone = solvedIds.includes(tItem.id);
                  return (
                    <button
                      key={tItem.id}
                      type="button"
                      role="tab"
                      id={`sim-tab-${tItem.id}`}
                      aria-selected={activeTaskIdx === idx}
                      aria-controls="sim-task-panel"
                      tabIndex={activeTaskIdx === idx ? 0 : -1}
                      ref={(el) => { tabRefs.current[idx] = el; }}
                      onKeyDown={(event) => handleTabKeyDown(event, idx)}
                      className={`sim-phone-tab ${activeTaskIdx === idx ? 'active' : ''} ${isDone ? 'done' : ''}`}
                      onClick={() => {
                        setActiveTaskIdx(idx);
                        setSelectedIdx(null);
                      }}
                    >
                      <TabIcon size={16} aria-hidden="true" />
                      <span>{tItem.tab}</span>
                      {isDone && <CheckCircle2 size={13} className="sim-tab-done" aria-hidden="true" />}
                    </button>
                  );
                })}
              </div>

              <div className="sim-phone-screen" id="sim-task-panel" role="tabpanel" aria-labelledby={`sim-tab-${task.id}`}>
                <div className="sim-task-card">
                  <span className="sim-task-label">{task.tab}</span>
                  <h4>{task.prompt}</h4>
                </div>

                <div className="sim-choice-list">
                  {task.options.map((opt, idx) => {
                    const isSelected = selectedIdx === idx;
                    return (
                      <button
                        key={idx}
                        type="button"
                        className={`sim-choice ${isSelected ? (opt.safe ? 'is-safe' : 'is-risk') : ''}`}
                        aria-pressed={isSelected}
                        onClick={() => handleSelectOption(idx)}
                      >
                        <span className="sim-choice-radio" aria-hidden="true">
                          {isSelected &&
                            (opt.safe ? <CheckCircle2 size={16} /> : <AlertTriangle size={16} />)}
                        </span>
                        <span className="sim-choice-label">{opt.label}</span>
                        <ChevronRight size={17} className="sim-choice-chevron" aria-hidden="true" />
                      </button>
                    );
                  })}
                </div>

                {chosen && (
                  <div className="sim-feedback">
                    <GameFeedback
                      type={chosen.safe ? 'success' : 'danger'}
                      title={chosen.safe ? 'Safe Choice!' : 'Risky Choice!'}
                      explanation={chosen.safe ? task.successMsg : task.failMsg}
                    />
                  </div>
                )}
              </div>

              <div className="sim-home-indicator" aria-hidden="true" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
