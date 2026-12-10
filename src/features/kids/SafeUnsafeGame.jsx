import React, { useState } from 'react';
import { ThumbsUp, ThumbsDown, RotateCcw, ArrowRight } from 'lucide-react';
import { safeOrUnsafeData } from '../../data/games';
import { useLanguage } from '../../hooks/useLanguage';
import { useProgress } from '../../hooks/useProgress';
import GameFeedback from '../../components/GameFeedback';
import ProgressBar from '../../components/ProgressBar';

const LABELS = {
  en: {
    title: 'Game 3: Safe or Unsafe?',
    desc: 'Read each online situation and decide whether it is Safe or Unsafe.',
    safeBtn: 'Safe Choice',
    unsafeBtn: 'Unsafe Choice',
    correct: 'Spot On! Good Safety Thinking!',
    wrong: 'Careful! Let’s Review Why:',
    finished: 'All Situations Checked!',
  },
  hi: {
    title: 'खेल 3: सुरक्षित या असुरक्षित?',
    desc: 'प्रत्येक ऑनलाइन स्थिति पढ़ें और तय करें कि यह सुरक्षित है या असुरक्षित।',
    safeBtn: 'सुरक्षित विकल्प',
    unsafeBtn: 'असुरक्षित विकल्प',
    correct: 'बिल्कुल सही! बढ़िया सोच!',
    wrong: 'सावधान! आइए जानें क्यों:',
    finished: 'सभी स्थितियाँ जाँची गईं!',
  },
  gu: {
    title: 'રમત 3: સુરક્ષિત કે અસુરક્ષિત?',
    desc: 'દરેક ઓનલાઇન પરિસ્થિતિ વાંચો અને નક્કી કરો કે તે સુરક્ષિત છે કે અસુરક્ષિત.',
    safeBtn: 'સુરક્ષિત પસંદગી',
    unsafeBtn: 'અસુરક્ષિત પસંદગી',
    correct: 'એકદમ સાચું! સરસ સુરક્ષા વિચાર!',
    wrong: 'સાવધાન! ચાલો જાણીએ કેમ:',
    finished: 'બધી પરિસ્થિતિઓ તપાસાઈ!',
  },
};

export default function SafeUnsafeGame() {
  const { language, t } = useLanguage();
  const { completeGame } = useProgress();
  const ui = LABELS[language] || LABELS.en;

  const [index, setIndex] = useState(0);
  const [choice, setChoice] = useState(null);
  const [score, setScore] = useState(0);
  const [done, setDone] = useState(false);

  const item = safeOrUnsafeData[index];
  const content = item[language] || item.en;
  const answered = choice !== null;
  const isRight = answered && choice === item.isSafe;

  const handleChoose = (pickedSafe) => {
    if (answered) return;
    setChoice(pickedSafe);
    if (pickedSafe === item.isSafe) {
      setScore((s) => s + 1);
    }
  };

  const handleNext = () => {
    if (index + 1 < safeOrUnsafeData.length) {
      setIndex((i) => i + 1);
      setChoice(null);
    } else {
      setDone(true);
      completeGame('safe-or-unsafe', 2);
    }
  };

  const handleRestart = () => {
    setIndex(0);
    setChoice(null);
    setScore(0);
    setDone(false);
  };

  if (done) {
    return (
      <div>
        <h3>{ui.finished}</h3>
        <p style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--ds-teal)' }}>
          {t('kids.gamesSection.scoreLabel')}: {score} / {safeOrUnsafeData.length}
        </p>
        <GameFeedback type="success" title={t('kids.gamesSection.gameCompletedMsg')} />
        <div style={{ marginTop: 18 }}>
          <button type="button" className="btn btn-primary" onClick={handleRestart}>
            <RotateCcw size={17} aria-hidden="true" />
            <span>{t('kids.gamesSection.playAgain')}</span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 10, marginBottom: 12 }}>
        <div>
          <h3 style={{ margin: '0 0 4px' }}>{ui.title}</h3>
          <p style={{ margin: 0, color: 'var(--ds-text-muted)' }}>{ui.desc}</p>
        </div>
        <div style={{ fontWeight: 800, color: 'var(--kids-sky)' }}>
          {t('kids.gamesSection.scoreLabel')}: {score} / {safeOrUnsafeData.length}
        </div>
      </div>

      <ProgressBar value={index + (answered ? 1 : 0)} max={safeOrUnsafeData.length} />

      <div className="message-sim-card">
        <p style={{ margin: 0, fontSize: '1.12rem', fontWeight: 700, color: 'var(--ds-navy)' }}>
          {content.situation}
        </p>
      </div>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
        <button
          type="button"
          className="btn"
          style={{ background: '#dcfce7', color: '#14532d', borderColor: '#16a34a' }}
          disabled={answered}
          onClick={() => handleChoose(true)}
        >
          <ThumbsUp size={18} aria-hidden="true" />
          <span>{ui.safeBtn}</span>
        </button>

        <button
          type="button"
          className="btn"
          style={{ background: '#fee2e2', color: '#7f1d1d', borderColor: '#dc2626' }}
          disabled={answered}
          onClick={() => handleChoose(false)}
        >
          <ThumbsDown size={18} aria-hidden="true" />
          <span>{ui.unsafeBtn}</span>
        </button>
      </div>

      {answered && (
        <>
          <GameFeedback
            type={isRight ? 'success' : 'danger'}
            title={isRight ? ui.correct : ui.wrong}
            explanation={content.explanation}
          />
          <div style={{ marginTop: 16 }}>
            <button type="button" className="btn btn-primary" onClick={handleNext}>
              <span>{t('kids.gamesSection.nextRound')}</span>
              <ArrowRight size={17} aria-hidden="true" />
            </button>
          </div>
        </>
      )}
    </div>
  );
}
