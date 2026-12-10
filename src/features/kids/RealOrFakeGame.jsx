import React, { useState } from 'react';
import { ShieldCheck, AlertTriangle, RotateCcw, ArrowRight } from 'lucide-react';
import { realOrFakeData } from '../../data/games';
import { useLanguage } from '../../hooks/useLanguage';
import { useProgress } from '../../hooks/useProgress';
import GameFeedback from '../../components/GameFeedback';
import ProgressBar from '../../components/ProgressBar';

const LABELS = {
  en: {
    title: 'Game 1: Real or Fake?',
    desc: 'Read each fictional message carefully. Decide if it Looks Safe or is Suspicious!',
    looksSafe: 'Looks Safe',
    suspicious: 'Suspicious',
    correct: 'Awesome Detective Work!',
    wrong: 'Oops! Watch Out for This Clue:',
    finished: 'Round Complete!',
    finalMsg: 'You inspected all messages! Great job spotting risky tricks.',
    from: 'From',
  },
  hi: {
    title: 'खेल 1: असली या नकली?',
    desc: 'हर काल्पनिक संदेश को ध्यान से पढ़ें। तय करें कि यह सुरक्षित है या संदिग्ध!',
    looksSafe: 'सुरक्षित लगता है',
    suspicious: 'संदिग्ध है',
    correct: 'शानदार जासूसी!',
    wrong: 'अरे! इस संकेत पर ध्यान दें:',
    finished: 'दौर पूरा हुआ!',
    finalMsg: 'आपने सभी संदेश जाँच लिए! बहुत बढ़िया।',
    from: 'प्रेषक',
  },
  gu: {
    title: 'રમત 1: સાચું કે નકલી?',
    desc: 'દરેક કાલ્પનિક સંદેશ ધ્યાનથી વાંચો. નક્કી કરો કે તે સુરક્ષિત છે કે શંકાસ્પદ!',
    looksSafe: 'સુરક્ષિત લાગે છે',
    suspicious: 'શંકાસ્પદ છે',
    correct: 'અદ્ભુત ડિટેક્ટિવ કામ!',
    wrong: 'ઓહ! આ સંકેત પર ધ્યાન આપો:',
    finished: 'રાઉન્ડ પૂર્ણ!',
    finalMsg: 'તમે બધા સંદેશા તપાસી લીધા! ખૂબ સરસ.',
    from: 'મોકલનાર',
  },
};

export default function RealOrFakeGame() {
  const { language, t } = useLanguage();
  const { completeGame } = useProgress();
  const ui = LABELS[language] || LABELS.en;

  const [index, setIndex] = useState(0);
  const [choice, setChoice] = useState(null); // true = suspicious, false = safe
  const [score, setScore] = useState(0);
  const [done, setDone] = useState(false);

  const item = realOrFakeData[index];
  const content = item[language] || item.en;
  const answered = choice !== null;
  const isRight = answered && choice === item.isSuspicious;

  const handleChoose = (pickedSuspicious) => {
    if (answered) return;
    setChoice(pickedSuspicious);
    if (pickedSuspicious === item.isSuspicious) {
      setScore((s) => s + 1);
    }
  };

  const handleNext = () => {
    if (index + 1 < realOrFakeData.length) {
      setIndex((i) => i + 1);
      setChoice(null);
    } else {
      setDone(true);
      completeGame('real-or-fake', 2);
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
          {t('kids.gamesSection.scoreLabel')}: {score} / {realOrFakeData.length}
        </p>
        <GameFeedback type="success" title={t('kids.gamesSection.gameCompletedMsg')} explanation={ui.finalMsg} />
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
          {t('kids.gamesSection.scoreLabel')}: {score} / {realOrFakeData.length}
        </div>
      </div>

      <ProgressBar value={index + (answered ? 1 : 0)} max={realOrFakeData.length} />

      <div className="message-sim-card">
        <div style={{ fontSize: '0.88rem', fontWeight: 700, color: 'var(--ds-text-muted)', marginBottom: 6 }}>
          {ui.from}: {content.sender}
        </div>
        <p style={{ margin: 0, fontSize: '1.12rem', fontWeight: 700, color: 'var(--ds-navy)' }}>
          “{content.message}”
        </p>
      </div>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
        <button
          type="button"
          className="btn"
          style={{ background: '#dcfce7', color: '#14532d', borderColor: '#16a34a' }}
          disabled={answered}
          onClick={() => handleChoose(false)}
        >
          <ShieldCheck size={19} aria-hidden="true" />
          <span>{ui.looksSafe}</span>
        </button>

        <button
          type="button"
          className="btn"
          style={{ background: '#fef3c7', color: '#78350f', borderColor: '#d97706' }}
          disabled={answered}
          onClick={() => handleChoose(true)}
        >
          <AlertTriangle size={19} aria-hidden="true" />
          <span>{ui.suspicious}</span>
        </button>
      </div>

      {answered && (
        <>
          <GameFeedback
            type={isRight ? 'success' : 'danger'}
            title={isRight ? ui.correct : ui.wrong}
            explanation={content.reason}
            tip={content.tip}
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
