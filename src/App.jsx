import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { LanguageProvider } from './hooks/useLanguage';
import { ProgressProvider } from './hooks/useProgress';
import { getStoredItem, setStoredItem } from './utils/storage';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import BackToTop from './components/BackToTop';
import Home from './pages/Home';
import Kids from './pages/Kids';
import Women from './pages/Women';
import Elderly from './pages/Elderly';

function ScrollToTopOnRoute() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function App() {
  const [largeText, setLargeText] = useState(() => getStoredItem('large_text', false));

  useEffect(() => {
    setStoredItem('large_text', largeText);
    document.documentElement.classList.toggle('large-text', Boolean(largeText));
  }, [largeText]);

  return (
    <LanguageProvider>
      <ProgressProvider>
        <BrowserRouter>
          <ScrollToTopOnRoute />
          <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
            <Navbar
              largeText={largeText}
              onToggleLargeText={() => setLargeText((prev) => !prev)}
            />
            <div style={{ flex: 1 }}>
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/kids" element={<Kids />} />
                <Route path="/women" element={<Women />} />
                <Route path="/elderly" element={<Elderly />} />
                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            </div>
            <Footer />
            <BackToTop />
          </div>
        </BrowserRouter>
      </ProgressProvider>
    </LanguageProvider>
  );
}
