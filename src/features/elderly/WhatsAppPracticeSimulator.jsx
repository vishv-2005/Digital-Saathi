import React, { useState } from 'react';
import {
  Mic,
  PhoneOff,
  ShieldBan,
  ArrowLeft,
  ArrowRight,
  RotateCcw,
  UserCheck,
  AlertTriangle,
} from 'lucide-react';
import { useLanguage } from '../../hooks/useLanguage';
import SpeechButton from '../../components/SpeechButton';
import GameFeedback from '../../components/GameFeedback';
import { WHATSAPP_PRACTICE_TASKS } from './elderlyData';

export default function WhatsAppPracticeSimulator({ onCompleteSimulator }) {
  const { language, t } = useLanguage();
  const [index, setIndex] = useState(0);
  const [pickedButtons, setPickedButtons] = useState({});

  const task = WHATSAPP_PRACTICE_TASKS[index];
  const copy = task[language] || task.en;
  const selectedBtn = pickedButtons[task.id] ?? null;
  const isAnswered = selectedBtn !== null;
  const isCorrect = selectedBtn === task.correctButton;

  const solvedCount = WHATSAPP_PRACTICE_TASKS.filter(
    (item) => pickedButtons[item.id] === item.correctButton
  ).length;
  const allSolved = solvedCount === WHATSAPP_PRACTICE_TASKS.length;

  const handleAction = (buttonId) => {
    const next = { ...pickedButtons, [task.id]: buttonId };
    setPickedButtons(next);

    const allDone = WHATSAPP_PRACTICE_TASKS.every(
      (item) => next[item.id] === item.correctButton
    );
    if (allDone) {
      onCompleteSimulator('whatsapp-practice');
    }
  };

  const handleReset = () => {
    setPickedButtons({});
    setIndex(0);
  };

  const buttonLabels = {
    en: {
      mic: 'Voice Note (Mic)',
      'end-call': 'End Video Call',
      'block-report': 'Block & Report',
    },
    hi: {
      mic: 'वॉइस नोट (माइक)',
      'end-call': 'वीडियो कॉल समाप्त करें',
      'block-report': 'ब्लॉक और रिपोर्ट करें',
    },
    gu: {
      mic: 'વોઇસ નોટ (માઇક)',
      'end-call': 'વિડિઓ કૉલ બંધ કરો',
      'block-report': 'બ્લોક અને રિપોર્ટ કરો',
    },
  }[language] || {
    mic: 'Voice Note (Mic)',
    'end-call': 'End Video Call',
    'block-report': 'Block & Report',
  };

  return (
    <div className="elderly-sim-card">
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: 12,
          marginBottom: 14,
        }}
      >
        <span style={{ fontWeight: 800, color: 'var(--elderly-teal)' }}>
          {t('elderly.practiceSection.scenarioLabel')} {index + 1} / {WHATSAPP_PRACTICE_TASKS.length}{' '}
          • {t('elderly.practiceSection.scoreLabel')}: {solvedCount} /{' '}
          {WHATSAPP_PRACTICE_TASKS.length}
        </span>
        <SpeechButton text={`${copy.title}. ${copy.instruction}`} />
      </div>

      <h3 style={{ margin: '0 0 8px', color: 'var(--ds-navy)' }}>{copy.title}</h3>
      <p style={{ margin: '0 0 14px', color: 'var(--ds-text-muted)' }}>{copy.instruction}</p>

      <div className="elderly-mock-phone">
        <div className="elderly-mock-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            {task.correctButton === 'block-report' ? (
              <AlertTriangle size={22} color="#b91c1c" aria-hidden="true" />
            ) : (
              <UserCheck size={22} color="#15803d" aria-hidden="true" />
            )}
            <div>
              <strong style={{ display: 'block', color: 'var(--ds-navy)' }}>
                {copy.contactName}
              </strong>
              <span style={{ fontSize: '0.88rem', color: 'var(--ds-text-muted)' }}>
                {copy.contactStatus}
              </span>
            </div>
          </div>
        </div>

        <div
          style={{
            background: '#ffffff',
            border: '1.5px solid var(--ds-border)',
            borderRadius: 'var(--radius-md)',
            padding: '14px 16px',
            fontWeight: 600,
          }}
        >
          {copy.incomingMsg}
        </div>

        <div className="elderly-wa-actions">
          <button
            type="button"
            className={`elderly-wa-btn green-tone ${selectedBtn === 'mic' ? 'is-selected' : ''}`}
            aria-pressed={selectedBtn === 'mic'}
            onClick={() => handleAction('mic')}
          >
            <Mic size={24} aria-hidden="true" />
            <span>{buttonLabels.mic}</span>
          </button>

          <button
            type="button"
            className={`elderly-wa-btn danger-tone ${selectedBtn === 'end-call' ? 'is-selected' : ''}`}
            aria-pressed={selectedBtn === 'end-call'}
            onClick={() => handleAction('end-call')}
          >
            <PhoneOff size={24} aria-hidden="true" />
            <span>{buttonLabels['end-call']}</span>
          </button>

          <button
            type="button"
            className={`elderly-wa-btn danger-tone ${selectedBtn === 'block-report' ? 'is-selected' : ''}`}
            aria-pressed={selectedBtn === 'block-report'}
            onClick={() => handleAction('block-report')}
          >
            <ShieldBan size={24} aria-hidden="true" />
            <span>{buttonLabels['block-report']}</span>
          </button>
        </div>
      </div>

      {isAnswered && (
        <GameFeedback
          type={isCorrect ? 'success' : 'danger'}
          title={isCorrect ? copy.successMsg : copy.wrongMsg}
        />
      )}

      {allSolved && (
        <GameFeedback
          type="success"
          title={`${t('elderly.practiceSection.completedLabel')}! (${solvedCount} / ${WHATSAPP_PRACTICE_TASKS.length})`}
          explanation={t('elderly.progress.subtitle')}
        />
      )}

      <div className="elderly-lesson-footer">
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => setIndex((i) => Math.max(0, i - 1))}
            disabled={index === 0}
          >
            <ArrowLeft size={18} aria-hidden="true" />
            <span>{t('elderly.practiceSection.prevScenarioBtn')}</span>
          </button>

          <button
            type="button"
            className="btn btn-primary"
            onClick={() =>
              setIndex((i) => Math.min(WHATSAPP_PRACTICE_TASKS.length - 1, i + 1))
            }
            disabled={index === WHATSAPP_PRACTICE_TASKS.length - 1}
          >
            <span>{t('elderly.practiceSection.nextScenarioBtn')}</span>
            <ArrowRight size={18} aria-hidden="true" />
          </button>
        </div>

        <button type="button" className="btn btn-secondary" onClick={handleReset}>
          <RotateCcw size={17} aria-hidden="true" />
          <span>{t('elderly.practiceSection.tryAgainBtn')}</span>
        </button>
      </div>
    </div>
  );
}
