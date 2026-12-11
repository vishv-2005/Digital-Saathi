import React from 'react';
import {
  PlayCircle,
  Lightbulb,
  BookOpen,
  Gamepad2,
  Smartphone,
  Wallet,
  Compass,
  FileText,
  ArrowRight,
  CheckCircle2,
} from 'lucide-react';
import { kidsLessons } from '../../data/lessons';
import { kidsArticles } from '../../data/articles';
import { useLanguage } from '../../hooks/useLanguage';
import { useProgress } from '../../hooks/useProgress';
import SpeechButton from '../../components/SpeechButton';
import TopicIllustration from '../../components/TopicIllustration';

export default function KidsHomeDashboard({
  onJumpToLesson,
  onOpenArticle,
  onOpenPracticeTab,
  onNavigateSection,
}) {
  const { language, t } = useLanguage();
  const { progress } = useProgress();

  const incompleteLessons = kidsLessons.filter(
    (l) => !progress.completedLessons.includes(l.id)
  );
  const nextLesson = incompleteLessons[0] || kidsLessons[0];
  const nextLessonIdx = kidsLessons.findIndex((l) => l.id === nextLesson.id);
  const nextLessonContent = nextLesson[language] || nextLesson.en;

  // Calculate overall progress
  const totalLessons = kidsLessons.length;
  const completedLessonsCount = progress.completedLessons.length;
  const overallProgress = Math.round((completedLessonsCount / totalLessons) * 100);

  const dailyTips = t('kids.dashboard.dailyTips');
  const tipIndex = new Date().getDate() % (Array.isArray(dailyTips) ? dailyTips.length : 1);
  const todaysTip = Array.isArray(dailyTips) ? dailyTips[tipIndex] : '';

  const featuredArticle =
    kidsArticles.find((a) => !progress.completedArticles.includes(a.id)) || kidsArticles[0];
  const featuredContent = featuredArticle[language] || featuredArticle.en;

  const pathSteps = t('kids.dashboard.pathSteps');

  const quickPractices = [
    {
      id: 'smartphone',
      label: t('kids.practiceCentre.tabs.smartphone'),
      icon: Smartphone,
      color: '#0284c7',
    },
    {
      id: 'payment',
      label: t('kids.practiceCentre.tabs.payment'),
      icon: Wallet,
      color: '#0f766e',
    },
    {
      id: 'scam',
      label: t('kids.practiceCentre.tabs.scam'),
      icon: Gamepad2,
      color: '#d97706',
    },
    {
      id: 'adventure',
      label: t('kids.practiceCentre.tabs.adventure'),
      icon: Compass,
      color: '#7e22ce',
    },
  ];

  const categoryProgress = [
    {
      label: t('kids.progress.lessonsCompleted'),
      done: progress.completedLessons.length,
      total: kidsLessons.length,
    },
    {
      label: t('kids.dashboard.articlesCompleted'),
      done: (progress.completedArticles || []).length,
      total: kidsArticles.length,
    },
    {
      label: t('kids.dashboard.missionsCompleted'),
      done: (progress.completedMissions || []).length,
      total: 6,
    },
    {
      label: t('kids.progress.quizzesPassed'),
      done: Object.keys(progress.quizScores || {}).length,
      total: 8,
    },
  ];

  return (
    <section className="kids-section" style={{ paddingTop: 20, paddingBottom: 32 }}>
      <div className="container">
        {/* Overall Progress Summary */}
        <div className="lesson-detail-card" style={{ padding: 20, marginBottom: 20, background: 'linear-gradient(135deg, #f0f9ff 0%, #e0f2fe 100%)', border: '2px solid #0284c7' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 16 }}>
            <div style={{ flex: 1, minWidth: 200 }}>
              <h3 style={{ margin: '0 0 8px', fontSize: '1.3rem', color: 'var(--ds-navy)' }}>
                {language === 'hi' ? 'आपकी सीखने की यात्रा' : language === 'gu' ? 'તમારી શિક્ષણ યાત્રા' : 'Your Learning Journey'}
              </h3>
              <p style={{ margin: '0 0 12px', fontSize: '0.95rem', color: 'var(--ds-text-muted)' }}>
                {language === 'hi'
                  ? `आपने ${completedLessonsCount} में से ${totalLessons} पाठ पूरे कर लिए हैं!`
                  : language === 'gu'
                  ? `તમે ${totalLessons} માંથી ${completedLessonsCount} પાઠ પૂર્ણ કર્યા છે!`
                  : `You've completed ${completedLessonsCount} out of ${totalLessons} lessons!`}
              </p>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <div style={{ flex: 1, height: 12, borderRadius: 99, background: '#ffffff', border: '1px solid #bae6fd', overflow: 'hidden' }}>
                  <div
                    style={{
                      width: `${overallProgress}%`,
                      height: '100%',
                      background: 'linear-gradient(90deg, #0284c7, #0369a1)',
                      transition: 'width 0.5s ease'
                    }}
                  />
                </div>
                <span style={{ fontWeight: 800, fontSize: '1.1rem', color: '#0284c7', minWidth: 50, textAlign: 'right' }}>
                  {overallProgress}%
                </span>
              </div>
            </div>
            <div style={{ textAlign: 'center' }}>
              <CheckCircle2 size={48} color={completedLessonsCount === totalLessons ? '#16a34a' : '#0284c7'} style={{ marginBottom: 8 }} aria-hidden="true" />
              <div style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--ds-text-muted)' }}>
                {completedLessonsCount === totalLessons
                  ? (language === 'hi' ? '🎉 सभी पूर्ण!' : language === 'gu' ? '🎉 બધું પૂર્ણ!' : '🎉 All Complete!')
                  : (language === 'hi' ? 'आगे बढ़ते रहो!' : language === 'gu' ? 'આગળ વધો!' : 'Keep Going!')}
              </div>
            </div>
          </div>
        </div>

        <div className="dashboard-top-grid">
          <div className="lesson-detail-card" style={{ padding: 20 }}>
            <span className="section-badge">
              <PlayCircle size={15} aria-hidden="true" />
              {incompleteLessons.length > 0
                ? t('kids.dashboard.resumeLesson')
                : t('kids.dashboard.allLessonsDone')}
            </span>
            <h3 style={{ margin: '8px 0 8px', fontSize: '1.25rem', color: 'var(--ds-navy)' }}>
              {t('kids.lessonsSection.lessonLabel')} {nextLesson.number}: {nextLessonContent.title}
            </h3>
            <p style={{ margin: '0 0 16px', fontSize: '0.94rem', color: 'var(--ds-text-muted)', lineHeight: 1.5 }}>
              {nextLessonContent.intro}
            </p>
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => onJumpToLesson(nextLessonIdx)}
              style={{ width: '100%', justifyContent: 'center', fontSize: '0.95rem', padding: '10px 16px' }}
            >
              <span>{t('kids.dashboard.continueLearning')}</span>
              <ArrowRight size={16} aria-hidden="true" />
            </button>
          </div>

          <div className="lesson-detail-card" style={{ padding: 20, background: '#fffbeb', borderColor: '#fde68a' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10, marginBottom: 8 }}>
              <span className="section-badge" style={{ background: '#fef3c7', color: '#92400e', marginBottom: 0 }}>
                <Lightbulb size={15} aria-hidden="true" />
                {t('kids.dashboard.dailyTipTitle')}
              </span>
              <SpeechButton text={todaysTip} />
            </div>
            <p style={{ margin: '6px 0 0', fontSize: '1rem', fontWeight: 600, color: '#78350f' }}>
              {todaysTip}
            </p>
          </div>
        </div>

        <div className="lesson-detail-card" style={{ padding: 20, marginTop: 18 }}>
          <h3 style={{ margin: '0 0 12px', fontSize: '1.12rem', color: 'var(--ds-navy)' }}>
            {t('kids.dashboard.learningPathTitle')}
          </h3>
          <div className="learning-path-grid">
            {Array.isArray(pathSteps) &&
              pathSteps.map((step, idx) => {
                const targetSections = ['kids-learn', 'kids-play', 'kids-quiz', 'kids-articles'];
                return (
                  <button
                    key={step.key}
                    type="button"
                    className="learning-path-step"
                    onClick={() => onNavigateSection(targetSections[idx] || 'kids-learn')}
                  >
                    <strong style={{ color: 'var(--kids-sky)' }}>{step.title}</strong>
                    <span style={{ fontSize: '0.86rem', color: 'var(--ds-text-muted)' }}>{step.desc}</span>
                  </button>
                );
              })}
          </div>
        </div>

        <div className="dashboard-three-grid" style={{ marginTop: 18 }}>
          <div className="lesson-detail-card" style={{ padding: 18 }}>
            <h3 style={{ margin: '0 0 12px', fontSize: '1.08rem', display: 'flex', alignItems: 'center', gap: 8 }}>
              <BookOpen size={18} color="#0284c7" aria-hidden="true" />
              {t('kids.dashboard.recommendedTitle')}
            </h3>
            <div style={{ display: 'grid', gap: 8 }}>
              {(incompleteLessons.length > 0 ? incompleteLessons : kidsLessons)
                .slice(0, 3)
                .map((lesson) => {
                  const idx = kidsLessons.findIndex((l) => l.id === lesson.id);
                  const lContent = lesson[language] || lesson.en;
                  const done = progress.completedLessons.includes(lesson.id);
                  return (
                    <button
                      key={lesson.id}
                      type="button"
                      className="dashboard-mini-btn"
                      onClick={() => onJumpToLesson(idx)}
                    >
                      <span style={{ fontWeight: 700, textAlign: 'left' }}>
                        {lesson.number}. {lContent.title}
                      </span>
                      {done ? (
                        <CheckCircle2 size={16} color="#16a34a" aria-hidden="true" />
                      ) : (
                        <ArrowRight size={15} color="#0284c7" aria-hidden="true" />
                      )}
                    </button>
                  );
                })}
            </div>
          </div>

          <div className="lesson-detail-card" style={{ padding: 18 }}>
            <h3 style={{ margin: '0 0 12px', fontSize: '1.08rem', display: 'flex', alignItems: 'center', gap: 8 }}>
              <Gamepad2 size={18} color="#f97316" aria-hidden="true" />
              {t('kids.dashboard.quickPracticeTitle')}
            </h3>
            <div style={{ display: 'grid', gap: 8 }}>
              {quickPractices.map((item) => {
                const IconComp = item.icon;
                return (
                  <button
                    key={item.id}
                    type="button"
                    className="dashboard-mini-btn"
                    onClick={() => onOpenPracticeTab(item.id)}
                  >
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8, fontWeight: 700 }}>
                      <IconComp size={16} color={item.color} aria-hidden="true" />
                      {item.label}
                    </span>
                    <ArrowRight size={15} color="#64748b" aria-hidden="true" />
                  </button>
                );
              })}
            </div>
          </div>

          <div className="lesson-detail-card" style={{ padding: 18 }}>
            <h3 style={{ margin: '0 0 10px', fontSize: '1.08rem', display: 'flex', alignItems: 'center', gap: 8 }}>
              <FileText size={18} color="#0f766e" aria-hidden="true" />
              {t('kids.dashboard.featuredArticleTitle')}
            </h3>
            <TopicIllustration variant={featuredArticle.illustrationVariant} compact />
            <strong style={{ display: 'block', marginTop: 10, fontSize: '0.96rem', color: 'var(--ds-navy)' }}>
              {featuredContent.title}
            </strong>
            <p style={{ margin: '4px 0 12px', fontSize: '0.86rem', color: 'var(--ds-text-muted)' }}>
              {featuredContent.intro}
            </p>
            <button
              type="button"
              className="btn btn-secondary"
              style={{ width: '100%', justifyContent: 'center', padding: '8px 12px', fontSize: '0.88rem' }}
              onClick={() => onOpenArticle(featuredArticle.id)}
            >
              {t('kids.dashboard.readArticleBtn')}
            </button>
          </div>
        </div>

        <div className="lesson-detail-card" style={{ padding: 18, marginTop: 18 }}>
          <h3 style={{ margin: '0 0 12px', fontSize: '1.06rem', color: 'var(--ds-navy)' }}>
            {t('kids.dashboard.categoryProgressTitle')}
          </h3>
          <div className="category-progress-grid">
            {categoryProgress.map((cat, idx) => {
              const pct = cat.total > 0 ? Math.round((cat.done / cat.total) * 100) : 0;
              return (
                <div key={idx} style={{ padding: 12, borderRadius: 12, background: '#f8fafc', border: '1px solid var(--ds-border)' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.86rem', fontWeight: 700, marginBottom: 6 }}>
                    <span>{cat.label}</span>
                    <span>{cat.done} / {cat.total}</span>
                  </div>
                  <div style={{ height: 8, borderRadius: 99, background: '#e2e8f0', overflow: 'hidden' }}>
                    <div style={{ width: `${pct}%`, height: '100%', background: 'linear-gradient(90deg, #0284c7, #14b8a6)' }} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
