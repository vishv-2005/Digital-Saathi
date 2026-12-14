import React, { useEffect, useRef } from 'react';
import { useLocation, useSearchParams } from 'react-router-dom';
import { useLanguage } from '../hooks/useLanguage';
import { getEmergencyHelpCopy } from '../data/emergencyHelp';
import { kidsLessons } from '../data/lessons';
import KidsActivityBook from '../features/kids/KidsActivityBook';
import { activityBookCopy } from '../features/kids/activityBookCopy';
import KidsHomeDashboard from '../features/kids/KidsHomeDashboard';
import KidsProgress from '../features/kids/KidsProgress';
import KidsLessons from '../features/kids/KidsLessons';
import KidsArticles from '../features/kids/KidsArticles';
import KidsPracticeCentre from '../features/kids/KidsPracticeCentre';
import KidsQuiz from '../features/kids/KidsQuiz';
import KidsAIAssistant from '../features/kids/KidsAIAssistant';
import KidsGovServices from '../features/kids/KidsGovServices';
import KidsHelp from '../features/kids/KidsHelp';
import { GuideBar } from '../components/ModuleGuide';
import LessonVideoLibrary from '../features/lesson-videos/LessonVideoLibrary';
import { kidsVideoLessons, kidsVideoTitles } from '../features/lesson-videos/lessonVideos';
import '../features/kids/activityBook.css';

const sections = ['kids-progress', 'kids-learn', 'kids-videos', 'kids-articles', 'kids-play', 'kids-quiz', 'kids-ai', 'kids-services', 'kids-help'];
const practiceTabs = ['games', 'smartphone', 'payment', 'scam', 'adventure'];

export default function Kids() {
  const { language, t } = useLanguage();
  const copy = activityBookCopy[language];
  const [params, setParams] = useSearchParams();
  const { hash } = useLocation();
  const requested = params.get('section') || hash.slice(1);
  const section = sections.includes(requested) ? requested : 'kids-home';
  const main = useRef(null);
  const video = section === 'kids-videos' ? params.get('video') : null;
  const previousScreen = useRef({ section, video });
  useEffect(() => {
    if (section !== previousScreen.current.section || video !== previousScreen.current.video) {
      const heading = main.current.querySelector('.lesson-video-library h1, #emergency-title');
      (heading || main.current).focus({ preventScroll: true });
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
    previousScreen.current = { section, video };
  }, [section, video]);

  const go = (sectionId, extra = {}) => setParams({ section: sectionId, ...extra });
  const openLesson = index => go('kids-learn', { lesson: kidsLessons[index]?.id || kidsLessons[0].id });
  const openArticle = id => go('kids-articles', id ? { article: id } : {});
  const openPractice = tab => go('kids-play', { tab });
  const lessonIndex = Math.max(0, kidsLessons.findIndex(l => String(l.id) === params.get('lesson')));
  const tab = practiceTabs.includes(params.get('tab')) ? params.get('tab') : 'games';
  const game = ['password', 'challenge', 'safe-unsafe'].includes(params.get('game')) ? params.get('game') : 'real-fake';

  return (
    <main id="main-content" ref={main} tabIndex={-1} className="kids-page activity-book module-guide module-guide-kids">
      <GuideBar home={t('nav.home')} name={copy.home} backTo={section === 'kids-home' ? undefined : '/kids'}
        helpTo={section === 'kids-help' ? undefined : '?section=kids-help'} help={getEmergencyHelpCopy(language).title} />
      {section === 'kids-home' && <KidsActivityBook />}
      {section === 'kids-progress' && <>
        <KidsProgress onJumpToLesson={openLesson} onNavigateSection={go} />
        <KidsHomeDashboard onJumpToLesson={openLesson} onOpenArticle={openArticle} onOpenPracticeTab={openPractice} onNavigateSection={go} />
      </>}
      {section === 'kids-learn' && <KidsLessons activeIndex={lessonIndex} onChangeIndex={openLesson} onOpenArticle={openArticle} />}
      {section === 'kids-videos' && <LessonVideoLibrary
        getLessons={kidsVideoLessons} selectedVideo={video} heading={kidsVideoTitles[language]}
        libraryTo="?section=kids-videos" />}
      {section === 'kids-articles' && <KidsArticles selectedArticleId={params.get('article')} onSelectArticleId={openArticle} onNavigateSection={go} />}
      {section === 'kids-play' && <KidsPracticeCentre activeTab={tab} onChangeTab={openPractice} game={game} onChangeGame={id => go('kids-play', { tab: 'games', game: id })} />}
      {section === 'kids-quiz' && <KidsQuiz onJumpToLesson={openLesson} />}
      {section === 'kids-ai' && <KidsAIAssistant onNavigateSection={go} onJumpToLesson={openLesson} onOpenPracticeTab={openPractice} />}
      {section === 'kids-services' && <KidsGovServices />}
      {section === 'kids-help' && <KidsHelp />}
    </main>
  );
}
