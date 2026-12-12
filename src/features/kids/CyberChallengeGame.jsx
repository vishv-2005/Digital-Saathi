import React, { useState } from 'react';
import { Lock, Unlock, Star, CheckCircle2, XCircle, ArrowRight, RotateCcw } from 'lucide-react';
import { cyberChallengeLevels } from '../../data/games';
import { useLanguage } from '../../hooks/useLanguage';
import { useProgress } from '../../hooks/useProgress';
import GameFeedback from '../../components/GameFeedback';

const LABELS = {
  en: {
    title: 'Game 4: Cyber Safety Challenge (5 Levels)',
    desc: 'Complete each level to unlock the next challenge and earn stars!',
    levelWord: 'Level',
    unlocked: 'Unlocked',
    locked: 'Locked',
    passed: 'Level Cleared! Next level unlocked!',
    tryAgainLevel: 'Not quite! Pick the safest answer to unlock the next level.',
    nextLevel: 'Go to Next Level',
    allDoneTitle: 'All 5 Levels Mastered!',
    allDoneMsg: 'You completed every level of the Cyber Safety Challenge and earned your Cyber Hero stars!',
    replay: 'Replay From Level 1',
  },
  hi: {
    title: 'खेल 4: साइबर सुरक्षा चैलेंज (5 स्तर)',
    desc: 'अगला स्तर अनलॉक करने और सितारे पाने के लिए हर स्तर पूरा करें!',
    levelWord: 'स्तर',
    unlocked: 'खुला',
    locked: 'बंद',
    passed: 'स्तर पूरा! अगला स्तर अनलॉक हो गया!',
    tryAgainLevel: 'सही नहीं! अगला स्तर खोलने के लिए सबसे सुरक्षित उत्तर चुनें।',
    nextLevel: 'अगले स्तर पर जाएं',
    allDoneTitle: 'सभी 5 स्तर पूरे हुए!',
    allDoneMsg: 'आपने साइबर सुरक्षा चैलेंज के सभी स्तर जीत लिए और सितारे अर्जित किए!',
    replay: 'स्तर 1 से फिर खेलें',
  },
  gu: {
    title: 'રમત 4: સાયબર સુરક્ષા ચેલેન્જ (5 લેવલ)',
    desc: 'આગલું લેવલ અનલોક કરવા અને સ્ટાર્સ મેળવવા દરેક લેવલ પૂર્ણ કરો!',
    levelWord: 'લેવલ',
    unlocked: 'ખુલ્લું',
    locked: 'બંધ',
    passed: 'લેવલ પૂર્ણ! આગલું લેવલ અનલોક થયું!',
    tryAgainLevel: 'બરાબર નથી! આગલું લેવલ ખોલવા સૌથી સુરક્ષિત જવાબ પસંદ કરો.',
    nextLevel: 'આગળના લેવલ પર જાઓ',
    allDoneTitle: 'બધા 5 લેવલ પૂર્ણ થયા!',
    allDoneMsg: 'તમે સાયબર સુરક્ષા ચેલેન્જના દરેક લેવલ જીતી લીધા અને સ્ટાર્સ મેળવ્યા!',
    replay: 'લેવલ 1 થી ફરી રમો',
  },
};

export default function CyberChallengeGame() {
  const { language } = useLanguage();
  const { progress, completeChallengeLevel } = useProgress();
  const ui = LABELS[language] || LABELS.en;

  const completedLevels = progress.challengeLevelsCompleted || [];
  const highestUnlocked = Math.min(5, completedLevels.length + 1);

  const [currentLevelIdx, setCurrentLevelIdx] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);

  const currentLevel = cyberChallengeLevels[currentLevelIdx];
  const content = currentLevel[language] || currentLevel.en;
  const isRight = selectedOption === content.correctIndex;
  const allCleared = completedLevels.length >= 5;

  const handleSelectOption = (idx) => {
    setSelectedOption(idx);
    if (idx === content.correctIndex) {
      completeChallengeLevel(currentLevel.level);
    }
  };

  const handleSelectLevel = (idx) => {
    const levelNum = cyberChallengeLevels[idx].level;
    if (levelNum <= highestUnlocked || completedLevels.includes(levelNum)) {
      setCurrentLevelIdx(idx);
      setSelectedOption(null);
    }
  };

  return (
    <div>
      <h3 style={{ margin: '0 0 4px' }}>{ui.title}</h3>
      <p style={{ margin: '0 0 18px', color: 'var(--ds-text-muted)' }}>{ui.desc}</p>

      <div className="levels-grid">
        {cyberChallengeLevels.map((lvl, idx) => {
          const isDone = completedLevels.includes(lvl.level);
          const isUnlocked = lvl.level <= highestUnlocked || isDone;
          const isActive = idx === currentLevelIdx;

          let cls = 'level-tile';
          if (isActive) cls += ' active';
          else if (isDone) cls += ' completed';
          else if (isUnlocked) cls += ' unlocked';

          return (
            <button
              key={lvl.level}
              type="button"
              className={cls}
              disabled={!isUnlocked}
              onClick={() => handleSelectLevel(idx)}
            >
              <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 4 }}>
                {isDone ? (
                  <Star size={18} fill="currentColor" aria-hidden="true" />
                ) : isUnlocked ? (
                  <Unlock size={18} aria-hidden="true" />
                ) : (
                  <Lock size={18} aria-hidden="true" />
                )}
              </div>
              <div>
                {ui.levelWord} {lvl.level}
              </div>
            </button>
          );
        })}
      </div>

      <div className="knowledge-check-box" style={{ marginBottom: 0 }}>
        <h4 style={{ margin: '0 0 8px', color: 'var(--kids-sky)' }}>{content.title}</h4>
        <p style={{ margin: 0, fontWeight: 700, fontSize: '1.08rem', color: 'var(--ds-navy)' }}>
          {content.question}
        </p>

        <div className="option-btn-grid">
          {content.options.map((opt, idx) => {
            let btnCls = 'option-choice-btn';
            if (selectedOption === idx) {
              btnCls += idx === content.correctIndex ? ' selected-correct' : ' selected-wrong';
            }
            return (
              <button
                key={idx}
                type="button"
                className={btnCls}
                onClick={() => handleSelectOption(idx)}
              >
                {selectedOption === idx && (
                  idx === content.correctIndex ? (
                    <CheckCircle2 size={18} aria-hidden="true" />
                  ) : (
                    <XCircle size={18} aria-hidden="true" />
                  )
                )}
                <span>{opt}</span>
              </button>
            );
          })}
        </div>

        {selectedOption !== null && (
          <>
            <GameFeedback
              type={isRight ? 'success' : 'danger'}
              title={isRight ? ui.passed : ui.tryAgainLevel}
              explanation={isRight ? content.explanation : undefined}
            />

            {isRight && currentLevelIdx + 1 < cyberChallengeLevels.length && (
              <div style={{ marginTop: 14 }}>
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={() => {
                    setCurrentLevelIdx((i) => i + 1);
                    setSelectedOption(null);
                  }}
                >
                  <span>{ui.nextLevel}</span>
                  <ArrowRight size={17} aria-hidden="true" />
                </button>
              </div>
            )}
          </>
        )}

        {allCleared && (
          <div style={{ marginTop: 18 }}>
            <GameFeedback type="success" title={ui.allDoneTitle} explanation={ui.allDoneMsg} />
            <div style={{ marginTop: 12 }}>
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => {
                  setCurrentLevelIdx(0);
                  setSelectedOption(null);
                }}
              >
                <RotateCcw size={16} aria-hidden="true" />
                <span>{ui.replay}</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
