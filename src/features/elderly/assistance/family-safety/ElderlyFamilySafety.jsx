import React, { useState } from 'react';
import { CheckCircle2, HeartHandshake, Lock, Users } from 'lucide-react';
import { useLanguage } from '../../../../hooks/useLanguage';
import GameFeedback from '../../../../components/GameFeedback';
import { getAssistanceCopy } from '../assistanceTranslations';
import {
  CODE_WORD_GUIDE,
  FAMILY_SCENARIOS,
  LEARN_TOGETHER_STEPS,
  TRUSTED_PERSON_RULES,
} from './familySafetyData';
import '../assistance.css';

export default function ElderlyFamilySafety({
  completedIds = [],
  onCompleteTask,
}) {
  const { language } = useLanguage();
  const copy = getAssistanceCopy(language);
  const [answers, setAnswers] = useState({});
  const [learnTogetherDone, setLearnTogetherDone] = useState(
    completedIds.includes('fs-learn-together-03')
  );

  const handleChoice = (scenario, choiceId) => {
    setAnswers((prev) => ({ ...prev, [scenario.id]: choiceId }));
    if (choiceId === scenario.correctChoiceId && onCompleteTask) {
      onCompleteTask('family', scenario.id);
    }
  };

  return (
    <section
      id="elderly-family-safety"
      className="elderly-section ds-help-section"
      aria-labelledby="elderly-family-title"
    >
      <div className="container">
        <div className="elderly-section-header">
          <div>
            <span className="ds-help-badge-practice">{copy.practiceBadge}</span>
            <h2 id="elderly-family-title" className="elderly-section-title" style={{ marginTop: 8 }}>
              {copy.familyTitle}
            </h2>
            <p className="elderly-section-desc">{copy.familySubtitle}</p>
          </div>
        </div>

        {/* Trusted-Person & Code-Word Awareness */}
        <div className="ds-help-grid" style={{ marginBottom: 18 }}>
          <article className="ds-help-card" style={{ marginBottom: 0 }}>
            <h3 style={{ margin: 0, display: 'flex', alignItems: 'center', gap: 8 }}>
              <Users size={22} color="#0f766e" aria-hidden="true" />
              <span>Trusted-Person Assistance</span>
            </h3>
            <ul style={{ margin: 0, paddingLeft: 20, display: 'grid', gap: 6 }}>
              {TRUSTED_PERSON_RULES.map((r) => (
                <li key={r.id}>{r.labels[language] || r.labels.en}</li>
              ))}
            </ul>
          </article>

          <article className="ds-help-card" style={{ marginBottom: 0 }}>
            <h3 style={{ margin: 0, display: 'flex', alignItems: 'center', gap: 8 }}>
              <Lock size={22} color="#0f766e" aria-hidden="true" />
              <span>{CODE_WORD_GUIDE.title[language] || CODE_WORD_GUIDE.title.en}</span>
            </h3>
            <ul style={{ margin: 0, paddingLeft: 20, display: 'grid', gap: 6 }}>
              {(CODE_WORD_GUIDE.points[language] || CODE_WORD_GUIDE.points.en).map((pt, i) => (
                <li key={i}>{pt}</li>
              ))}
            </ul>
          </article>
        </div>

        {/* Family Verification Practice */}
        <div className="ds-help-grid" style={{ marginBottom: 18 }}>
          {FAMILY_SCENARIOS.map((sc) => {
            const picked = answers[sc.id];
            const isCorrect = picked === sc.correctChoiceId;
            return (
              <article key={sc.id} className="ds-help-card" style={{ marginBottom: 0 }}>
                <h3 style={{ margin: 0, fontSize: '1.15rem' }}>
                  {sc.titles[language] || sc.titles.en}
                </h3>
                <p style={{ margin: 0 }}>{sc.prompt[language] || sc.prompt.en}</p>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                  {sc.choices.map((ch) => (
                    <button
                      key={ch.id}
                      type="button"
                      data-family-choice={`${sc.id}:${ch.id}`}
                      aria-pressed={picked === ch.id}
                      className="ds-help-btn-secondary"
                      onClick={() => handleChoice(sc, ch.id)}
                    >
                      {ch.labels[language] || ch.labels.en}
                    </button>
                  ))}
                </div>
                {picked && (
                  <GameFeedback
                    type={isCorrect ? 'success' : 'danger'}
                    title={isCorrect ? 'Safe Verification!' : 'Try a safer verification step'}
                  />
                )}
              </article>
            );
          })}
        </div>

        {/* Learn Together Assisted Mode & Workshop Notice */}
        <div className="ds-help-card">
          <h3 style={{ margin: 0, display: 'flex', alignItems: 'center', gap: 8 }}>
            <HeartHandshake size={22} color="#0f766e" aria-hidden="true" />
            <span>Learn Together (Assisted Learning Mode)</span>
          </h3>
          <ul style={{ margin: 0, paddingLeft: 20, display: 'grid', gap: 6 }}>
            {LEARN_TOGETHER_STEPS.map((st) => (
              <li key={st.id}>{st.labels[language] || st.labels.en}</li>
            ))}
          </ul>
          <div className="ds-help-actions">
            <button
              type="button"
              data-family-action="complete-learn-together"
              className="ds-help-btn-primary"
              onClick={() => {
                setLearnTogetherDone(true);
                if (onCompleteTask) onCompleteTask('family', 'fs-learn-together-03');
              }}
            >
              <CheckCircle2 size={18} aria-hidden="true" />
              <span>
                {learnTogetherDone ? 'Learn Together Practised (Self-Reported)' : 'Mark Learn Together Practised'}
              </span>
            </button>
          </div>
          <p style={{ margin: 0, color: 'var(--ds-text-muted)', fontWeight: 600 }}>
            {copy.workshopNotice}
          </p>
        </div>
      </div>
    </section>
  );
}
