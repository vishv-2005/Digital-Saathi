import React, { Suspense, lazy, useEffect, useRef } from 'react';
import { Link, useLocation, useSearchParams } from 'react-router-dom';
import { ArrowLeft, LifeBuoy } from 'lucide-react';
import { useLanguage } from '../hooks/useLanguage';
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
import '../features/kids/activityBook.css';

const KidsVideoLearning = lazy(() => import('../features/kids/video-learning/KidsVideoLearning'));

const sections = ['kids-progress', 'kids-learn', 'kids-articles', 'kids-play', 'kids-quiz', 'kids-ai', 'kids-services', 'kids-help', 'kids-videos'];
const practiceTabs = ['games', 'smartphone', 'payment', 'scam', 'adventure'];

export default function Kids() {
  const { language } = useLanguage();
  const copy = activityBookCopy[language];
  const [params, setParams] = useSearchParams();
  const { hash } = useLocation();
  const requested = params.get('section') || hash.slice(1);
  const normalizedRequested = requested === 'videos' ? 'kids-videos' : requested;
  const section = sections.includes(normalizedRequested) ? normalizedRequested : 'kids-home';
  const main = useRef(null);
  const prevSection = useRef(section);
  useEffect(() => {
    if (section !== prevSection.current) {
      main.current.focus({ preventScroll: true });
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
    prevSection.current = section;
  }, [section]);

  const go = (sectionId, extra = {}) => setParams({ section: sectionId, ...extra });
  const openLesson = index => go('kids-learn', { lesson: kidsLessons[index]?.id || kidsLessons[0].id });
  const openArticle = id => go('kids-articles', id ? { article: id } : {});
  const openPractice = tab => go('kids-play', { tab });
  const lessonIndex = Math.max(0, kidsLessons.findIndex(l => String(l.id) === params.get('lesson')));
  const tab = practiceTabs.includes(params.get('tab')) ? params.get('tab') : 'games';
  const game = ['password', 'challenge', 'safe-unsafe'].includes(params.get('game')) ? params.get('game') : 'real-fake';

  return (
    <main id="main-content" ref={main} tabIndex={-1} className="kids-page activity-book">
      <div className="book-bar"><div className="container">
        {section === 'kids-home' ? <strong>{copy.home}</strong> :
          <Link to="/kids"><ArrowLeft size={19} aria-hidden="true" />{copy.home}</Link>}
      </div></div>
      {section !== 'kids-help' && <Link className="book-help" to="?section=kids-help"><LifeBuoy size={20} aria-hidden="true" />{copy.help}</Link>}
      {section === 'kids-home' && <KidsActivityBook />}
      {section === 'kids-progress' && <>
        <KidsProgress onJumpToLesson={openLesson} onNavigateSection={go} />
        <KidsHomeDashboard onJumpToLesson={openLesson} onOpenArticle={openArticle} onOpenPracticeTab={openPractice} onNavigateSection={go} />
      </>}
      {section === 'kids-learn' && <KidsLessons activeIndex={lessonIndex} onChangeIndex={openLesson} onOpenArticle={openArticle} />}
      {section === 'kids-articles' && <KidsArticles selectedArticleId={params.get('article')} onSelectArticleId={openArticle} onNavigateSection={go} />}
      {section === 'kids-play' && <KidsPracticeCentre activeTab={tab} onChangeTab={openPractice} game={game} onChangeGame={id => go('kids-play', { tab: 'games', game: id })} />}
      {section === 'kids-quiz' && <KidsQuiz onJumpToLesson={openLesson} />}
      {section === 'kids-ai' && <KidsAIAssistant onNavigateSection={go} onJumpToLesson={openLesson} onOpenPracticeTab={openPractice} />}
      {section === 'kids-services' && <KidsGovServices />}
      {section === 'kids-help' && <KidsHelp />}
      {section === 'kids-videos' && (
        <Suspense fallback={<div className="container" style={{ paddingBlock: 48 }}>Loading...</div>}>
          <KidsVideoLearning onNavigateSection={go} />
        </Suspense>
      )}
    </main>
  );
}
