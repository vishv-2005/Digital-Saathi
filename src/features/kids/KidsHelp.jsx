import React from 'react';
import { LifeBuoy, PhoneCall, ShieldAlert, Users } from 'lucide-react';
import { useLanguage } from '../../hooks/useLanguage';
import SpeechButton from '../../components/SpeechButton';

const HELP_SCENARIOS = {
  en: [
    {
      title: 'Received a suspicious message?',
      action: 'Do not reply, do not click links, take a screenshot if needed, and show a parent or teacher.',
    },
    {
      title: 'Clicked an unknown link?',
      action: 'Close the tab immediately, do not type any password or OTP, and tell a parent to check the device.',
    },
    {
      title: 'Facing cyberbullying?',
      action: 'Save evidence, block and report the account, and talk to a trusted adult right away.',
    },
    {
      title: 'Someone asks for personal info or threats?',
      action: 'Stop chatting immediately. Never share photos, address, or school details, and inform your parents.',
    },
  ],
  hi: [
    {
      title: 'संदिग्ध संदेश मिला?',
      action: 'जवाब न दें, लिंक पर क्लिक न करें, जरूरत हो तो स्क्रीनशॉट लें और माता-पिता या शिक्षक को दिखाएं।',
    },
    {
      title: 'अनजान लिंक पर क्लिक हो गया?',
      action: 'तुरंत टैब बंद करें, कोई पासवर्ड या OTP न डालें और माता-पिता को डिवाइस जांचने को कहें।',
    },
    {
      title: 'साइबरबुलिंग का सामना कर रहे हैं?',
      action: 'सबूत सहेजें, खाते को ब्लॉक व रिपोर्ट करें और तुरंत किसी भरोसेमंद बड़े से बात करें।',
    },
    {
      title: 'कोई निजी जानकारी मांगे या धमकी दे?',
      action: 'तुरंत चैट बंद करें। कभी फोटो, पता या स्कूल विवरण साझा न करें और माता-पिता को बताएं।',
    },
  ],
  gu: [
    {
      title: 'શંકાસ્પદ સંદેશ મળ્યો?',
      action: 'જવાબ ન આપો, લિંક પર ક્લિક ન કરો, જરૂર હોય તો સ્ક્રીનશોટ લો અને માતા-પિતા કે શિક્ષકને બતાવો.',
    },
    {
      title: 'અજાણી લિંક પર ક્લિક થઈ ગયું?',
      action: 'તરત ટેબ બંધ કરો, કોઈ પાસવર્ડ કે OTP ન નાખો અને માતા-પિતાને ડિવાઇસ તપાસવા કહો.',
    },
    {
      title: 'સાયબરબુલિંગનો સામનો કરી રહ્યા છો?',
      action: 'પુરાવા સાચવો, એકાઉન્ટ બ્લોક અને રિપોર્ટ કરો તથા તરત વિશ્વાસુ વડીલ સાથે વાત કરો.',
    },
    {
      title: 'કોઈ અંગત માહિતી માંગે કે ધમકી આપે?',
      action: 'તરત ચેટ બંધ કરો. ક્યારેય ફોટો, સરનામું કે શાળાની વિગતો શેર ન કરો અને માતા-પિતાને જણાવો.',
    },
  ],
};

export default function KidsHelp() {
  const { language, t } = useLanguage();
  const steps = t('kids.helpSection.steps');
  const scenarios = HELP_SCENARIOS[language] || HELP_SCENARIOS.en;

  const fullSpeech = `${t('kids.helpSection.title')}. ${t('kids.helpSection.message')} ${
    Array.isArray(steps) ? steps.map((s, i) => `${i + 1}. ${s}`).join(' ') : ''
  }`;

  return (
    <section id="kids-help" className="kids-section">
      <div className="container">
        <div className="help-banner">
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'space-between',
              alignItems: 'flex-start',
              gap: 16,
            }}
          >
            <div style={{ maxWidth: 680 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
                <LifeBuoy size={30} color="#fde047" aria-hidden="true" />
                <h2 className="kids-section-title" style={{ color: '#ffffff', margin: 0 }}>
                  {t('kids.helpSection.title')}
                </h2>
              </div>
              <p style={{ margin: 0, fontSize: '1.08rem', color: '#e0f2fe' }}>
                {t('kids.helpSection.message')}
              </p>
            </div>

            <SpeechButton text={fullSpeech} />
          </div>

          <div className="help-steps-grid">
            {Array.isArray(steps) &&
              steps.map((step, idx) => (
                <div key={idx} className="help-step-card">
                  <span className="help-step-num">{idx + 1}</span>
                  <p style={{ margin: 0, fontWeight: 700, fontSize: '0.96rem' }}>{step}</p>
                </div>
              ))}
          </div>
        </div>

        <div className="help-extra-grid">
          <div className="lesson-detail-card" style={{ padding: 20 }}>
            <h3 style={{ margin: '0 0 12px', display: 'flex', alignItems: 'center', gap: 8, fontSize: '1.15rem' }}>
              <ShieldAlert size={20} color="#d97706" aria-hidden="true" />
              {t('kids.helpExtra.scenariosTitle')}
            </h3>
            <div style={{ display: 'grid', gap: 10 }}>
              {scenarios.map((item, idx) => (
                <div key={idx} style={{ padding: 12, borderRadius: 12, background: '#f8fafc', border: '1px solid var(--ds-border)' }}>
                  <strong style={{ display: 'block', color: 'var(--ds-navy)', marginBottom: 3 }}>{item.title}</strong>
                  <span style={{ fontSize: '0.9rem', color: 'var(--ds-text-muted)' }}>{item.action}</span>
                </div>
              ))}
            </div>
          </div>

          <div style={{ display: 'grid', gap: 16, alignContent: 'start' }}>
            <div className="lesson-detail-card" style={{ padding: 20, background: '#f0fdf4', borderColor: '#bbf7d0' }}>
              <h3 style={{ margin: '0 0 8px', display: 'flex', alignItems: 'center', gap: 8, fontSize: '1.15rem', color: '#14532d' }}>
                <Users size={20} color="#16a34a" aria-hidden="true" />
                {t('kids.helpExtra.trustedAdultTitle')}
              </h3>
              <p style={{ margin: 0, fontSize: '0.94rem', color: '#166534' }}>
                {t('kids.helpExtra.trustedAdultDesc')}
              </p>
            </div>

            <div className="lesson-detail-card" style={{ padding: 20 }}>
              <h3 style={{ margin: '0 0 8px', display: 'flex', alignItems: 'center', gap: 8, fontSize: '1.15rem' }}>
                <PhoneCall size={20} color="#0284c7" aria-hidden="true" />
                {t('kids.helpExtra.helplinesTitle')}
              </h3>
              <p style={{ margin: '0 0 10px', fontSize: '0.88rem', color: 'var(--ds-text-muted)' }}>
                {t('kids.helpExtra.helplinesNote')}
              </p>
              <ul className="lesson-list" style={{ margin: 0 }}>
                <li>
                  <strong>Cybercrime Helpline:</strong> 1930 •{' '}
                  <a href="https://cybercrime.gov.in/" target="_blank" rel="noopener noreferrer" style={{ color: '#0284c7', textDecoration: 'underline' }}>
                    cybercrime.gov.in
                  </a>
                </li>
                <li>
                  <strong>CHILDLINE India:</strong> 1098 (24×7 Child Assistance)
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
