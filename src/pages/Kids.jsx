import React, { useState } from 'react';
import KidsHero from '../features/kids/KidsHero';
import KidsProgress from '../features/kids/KidsProgress';
import KidsLessons from '../features/kids/KidsLessons';
import KidsGames from '../features/kids/KidsGames';
import ScamSimulator from '../features/kids/ScamSimulator';
import KidsQuiz from '../features/kids/KidsQuiz';
import KidsHelp from '../features/kids/KidsHelp';

export default function Kids() {
  const [activeTab, setActiveTab] = useState('kids-home');

  const handleNavigateSection = (sectionId) => {
    setActiveTab(sectionId);
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <main id="main-content" tabIndex={-1} className="kids-page">
      <KidsHero activeTab={activeTab} onNavigateSection={handleNavigateSection} />
      <KidsProgress />
      <KidsLessons />
      <KidsGames />
      <ScamSimulator />
      <KidsQuiz />
      <KidsHelp />
    </main>
  );
}
