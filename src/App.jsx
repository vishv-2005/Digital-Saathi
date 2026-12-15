import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { LanguageProvider } from './hooks/useLanguage';
import { ProgressProvider } from './hooks/useProgress';
import { AccessibilityProvider } from './hooks/useAccessibility';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import BackToTop from './components/BackToTop';
import ChatbotWidget from './components/ChatbotWidget';
import Home from './pages/Home';
import Kids from './pages/Kids';
import Adults from './pages/Adults';
import Elderly from './pages/Elderly';
import Admin from './pages/Admin';
import SmsSuraksha from './pages/SmsSuraksha';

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
            <Routes>
              <Route path="/admin/knowledge" element={<Admin />} />
              <Route
                path="*"
                element={
                  <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
                    <Navbar />
                    <div style={{ flex: 1 }}>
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
