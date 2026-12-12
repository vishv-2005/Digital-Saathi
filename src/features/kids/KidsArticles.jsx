import React, { useState, useMemo } from 'react';
import {
  Search,
  Bookmark,
  CheckCircle2,
  Clock,
  ArrowLeft,
  Target,
  Lightbulb,
  ShieldAlert,
  Sparkles,
  BookOpen,
  ArrowRight,
  XCircle,
} from 'lucide-react';
import { ARTICLE_CATEGORIES, kidsArticles } from '../../data/articles';
import { useLanguage } from '../../hooks/useLanguage';
import { useProgress } from '../../hooks/useProgress';
import SpeechButton from '../../components/SpeechButton';
import TopicIllustration from '../../components/TopicIllustration';
import GameFeedback from '../../components/GameFeedback';

export default function KidsArticles({ selectedArticleId, onSelectArticleId, onNavigateSection }) {
  const { language, t } = useLanguage();
  const { progress, completeArticle, toggleBookmarkArticle } = useProgress();

  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('all');
  const [savedOnly, setSavedOnly] = useState(false);
  const [quizOption, setQuizOption] = useState(null);

  const activeArticle = useMemo(
    () => kidsArticles.find((a) => a.id === selectedArticleId) || null,
    [selectedArticleId]
  );

  const filteredArticles = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return kidsArticles.filter((article) => {
      if (activeCategory !== 'all' && article.categoryId !== activeCategory) return false;
      if (savedOnly && !progress.bookmarkedArticles.includes(article.id)) return false;
      if (!q) return true;
      const content = article[language] || article.en;
      return (
        content.title.toLowerCase().includes(q) ||
        content.intro.toLowerCase().includes(q) ||
        content.explanation.toLowerCase().includes(q)
      );
    });
  }, [searchQuery, activeCategory, savedOnly, language, progress.bookmarkedArticles]);

  const handleOpenArticle = (id) => {
    setQuizOption(null);
    onSelectArticleId(id);
    const el = document.getElementById('kids-articles');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  if (activeArticle) {
    const content = activeArticle[language] || activeArticle.en;
    const cat = ARTICLE_CATEGORIES.find((c) => c.id === activeArticle.categoryId);
    const catLabel = cat ? cat[language] || cat.en : activeArticle.categoryId;
    const isCompleted = progress.completedArticles.includes(activeArticle.id);
    const isBookmarked = progress.bookmarkedArticles.includes(activeArticle.id);
    const check = content.knowledgeCheck;
    const isAnswered = quizOption !== null;
    const isCorrect = quizOption === check.correctIndex;

    const relatedList = (activeArticle.relatedArticleIds || [])
      .map((id) => kidsArticles.find((a) => a.id === id))
      .filter(Boolean);

    const speechText = `${content.title}. ${content.intro}. ${content.explanation}. ${content.safetyInstructions.join('. ')}. ${content.keyTakeaways.join('. ')}`;

    return (
      <section id="kids-articles" className="kids-section">
        <div className="container">
          <div style={{ marginBottom: 16, display: 'flex', flexWrap: 'wrap', gap: 10, justifyContent: 'space-between', alignItems: 'center' }}>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => onSelectArticleId(null)}
            >
              <ArrowLeft size={16} aria-hidden="true" />
              <span>{t('kids.articlesSection.backToLibrary')}</span>
            </button>

            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
              <button
                type="button"
                className={`a11y-btn ${isBookmarked ? 'active' : ''}`}
                onClick={() => toggleBookmarkArticle(activeArticle.id)}
                aria-pressed={isBookmarked}
              >
                <Bookmark size={16} aria-hidden="true" />
                <span>
                  {isBookmarked
                    ? t('kids.articlesSection.bookmarked')
                    : t('kids.articlesSection.bookmark')}
                </span>
              </button>
              <SpeechButton text={speechText} />
            </div>
          </div>

          <article className="lesson-detail-card">
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, alignItems: 'center', marginBottom: 10 }}>
              <span className="section-badge" style={{ marginBottom: 0 }}>
                {catLabel}
              </span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5, fontSize: '0.88rem', fontWeight: 700, color: 'var(--ds-text-muted)' }}>
                <Clock size={15} aria-hidden="true" />
                {activeArticle.readingMinutes} {t('kids.articlesSection.minRead')}
              </span>
              {isCompleted && (
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5, padding: '4px 10px', borderRadius: 9999, background: 'var(--success-bg)', color: 'var(--success-text)', fontSize: '0.82rem', fontWeight: 800 }}>
                  <CheckCircle2 size={14} aria-hidden="true" />
                  {t('kids.articlesSection.completed')}
                </span>
              )}
            </div>

            <h2 className="kids-section-title" style={{ marginBottom: 8 }}>
              {content.title}
            </h2>
            <p style={{ fontSize: '1.05rem', color: 'var(--ds-text-muted)', marginTop: 0 }}>
              {content.intro}
            </p>

            <div className="lesson-block">
              <h4>
                <Target size={18} color="#0284c7" aria-hidden="true" />
                {t('kids.articlesSection.objectives')}
              </h4>
              <ul className="lesson-list">
                {content.objectives.map((obj, idx) => (
                  <li key={idx}>{obj}</li>
                ))}
              </ul>
            </div>

            <div className="article-split-grid">
              <div className="lesson-block" style={{ margin: 0 }}>
                <h4>
                  <BookOpen size={18} color="#0f766e" aria-hidden="true" />
                  {t('kids.articlesSection.explanation')}
                </h4>
                <p style={{ margin: 0 }}>{content.explanation}</p>
              </div>

              <TopicIllustration
                variant={activeArticle.illustrationVariant}
                caption={content.illustratedExample}
              />
            </div>

            <div className="lesson-block" style={{ marginTop: 20 }}>
              <h4>
                <Lightbulb size={18} color="#eab308" aria-hidden="true" />
                {t('kids.articlesSection.realWorldExamples')}
              </h4>
              <ul className="lesson-list">
                {content.realWorldExamples.map((ex, idx) => (
                  <li key={idx}>{ex}</li>
                ))}
              </ul>
            </div>

            <div className="lesson-block" style={{ background: '#fffbeb', border: '1.5px solid #fde68a', borderRadius: 14, padding: 16 }}>
              <h4 style={{ marginTop: 0 }}>
                <ShieldAlert size={18} color="#d97706" aria-hidden="true" />
                {t('kids.articlesSection.safetyInstructions')}
              </h4>
              <ul className="lesson-list" style={{ marginBottom: 0 }}>
                {content.safetyInstructions.map((inst, idx) => (
                  <li key={idx}>{inst}</li>
                ))}
              </ul>
            </div>

            <div className="dos-donts-grid" style={{ marginTop: 18 }}>
              <div className="dos-card">
                <h4>
                  <CheckCircle2 size={18} aria-hidden="true" />
                  {t('kids.articlesSection.dos')}
                </h4>
                <ul className="lesson-list">
                  {content.dos.map((d, idx) => (
                    <li key={idx}>{d}</li>
                  ))}
                </ul>
              </div>
              <div className="donts-card">
                <h4>
                  <XCircle size={18} aria-hidden="true" />
                  {t('kids.articlesSection.donts')}
                </h4>
                <ul className="lesson-list">
                  {content.donts.map((d, idx) => (
                    <li key={idx}>{d}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="lesson-block" style={{ marginTop: 20, background: '#f0f9ff', border: '1.5px solid #bae6fd', borderRadius: 16, padding: 18 }}>
              <h4 style={{ marginTop: 0 }}>
                <Sparkles size={18} color="#0284c7" aria-hidden="true" />
                {t('kids.articlesSection.knowledgeCheck')}
              </h4>
              <p style={{ fontWeight: 700, marginTop: 6 }}>{check.question}</p>
              <div className="option-btn-grid">
                {check.options.map((opt, idx) => {
                  let cls = 'option-choice-btn';
                  if (isAnswered) {
                    if (idx === quizOption) {
                      cls += isCorrect ? ' selected-correct' : ' selected-wrong';
                    } else if (idx === check.correctIndex) {
                      cls += ' selected-correct';
                    }
                  }
                  return (
                    <button
                      key={idx}
                      type="button"
                      className={cls}
                      onClick={() => {
                        setQuizOption(idx);
                        if (idx === check.correctIndex && !isCompleted) {
                          completeArticle(activeArticle.id, content.title);
                        }
                      }}
                    >
                      <span>{opt}</span>
                    </button>
                  );
                })}
              </div>
              {isAnswered && (
                <GameFeedback
                  type={isCorrect ? 'success' : 'danger'}
                  title={isCorrect ? t('kids.lessonsSection.correctLabel') : t('kids.lessonsSection.incorrectLabel')}
                  explanation={check.explanation}
                />
              )}
            </div>

            <div className="article-takeaways-box">
              <h4 style={{ marginTop: 0 }}>{t('kids.articlesSection.keyTakeaways')}</h4>
              <ul className="lesson-list" style={{ marginBottom: 0 }}>
                {content.keyTakeaways.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>
            </div>

            <div className="lesson-actions-bar" style={{ marginTop: 22 }}>
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => completeArticle(activeArticle.id, content.title)}
              >
                <CheckCircle2 size={17} aria-hidden="true" />
                <span>
                  {isCompleted
                    ? t('kids.articlesSection.completed')
                    : t('kids.articlesSection.markComplete')}
                </span>
              </button>

              <button
                type="button"
                className="btn btn-yellow"
                onClick={() => onNavigateSection(activeArticle.relatedActivitySection || 'kids-play')}
              >
                <span>{content.relatedActivityLabel || t('kids.articlesSection.openActivityBtn')}</span>
                <ArrowRight size={17} aria-hidden="true" />
              </button>
            </div>

            {relatedList.length > 0 && (
              <div style={{ marginTop: 28, paddingTop: 20, borderTop: '1.5px solid var(--ds-border)' }}>
                <h4 style={{ marginTop: 0, marginBottom: 12 }}>{t('kids.articlesSection.relatedArticles')}</h4>
                <div className="articles-grid">
                  {relatedList.map((rel) => {
                    const relContent = rel[language] || rel.en;
                    return (
                      <button
                        key={rel.id}
                        type="button"
                        className="article-card article-card-btn"
                        onClick={() => handleOpenArticle(rel.id)}
                      >
                        <strong style={{ color: 'var(--ds-navy)' }}>{relContent.title}</strong>
                        <span style={{ fontSize: '0.86rem', color: 'var(--ds-text-muted)' }}>
                          {rel.readingMinutes} {t('kids.articlesSection.minRead')}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </article>
        </div>
      </section>
    );
  }

  return (
    <section id="kids-articles" className="kids-section">
      <div className="container">
        <div className="kids-section-header">
          <div>
            <h2 className="kids-section-title">{t('kids.articlesSection.title')}</h2>
            <p className="kids-section-desc">{t('kids.articlesSection.subtitle')}</p>
          </div>
        </div>

        <div className="articles-toolbar">
          <div className="articles-search-wrap">
            <Search size={18} color="#64748b" aria-hidden="true" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t('kids.articlesSection.searchPlaceholder')}
              aria-label={t('kids.articlesSection.searchPlaceholder')}
              className="articles-search-input"
            />
          </div>

          <button
            type="button"
            className={`a11y-btn ${savedOnly ? 'active' : ''}`}
            onClick={() => setSavedOnly((prev) => !prev)}
            aria-pressed={savedOnly}
          >
            <Bookmark size={16} aria-hidden="true" />
            <span>{t('kids.articlesSection.savedOnly')}</span>
          </button>
        </div>

        <div className="quiz-topic-pills" role="tablist" aria-label={t('kids.articlesSection.title')}>
          <button
            type="button"
            role="tab"
            aria-selected={activeCategory === 'all'}
            className={`quiz-topic-btn ${activeCategory === 'all' ? 'active' : ''}`}
            onClick={() => setActiveCategory('all')}
          >
            {t('kids.articlesSection.allCategories')}
          </button>
          {ARTICLE_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              role="tab"
              aria-selected={activeCategory === cat.id}
              className={`quiz-topic-btn ${activeCategory === cat.id ? 'active' : ''}`}
              onClick={() => setActiveCategory(cat.id)}
            >
              {cat[language] || cat.en}
            </button>
          ))}
        </div>

        {filteredArticles.length === 0 ? (
          <div className="lesson-detail-card" style={{ textAlign: 'center', padding: 32 }}>
            <p style={{ margin: 0, fontWeight: 700, color: 'var(--ds-text-muted)' }}>
              {t('kids.articlesSection.noResults')}
            </p>
          </div>
        ) : (
          <div className="articles-grid">
            {filteredArticles.map((article) => {
              const content = article[language] || article.en;
              const cat = ARTICLE_CATEGORIES.find((c) => c.id === article.categoryId);
              const catLabel = cat ? cat[language] || cat.en : article.categoryId;
              const isDone = progress.completedArticles.includes(article.id);
              const isSaved = progress.bookmarkedArticles.includes(article.id);

              return (
                <div key={article.id} className="article-card">
                  <TopicIllustration variant={article.illustrationVariant} compact />
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
                    <span className="section-badge" style={{ marginBottom: 0, fontSize: '0.78rem' }}>
                      {catLabel}
                    </span>
                    <button
                      type="button"
                      className="article-bookmark-icon-btn"
                      onClick={() => toggleBookmarkArticle(article.id)}
                      aria-label={t('kids.articlesSection.bookmark')}
                      aria-pressed={isSaved}
                    >
                      <Bookmark size={16} fill={isSaved ? '#0284c7' : 'none'} color={isSaved ? '#0284c7' : '#64748b'} aria-hidden="true" />
                    </button>
                  </div>

                  <h3 style={{ margin: '4px 0', fontSize: '1.12rem', color: 'var(--ds-navy)' }}>
                    {content.title}
                  </h3>
                  <p style={{ margin: 0, fontSize: '0.92rem', color: 'var(--ds-text-muted)', flex: 1 }}>
                    {content.intro}
                  </p>

                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8, marginTop: 10 }}>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5, fontSize: '0.84rem', fontWeight: 700, color: 'var(--ds-text-muted)' }}>
                      <Clock size={14} aria-hidden="true" />
                      {article.readingMinutes} {t('kids.articlesSection.minRead')}
                      {isDone && (
                        <CheckCircle2 size={15} color="#16a34a" style={{ marginLeft: 4 }} aria-label={t('kids.articlesSection.completed')} />
                      )}
                    </span>

                    <button
                      type="button"
                      className="btn btn-primary"
                      style={{ padding: '8px 14px', fontSize: '0.88rem' }}
                      onClick={() => handleOpenArticle(article.id)}
                    >
                      {t('kids.dashboard.readArticleBtn')}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
