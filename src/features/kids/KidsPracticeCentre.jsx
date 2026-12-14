import React, { useState } from 'react';
import { Gamepad2, Smartphone, Wallet, Search, Compass } from 'lucide-react';
import { useLanguage } from '../../hooks/useLanguage';
import KidsGames from './KidsGames';
import SmartphoneSimulator from './SmartphoneSimulator';
import PaymentSimulator from './PaymentSimulator';
import ScamSimulator from './ScamSimulator';
import DigitalSafetyAdventure from './DigitalSafetyAdventure';

export default function KidsPracticeCentre({ activeTab: controlledTab, onChangeTab, game, onChangeGame }) {
  const { t } = useLanguage();
  const [internalTab, setInternalTab] = useState('games');

  const activeTab = controlledTab || internalTab;
  const setActiveTab = onChangeTab || setInternalTab;

  const tabs = [
    { id: 'games', label: t('kids.practiceCentre.tabs.games'), icon: Gamepad2 },
    { id: 'smartphone', label: t('kids.practiceCentre.tabs.smartphone'), icon: Smartphone },
    { id: 'payment', label: t('kids.practiceCentre.tabs.payment'), icon: Wallet },
    { id: 'scam', label: t('kids.practiceCentre.tabs.scam'), icon: Search },
    { id: 'adventure', label: t('kids.practiceCentre.tabs.adventure'), icon: Compass },
  ];

  return (
    <section id="kids-play" className="kids-section">
      <div className="container">
        <div className="kids-section-header">
          <div>
            <h2 className="kids-section-title">{t('kids.practiceCentre.title')}</h2>
            <p className="kids-section-desc">{t('kids.practiceCentre.subtitle')}</p>
          </div>
        </div>

        <div className="games-tabs" role="tablist" aria-label={t('kids.practiceCentre.title')}>
          {tabs.map((tab) => {
            const IconComp = tab.icon;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={activeTab === tab.id}
                className={`game-tab-btn ${activeTab === tab.id ? 'active' : ''}`}
                onClick={() => setActiveTab(tab.id)}
              >
                <IconComp size={18} aria-hidden="true" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {activeTab === 'games' && <KidsGames embedded game={game} onChangeGame={onChangeGame} />}
        {activeTab === 'smartphone' && <SmartphoneSimulator />}
        {activeTab === 'payment' && <PaymentSimulator />}
        {activeTab === 'scam' && <ScamSimulator embedded />}
        {activeTab === 'adventure' && <DigitalSafetyAdventure />}
      </div>
    </section>
  );
}
