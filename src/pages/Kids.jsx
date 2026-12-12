import React, { useState } from 'react';
import KidsHero from '../features/kids/KidsHero';
import KidsHomeDashboard from '../features/kids/KidsHomeDashboard';
import KidsProgress from '../features/kids/KidsProgress';
import KidsLessons from '../features/kids/KidsLessons';
import KidsArticles from '../features/kids/KidsArticles';
import KidsPracticeCentre from '../features/kids/KidsPracticeCentre';
import KidsQuiz from '../features/kids/KidsQuiz';
import KidsAIAssistant from '../features/kids/KidsAIAssistant';
import KidsGovServices from '../features/kids/KidsGovServices';
import KidsHelp from '../features/kids/KidsHelp';

export default function Kids() {
  const [activeTab, setActiveTab] = useState('kids-home');
  const [activeLessonIndex, setActiveLessonIndex] = useState(0);
  const [selectedArticleId, setSelectedArticleId] = useState(null);
  const [activePracticeTab, setActivePracticeTab] = useState('games');

  const handleNavigateSection = (sectionId) => {
    setActiveTab(sectionId);
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleJumpToLesson = (lessonIndex) => {
    setActiveLessonIndex(lessonIndex);
    handleNavigateSection('kids-learn');
  };

  const handleOpenArticle = (articleId) => {
    setSelectedArticleId(articleId);
    handleNavigateSection('kids-articles');
  };

  const handleOpenPracticeTab = (tabId) => {
    setActivePracticeTab(tabId);
    handleNavigateSection('kids-play');
  };

  return (
    <main id="main-content" tabIndex={-1} className="kids-page">
      <KidsHero activeTab={activeTab} onNavigateSection={handleNavigateSection} />

      <KidsHomeDashboard
        onJumpToLesson={handleJumpToLesson}
        onOpenArticle={handleOpenArticle}
        onOpenPracticeTab={handleOpenPracticeTab}
        onNavigateSection={handleNavigateSection}
      />

      <KidsProgress
        onJumpToLesson={handleJumpToLesson}
        onNavigateSection={handleNavigateSection}
      />

      <KidsLessons
        activeIndex={activeLessonIndex}
        onChangeIndex={setActiveLessonIndex}
        onOpenArticle={handleOpenArticle}
      />

      <KidsArticles
        selectedArticleId={selectedArticleId}
        onSelectArticleId={setSelectedArticleId}
        onNavigateSection={handleNavigateSection}
      />

      <KidsPracticeCentre
        activeTab={activePracticeTab}
        onChangeTab={setActivePracticeTab}
      />

      <KidsQuiz onJumpToLesson={handleJumpToLesson} />

      <KidsAIAssistant
        onNavigateSection={handleNavigateSection}
        onJumpToLesson={handleJumpToLesson}
        onOpenPracticeTab={handleOpenPracticeTab}
      />

      <KidsGovServices />

      <KidsHelp />
    </main>
  );
}
