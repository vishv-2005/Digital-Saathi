import React from 'react';
import SpeechButton from '../../components/SpeechButton';
import { useWomenUi } from './i18n/useWomenUi';
import WomenIcon from './WomenIcon';

// Elderly pages pair their copy with the shared SpeechButton. Women pages use
// this wrapper so the same voice and the same control appear everywhere.
export default function WomenReadAloud({ text }) {
  const { wt } = useWomenUi();
  if (!text) return null;

  return (
    <div className="wsa-readaloud">
      <span className="wsa-readaloud-icon" aria-hidden="true">
        <WomenIcon name="Volume2" size={21} />
      </span>
      <div className="wsa-readaloud-copy">
        <strong>{wt('narration.title')}</strong>
        <span>{wt('narration.hint')}</span>
      </div>
      <SpeechButton text={text} />
    </div>
  );
}
