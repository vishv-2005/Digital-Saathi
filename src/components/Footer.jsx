import React from 'react';
import AccessibilityToolbar from './AccessibilityToolbar';
import { Link } from 'react-router-dom';
import { ShieldCheck } from 'lucide-react';
import { useLanguage } from '../hooks/useLanguage';

const serviceInfo = {
  en: ['Reading options', 'Choose a language in the header. Change text size at the top of the older-adult guide. In lessons with Read Aloud, use the same button to stop.', 'Learning progress on this device', 'Your older-adult lesson progress is saved in this browser when storage is available. Anyone using the same browser profile can see that progress.'],
  hi: ['पढ़ने के विकल्प', 'ऊपर अपनी भाषा चुनें। वरिष्ठ नागरिकों की गाइड में ऊपर अक्षरों का आकार बदलें। पाठ सुनते समय उसी बटन से आवाज़ रोकें।', 'इस डिवाइस पर सीखने की प्रगति', 'स्टोरेज उपलब्ध होने पर वरिष्ठ नागरिकों के पाठों की प्रगति इसी ब्राउज़र में सहेजी जाती है। उसी ब्राउज़र प्रोफ़ाइल का उपयोग करने वाला व्यक्ति यह प्रगति देख सकता है।'],
  gu: ['વાંચવાના વિકલ્પો', 'ઉપર તમારી ભાષા પસંદ કરો. વડીલોની માર્ગદર્શિકામાં ઉપર અક્ષરોનું કદ બદલો. પાઠ સાંભળતી વખતે એ જ બટનથી અવાજ બંધ કરો.', 'આ ઉપકરણ પર તમારી પ્રગતિ', 'સ્ટોરેજ ઉપલબ્ધ હોય ત્યારે વડીલોના પાઠમાં થયેલી પ્રગતિ આ બ્રાઉઝરમાં સચવાય છે. એ જ બ્રાઉઝર પ્રોફાઇલ વાપરનાર વ્યક્તિ આ પ્રગતિ જોઈ શકે છે.'],
};

export default function Footer() {
  const { language, t } = useLanguage();

  const [reading, readingInfo, privacy, privacyInfo] = serviceInfo[language] || serviceInfo.en;

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <div className="footer-brand">
              <img
                src="/images/logo/saathi-book.png"
                alt=""
                width="40"
                height="40"
                style={{ borderRadius: '10px' }}
              />
              <div>
                <h3>{t('brand.name')}</h3>
                <span className="footer-brand-sub">{t('brand.subtitle')}</span>
              </div>
            </div>
            <p className="footer-desc">{t('home.aboutDesc')}</p>
          </div>

          <div>
            <h4 className="footer-heading">{t('footer.quickLinks')}</h4>
            <ul className="footer-links">
              <li><Link to="/">{t('nav.home')}</Link></li>
              <li><Link to="/kids">{t('nav.kids')}</Link></li>
              <li><Link to="/women">{t('nav.women')}</Link></li>
              <li><Link to="/elderly">{t('nav.elderly')}</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="footer-heading">{t('footer.projectInfo')}</h4>
            <div className="footer-exhibition-card">
              <p><strong>{t('brand.exhibition')}</strong></p>
              <p>{t('brand.university')}</p>
              <p className="footer-safety-note">
                <ShieldCheck size={16} aria-hidden="true" />
                <span>{t('brand.safetyNote')}</span>
              </p>
            </div>
            <details className="footer-info"><summary>{reading}</summary><p>{readingInfo}</p><AccessibilityToolbar /></details>
            <details className="footer-info"><summary>{privacy}</summary><p>{privacyInfo}</p></details>
          </div>
        </div>

        <div className="footer-bottom">
          <span>{t('brand.copyright')}</span>
        </div>
      </div>
    </footer>
  );
}
