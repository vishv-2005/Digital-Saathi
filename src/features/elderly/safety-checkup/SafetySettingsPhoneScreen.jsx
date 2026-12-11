import React from 'react';
import { CheckCircle2, Key, Lock, RefreshCw, ShieldCheck, Sliders } from 'lucide-react';

/**
 * Fictional settings practice screens rendered inside Phase 4 VirtualPhone.jsx.
 * Zero real device inspection, zero password inputs, zero real permission APIs.
 */
export default function SafetySettingsPhoneScreen({
  guideId,
  simPracticeState,
  language,
  copy,
  dispatch,
  onCompleteGuide,
}) {
  const simTitle = copy.simTitles[guideId] || copy.simTitles['screen-lock'];

  const renderScreenLock = () => {
    const selected = simPracticeState.screenLockMethod;
    const labels = {
      en: {
        status: selected ? 'Practice Screen Lock: ON (6+ Digit PIN / Biometric)' : 'Practice Screen Lock: OFF',
        prompt: 'Choose a secure fictional lock method (no real PIN is entered here):',
        btn: 'Select Secure Lock Method (6+ Digit PIN / Biometric)',
        done: 'Great! On your real phone, go to Settings → Security & privacy → Screen lock, and set Auto-lock to 30–60 seconds.',
      },
      hi: {
        status: selected ? 'अभ्यास स्क्रीन लॉक: चालू (6+ अंकों का PIN / बायोमेट्रिक)' : 'अभ्यास स्क्रीन लॉक: बंद',
        prompt: 'सुरक्षित काल्पनिक लॉक तरीका चुनें (यहाँ कोई असली PIN नहीं डाला जाता):',
        btn: 'सुरक्षित लॉक चुनें (6+ अंकों का PIN / बायोमेट्रिक)',
        done: 'बढ़िया! अपने असली फ़ोन में Settings → Security & privacy → Screen lock खोलें और ऑटो-लॉक लगाएं।',
      },
      gu: {
        status: selected ? 'પ્રેક્ટિસ સ્ક્રીન લોક: ચાલુ (6+ અંકનો PIN / બાયોમેટ્રિક)' : 'પ્રેક્ટિસ સ્ક્રીન લોક: બંધ',
        prompt: 'સુરક્ષિત કાલ્પનિક લોક પદ્ધતિ પસંદ કરો (અહીં સાચો PIN નાખવાનો નથી):',
        btn: 'સુરક્ષિત લોક પસંદ કરો (6+ અંકનો PIN / બાયોમેટ્રિક)',
        done: 'સરસ! તમારા સાચા ફોનમાં Settings → Security & privacy → Screen lock ખોલો અને ઓટો-લોક સેટ કરો.',
      },
    }[language] || {};

    return (
      <>
        <span className="ds-sc-phone-tag">{copy.simDisclaimer}</span>
        <div className="ds-sc-phone-card">
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontWeight: 800 }}>
            <Lock size={18} color="#0f766e" aria-hidden="true" />
            {labels.status}
          </span>
          <p style={{ margin: 0 }}>{labels.prompt}</p>
        </div>
        <button
          type="button"
          data-sc-sim-action="screen-lock"
          className="ds-sc-btn-primary"
          onClick={() => {
            dispatch({ type: 'UPDATE_SIM_PRACTICE', patch: { screenLockMethod: 'secure' } });
            onCompleteGuide();
          }}
        >
          {labels.btn}
        </button>
        {selected && (
          <div className="ds-sc-phone-card" style={{ borderColor: '#15803d', background: '#f0fdf4' }}>
            <CheckCircle2 size={18} color="#15803d" aria-hidden="true" />
            <p style={{ margin: 0 }}>{labels.done}</p>
          </div>
        )}
      </>
    );
  };

  const renderAppPermissions = () => {
    const allowed = simPracticeState.calcContactsAllowed;
    const labels = {
      en: {
        app: 'Demo Calculator · Contacts Permission',
        desc: 'A simple calculator does not need access to your Contacts list. Essential apps like Maps need Location while using the app.',
        denyBtn: 'Do Not Allow Contacts for Demo Calculator',
        done: 'Well done! Denying unnecessary Contacts access protects your privacy without affecting the calculator.',
      },
      hi: {
        app: 'डेमो कैलकुलेटर · संपर्क (Contacts) अनुमति',
        desc: 'सामान्य कैलकुलेटर को आपके संपर्क (Contacts) देखने की ज़रूरत नहीं होती।',
        denyBtn: 'डेमो कैलकुलेटर के लिए संपर्क अनुमति बंद करें',
        done: 'शाबाश! अनावश्यक संपर्क अनुमति बंद करने से कैलकुलेटर ठीक काम करता रहता है और निजता सुरक्षित रहती है।',
      },
      gu: {
        app: 'ડેમો કેલ્ક્યુલેટર · કોન્ટેક્ટ્સ પરવાનગી',
        desc: 'સાદા કેલ્ક્યુલેટરને તમારા કોન્ટેક્ટ્સ જોવાની જરૂર હોતી નથી.',
        denyBtn: 'ડેમો કેલ્ક્યુલેટર માટે કોન્ટેક્ટ્સ પરવાનગી બંધ કરો',
        done: 'સરસ! બિનજરૂરી કોન્ટેક્ટ્સ પરવાનગી બંધ કરવાથી તમારી ગોપનીયતા જળવાય છે.',
      },
    }[language] || {};

    return (
      <>
        <span className="ds-sc-phone-tag">{copy.simDisclaimer}</span>
        <div className="ds-sc-phone-card">
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontWeight: 800 }}>
            <Sliders size={18} color="#0f766e" aria-hidden="true" />
            {labels.app}
          </span>
          <p style={{ margin: 0 }}>{labels.desc}</p>
        </div>
        <button
          type="button"
          data-sc-sim-action="deny-calc-contacts"
          className="ds-sc-btn-primary"
          onClick={() => {
            dispatch({ type: 'UPDATE_SIM_PRACTICE', patch: { calcContactsAllowed: false } });
            onCompleteGuide();
          }}
        >
          {labels.denyBtn}
        </button>
        {!allowed && (
          <div className="ds-sc-phone-card" style={{ borderColor: '#15803d', background: '#f0fdf4' }}>
            <CheckCircle2 size={18} color="#15803d" aria-hidden="true" />
            <p style={{ margin: 0 }}>{labels.done}</p>
          </div>
        )}
      </>
    );
  };

  const renderTwoStep = () => {
    const enabled = simPracticeState.twoStepEnabled;
    const labels = {
      en: {
        desc: 'Two-Step Verification adds a second check after your password. Always keep a recovery email/phone updated.',
        btn: 'Practise Enabling Two-Step Protection (No Real Code)',
        done: 'Practised! In real apps, turn this on in Account Security settings and never share verification codes.',
      },
      hi: {
        desc: 'टू-स्टेप वेरिफिकेशन पासवर्ड के बाद दूसरी सुरक्षा जांच जोड़ता है। रिकवरी विकल्प हमेशा अपडेट रखें।',
        btn: 'टू-स्टेप सुरक्षा चालू करने का अभ्यास करें',
        done: 'अभ्यास पूरा! असली ऐप की सुरक्षा सेटिंग्स में इसे चालू करें और कभी कोड साझा न करें।',
      },
      gu: {
        desc: 'ટુ-સ્ટેપ વેરિફિકેશન પાસવર્ડ પછી બીજી સુરક્ષા તપાસ ઉમેરે છે. રિકવરી વિકલ્પ અપડેટ રાખો.',
        btn: 'ટુ-સ્ટેપ સુરક્ષા ચાલુ કરવાની પ્રેક્ટિસ કરો',
        done: 'પ્રેક્ટિસ પૂર્ણ! સાચી એપની સુરક્ષા સેટિંગ્સમાં આ ચાલુ કરો અને ક્યારેય કોડ શેર ન કરો.',
      },
    }[language] || {};

    return (
      <>
        <span className="ds-sc-phone-tag">{copy.simDisclaimer}</span>
        <div className="ds-sc-phone-card">
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontWeight: 800 }}>
            <ShieldCheck size={18} color="#0f766e" aria-hidden="true" />
            {simTitle}
          </span>
          <p style={{ margin: 0 }}>{labels.desc}</p>
        </div>
        <button
          type="button"
          data-sc-sim-action="enable-two-step"
          className="ds-sc-btn-primary"
          onClick={() => {
            dispatch({ type: 'UPDATE_SIM_PRACTICE', patch: { twoStepEnabled: true } });
            onCompleteGuide();
          }}
        >
          {labels.btn}
        </button>
        {enabled && (
          <div className="ds-sc-phone-card" style={{ borderColor: '#15803d', background: '#f0fdf4' }}>
            <CheckCircle2 size={18} color="#15803d" aria-hidden="true" />
            <p style={{ margin: 0 }}>{labels.done}</p>
          </div>
        )}
      </>
    );
  };

  const renderSoftwareUpdate = () => {
    const checked = simPracticeState.officialUpdateChecked;
    const labels = {
      en: {
        desc: 'Official updates come from your phone Settings or Play Store / App Store — NEVER from an SMS link or pop-up ad.',
        btn: 'Check Official Settings Update (Simulated)',
        done: 'Safe! Always check updates inside Settings → Software Update, never via message links.',
      },
      hi: {
        desc: 'आधिकारिक अपडेट फ़ोन Settings या Play Store / App Store से आते हैं — कभी SMS लिंक या पॉप-अप से नहीं।',
        btn: 'आधिकारिक Settings अपडेट जांचें (काल्पनिक)',
        done: 'सुरक्षित! अपडेट हमेशा Settings से ही जांचें, संदेश लिंक से नहीं।',
      },
      gu: {
        desc: 'સત્તાવાર અપડેટ ફોન Settings અથવા Play Store / App Store માંથી આવે છે — ક્યારેય SMS લિંક કે પોપ-અપથી નહીં.',
        btn: 'સત્તાવાર Settings અપડેટ તપાસો (કાલ્પનિક)',
        done: 'સુરક્ષિત! અપડેટ હંમેશા Settings માંથી જ તપાસો, મેસેજ લિંકથી નહીં.',
      },
    }[language] || {};

    return (
      <>
        <span className="ds-sc-phone-tag">{copy.simDisclaimer}</span>
        <div className="ds-sc-phone-card">
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontWeight: 800 }}>
            <RefreshCw size={18} color="#0f766e" aria-hidden="true" />
            {simTitle}
          </span>
          <p style={{ margin: 0 }}>{labels.desc}</p>
        </div>
        <button
          type="button"
          data-sc-sim-action="check-official-update"
          className="ds-sc-btn-primary"
          onClick={() => {
            dispatch({ type: 'UPDATE_SIM_PRACTICE', patch: { officialUpdateChecked: true } });
            onCompleteGuide();
          }}
        >
          {labels.btn}
        </button>
        {checked && (
          <div className="ds-sc-phone-card" style={{ borderColor: '#15803d', background: '#f0fdf4' }}>
            <CheckCircle2 size={18} color="#15803d" aria-hidden="true" />
            <p style={{ margin: 0 }}>{labels.done}</p>
          </div>
        )}
      </>
    );
  };

  const renderPasswordConcepts = () => {
    const chosen = simPracticeState.passwordChoiceId;
    const labels = {
      en: {
        desc: 'Which habit is safer? (Never type a real password here.)',
        good: 'Use a unique, long 3–4 word passphrase for each important account',
        done: 'Correct! Unique passphrases protect your accounts even if one site leaks.',
      },
      hi: {
        desc: 'कौन-सी आदत अधिक सुरक्षित है? (यहाँ कभी असली पासवर्ड न लिखें।)',
        good: 'हर महत्वपूर्ण खाते के लिए अलग और लंबा 3–4 शब्दों का पासफ़्रेज़ उपयोग करें',
        done: 'सही! अलग पासफ़्रेज़ रखने से एक जगह लीक होने पर भी बाकी खाते सुरक्षित रहते हैं।',
      },
      gu: {
        desc: 'કઈ આદત વધુ સુરક્ષિત છે? (અહીં ક્યારેય સાચો પાસવર્ડ ન લખો.)',
        good: 'દરેક મહત્વના ખાતા માટે અલગ અને લાંબો 3–4 શબ્દોનો પાસફ્રેઝ વાપરો',
        done: 'સાચું! અલગ પાસફ્રેઝ રાખવાથી એક જગ્યાએ લીક થાય તો પણ બીજા ખાતા સુરક્ષિત રહે છે.',
      },
    }[language] || {};

    return (
      <>
        <span className="ds-sc-phone-tag">{copy.simDisclaimer}</span>
        <div className="ds-sc-phone-card">
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontWeight: 800 }}>
            <Key size={18} color="#0f766e" aria-hidden="true" />
            {simTitle}
          </span>
          <p style={{ margin: 0 }}>{labels.desc}</p>
        </div>
        <button
          type="button"
          data-sc-sim-action="choose-passphrase-habit"
          className="ds-sc-btn-primary"
          onClick={() => {
            dispatch({ type: 'UPDATE_SIM_PRACTICE', patch: { passwordChoiceId: 'unique-passphrase' } });
            onCompleteGuide();
          }}
        >
          {labels.good}
        </button>
        {chosen === 'unique-passphrase' && (
          <div className="ds-sc-phone-card" style={{ borderColor: '#15803d', background: '#f0fdf4' }}>
            <CheckCircle2 size={18} color="#15803d" aria-hidden="true" />
            <p style={{ margin: 0 }}>{labels.done}</p>
          </div>
        )}
      </>
    );
  };

  let content = null;
  if (guideId === 'app-permissions') content = renderAppPermissions();
  else if (guideId === 'two-step') content = renderTwoStep();
  else if (guideId === 'software-update') content = renderSoftwareUpdate();
  else if (guideId === 'password-concepts') content = renderPasswordConcepts();
  else content = renderScreenLock();

  return {
    screenId: `safety-guide-${guideId}`,
    simulationLabel: copy.simTitles[guideId] || simTitle,
    statusBadge: 'Practice',
    title: simTitle,
    backLabel: copy.backPhoneBtn,
    homeLabel: copy.homePhoneBtn,
    content,
  };
}
