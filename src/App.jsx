import React, { lazy, Suspense, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { LanguageProvider, useLanguage } from './hooks/useLanguage';
import { ProgressProvider } from './hooks/useProgress';
import { AccessibilityProvider } from './hooks/useAccessibility';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import BackToTop from './components/BackToTop';
import ChatbotWidget from './components/ChatbotWidget';
import Home from './pages/Home';
import { getAdultCopy } from './features/adults/adultPaths';
import { getSmsText } from './features/cyber-safety/sms-checker/data/smsTranslations';

function PageUnavailable() {
  const { language } = useLanguage();
  const [message, retry] = {
    en: ['This page could not load. Check your connection and try again.', 'Reload page'],
    hi: ['पेज लोड नहीं हुआ। अपना इंटरनेट कनेक्शन जाँचें और फिर कोशिश करें।', 'पेज फिर से खोलें'],
    gu: ['પાનું લોડ થયું નથી. ઇન્ટરનેટ કનેક્શન તપાસો અને ફરી પ્રયાસ કરો.', 'પાનું ફરી ખોલો'],
  }[language];
  return (
    <main id="main-content" tabIndex={-1} className="container">
      <div role="alert"><h1>{message}</h1></div>
      <button className="home-start" type="button" onClick={() => window.location.reload()}>{retry}</button>
    </main>
  );
}

function loadPage(load) {
  // After a release an open tab can still request a retired asset hash.
  return lazy(() => load().catch(error => {
    console.error('Page import failed', error);
    return { default: PageUnavailable };
  }));
}

const Kids = loadPage(() => import('./pages/Kids'));
const Adults = loadPage(() => import('./pages/Adults'));
const Elderly = loadPage(() => import('./pages/Elderly'));
const Admin = loadPage(() => import('./pages/Admin'));
const SmsSuraksha = loadPage(() => import('./pages/SmsSuraksha'));

const loading = { en: 'Loading…', hi: 'लोड हो रहा है…', gu: 'લોડ થઈ રહ્યું છે…' };

function PageLoading() {
  const { language } = useLanguage();
  return <main id="main-content" tabIndex={-1} className="container"><p role="status">{loading[language]}</p></main>;
}

function PageMetadata() {
  const { language, t } = useLanguage();
  const { pathname } = useLocation();
  useEffect(() => {
    const titles = {
      '/': t('brand.subtitle'),
      '/kids': t('nav.kids'),
      '/adults': getAdultCopy(language).name,
      '/elderly': t('nav.elderly'),
      '/cyber-safety/message-checker': getSmsText(language, 'sms.title'),
      '/admin/knowledge': 'Knowledge administration',
    };
    const path = pathname.toLowerCase().replace(/\/+$/, '') || '/';
    document.title = [titles[path], t('brand.name')].filter(Boolean).join(' — ');
    if (path === '/admin/knowledge' || !Object.hasOwn(titles, path)) return;
    const canonical = document.createElement('link');
    canonical.rel = 'canonical';
    canonical.href = 'https://digitalshaathi.com' + path;
    document.head.append(canonical);
    return () => canonical.remove();
  }, [language, pathname, t]);
  return null;
}

function ScrollToTopOnRoute() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function AdultsRedirect() {
  const { search, hash } = useLocation();
  return <Navigate replace to={{ pathname: '/adults', search, hash }} />;
}

export default function App() {
  return (
    <LanguageProvider>
      <BrowserRouter basename={import.meta.env.BASE_URL}>
        <ProgressProvider>
          <AccessibilityProvider>
            <ScrollToTopOnRoute />
            <PageMetadata />
            <Routes>
              <Route path="/admin/knowledge" element={<Suspense fallback={<PageLoading />}><Admin /></Suspense>} />
              <Route
                path="*"
                element={
                  <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
                    <Navbar />
                    <div style={{ flex: 1 }}>
                      <Suspense fallback={<PageLoading />}>
                        <Routes>
                          <Route path="/" element={<Home />} />
                          <Route path="/kids" element={<Kids />} />
                          <Route path="/adults" element={<Adults />} />
                          <Route path="/women" element={<AdultsRedirect />} />
                          <Route path="/elderly" element={<Elderly />} />
                          <Route path="/cyber-safety/sms-checker" element={<Navigate replace to="/cyber-safety/message-checker" />} />
                          <Route path="/cyber-safety/message-checker" element={<SmsSuraksha />} />
                          <Route path="*" element={<Navigate to="/" replace />} />
                        </Routes>
                      </Suspense>
                    </div>
                    <Footer />
                    <BackToTop />
                    <ChatbotWidget />
                  </div>
                }
              />
            </Routes>
          </AccessibilityProvider>
        </ProgressProvider>
      </BrowserRouter>
    </LanguageProvider>
  );
}
