import React, { useState } from 'react';
import { ShieldAlert, KeyRound, ThumbsUp, Trophy } from 'lucide-react';
import { useLanguage } from '../../hooks/useLanguage';
import RealOrFakeGame from './RealOrFakeGame';
import PasswordBuilder from './PasswordBuilder';
import SafeUnsafeGame from './SafeUnsafeGame';
import CyberChallengeGame from './CyberChallengeGame';

const GAME_TABS = {
  en: [
    { id: 'real-fake', label: '1. Real or Fake?', icon: ShieldAlert },
    { id: 'password', label: '2. Password Builder', icon: KeyRound },
    { id: 'safe-unsafe', label: '3. Safe or Unsafe?', icon: ThumbsUp },
    { id: 'challenge', label: '4. Cyber Challenge', icon: Trophy },
  ],
  hi: [
    { id: 'real-fake', label: '1. असली या नकली?', icon: ShieldAlert },
    { id: 'password', label: '2. पासवर्ड बिल्डर', icon: KeyRound },
    { id: 'safe-unsafe', label: '3. सुरक्षित या असुरक्षित?', icon: ThumbsUp },
    { id: 'challenge', label: '4. साइबर चैलेंज', icon: Trophy },
  ],
  gu: [
    { id: 'real-fake', label: '1. સાચું કે નકલી?', icon: ShieldAlert },
    { id: 'password', label: '2. પાસવર્ડ બિલ્ડર', icon: KeyRound },
    { id: 'safe-unsafe', label: '3. સુરક્ષિત કે અસુરક્ષિત?', icon: ThumbsUp },
    { id: 'challenge', label: '4. સાયબર ચેલેન્જ', icon: Trophy },
  ],
};

export default function KidsGames({ embedded = false, game, onChangeGame }) {
  const { language, t } = useLanguage();
  const [localGame, setLocalGame] = useState('real-fake');
  const activeGame = game || localGame;
  const setActiveGame = onChangeGame || setLocalGame;
  const tabs = GAME_TABS[language] || GAME_TABS.en;

  const content = (
    <>
      {!embedded && (
        <div className="kids-section-header">
          <div>
            <h2 className="kids-section-title">{t('kids.gamesSection.title')}</h2>
            <p className="kids-section-desc">{t('kids.gamesSection.subtitle')}</p>
          </div>
        </div>
      )}

      <div className="games-tabs" role="tablist" aria-label={t('kids.gamesSection.title')}>
        {tabs.map((tab) => {
          const IconComp = tab.icon;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={activeGame === tab.id}
              className={`game-tab-btn ${activeGame === tab.id ? 'active' : ''}`}
              onClick={() => setActiveGame(tab.id)}
            >
              <IconComp size={18} aria-hidden="true" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      <div className="game-arena">
        {activeGame === 'real-fake' && <RealOrFakeGame />}
        {activeGame === 'password' && <PasswordBuilder />}
        {activeGame === 'safe-unsafe' && <SafeUnsafeGame />}
        {activeGame === 'challenge' && <CyberChallengeGame />}
      </div>
    </>
  );

  if (embedded) return content;

  return (
    <section id="kids-play" className="kids-section">
      <div className="container">{content}</div>
    </section>
  );
}
