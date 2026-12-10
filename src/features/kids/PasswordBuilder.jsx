import React, { useState } from 'react';
import { KeyRound, CheckCircle2, AlertCircle, RotateCcw } from 'lucide-react';
import { passwordBuilderBlocks } from '../../data/games';
import { useLanguage } from '../../hooks/useLanguage';
import { useProgress } from '../../hooks/useProgress';
import GameFeedback from '../../components/GameFeedback';
import ProgressBar from '../../components/ProgressBar';

const LABELS = {
  en: {
    title: 'Game 2: Password Builder',
    desc: 'Combine fictional words, numbers, and symbols to craft a super-strong practice password! (Never enter your real password.)',
    step1: '1. Pick 2 fun words:',
    step2: '2. Pick a number:',
    step3: '3. Pick a symbol:',
    preview: 'Fictional Practice Password:',
    emptyPreview: 'Select blocks above to build your practice password...',
    strength: 'Password Strength',
    weak: 'Weak — Add more words, numbers, and a symbol!',
    medium: 'Getting Better — Try adding one more word or symbol!',
    strong: 'Super Strong! Great length and mix of characters!',
    tipsTitle: 'Golden Rules to Remember:',
    tips: [
      'Longer passwords (12+ characters) are much harder to guess.',
      'Avoid personal details like your name, birthday, or school.',
      'Never share passwords with friends or online players.',
      'Use different passwords for different accounts.',
    ],
    clear: 'Reset Builder',
    checkBtn: 'Check My Practice Password',
  },
  hi: {
    title: 'खेल 2: पासवर्ड बिल्डर',
    desc: 'मज़बूत अभ्यास पासवर्ड बनाने के लिए काल्पनिक शब्द, नंबर और चिह्न चुनें! (अपना असली पासवर्ड कभी न डालें।)',
    step1: '1. दो मज़ेदार शब्द चुनें:',
    step2: '2. एक संख्या चुनें:',
    step3: '3. एक चिह्न चुनें:',
    preview: 'काल्पनिक अभ्यास पासवर्ड:',
    emptyPreview: 'पासवर्ड बनाने के लिए ऊपर दिए विकल्प चुनें...',
    strength: 'पासवर्ड की मज़बूती',
    weak: 'कमज़ोर — और शब्द, नंबर और चिह्न जोड़ें!',
    medium: 'बेहतर हो रहा है — एक और शब्द या चिह्न जोड़ें!',
    strong: 'सुपर मज़बूत! बढ़िया लंबाई और अक्षरों का मेल!',
    tipsTitle: 'याद रखने योग्य सुनहरे नियम:',
    tips: [
      'लंबे पासवर्ड (12+ अक्षर) का अनुमान लगाना बहुत कठिन होता है।',
      'अपना नाम, जन्मदिन या स्कूल जैसी निजी जानकारी न डालें।',
      'पासवर्ड कभी दोस्तों या ऑनलाइन खिलाड़ियों को न बताएं।',
      'अलग-अलग खातों के लिए अलग पासवर्ड उपयोग करें।',
    ],
    clear: 'रीसेट करें',
    checkBtn: 'पासवर्ड जाँचें',
  },
  gu: {
    title: 'રમત 2: પાસવર્ડ બિલ્ડર',
    desc: 'મજબૂત પ્રેક્ટિસ પાસવર્ડ બનાવવા કાલ્પનિક શબ્દો, નંબરો અને ચિહ્નો પસંદ કરો! (તમારો અસલી પાસવર્ડ ક્યારેય લખશો નહીં.)',
    step1: '1. બે મજાના શબ્દો પસંદ કરો:',
    step2: '2. એક નંબર પસંદ કરો:',
    step3: '3. એક ચિહ્ન પસંદ કરો:',
    preview: 'કાલ્પનિક પ્રેક્ટિસ પાસવર્ડ:',
    emptyPreview: 'પાસવર્ડ બનાવવા ઉપરના વિકલ્પો પસંદ કરો...',
    strength: 'પાસવર્ડની મજબૂતી',
    weak: 'નબળો — વધુ શબ્દો, નંબર અને ચિહ્ન ઉમેરો!',
    medium: 'વધુ સારું — એક વધુ શબ્દ કે ચિહ્ન ઉમેરો!',
    strong: 'સુપર મજબૂત! સરસ લંબાઈ અને અક્ષરોનું મિશ્રણ!',
    tipsTitle: 'યાદ રાખવાના સુવર્ણ નિયમો:',
    tips: [
      'લાંબા પાસવર્ડ (12+ અક્ષરો)નું અનુમાન લગાવવું ઘણું મુશ્કેલ હોય છે.',
      'તમારું નામ, જન્મદિવસ કે શાળા જેવી અંગત વિગતો ન વાપરો.',
      'પાસવર્ડ ક્યારેય મિત્રો કે ઓનલાઇન ખેલાડીઓને કહેશો નહીં.',
      'અલગ-અલગ એકાઉન્ટ માટે અલગ પાસવર્ડ વાપરો.',
    ],
    clear: 'રીસેટ કરો',
    checkBtn: 'મારો પ્રેક્ટિસ પાસવર્ડ તપાસો',
  },
};

export default function PasswordBuilder() {
  const { language, t } = useLanguage();
  const { completeGame } = useProgress();
  const ui = LABELS[language] || LABELS.en;

  const [selectedWords, setSelectedWords] = useState([]);
  const [selectedNumber, setSelectedNumber] = useState('');
  const [selectedSymbol, setSelectedSymbol] = useState('');
  const [checked, setChecked] = useState(false);

  const toggleWord = (word) => {
    setChecked(false);
    setSelectedWords((prev) => {
      if (prev.includes(word)) return prev.filter((w) => w !== word);
      if (prev.length >= 2) return [prev[1], word];
      return [...prev, word];
    });
  };

  const builtPassword = `${selectedWords[0] || ''}${selectedSymbol}${selectedNumber}${selectedWords[1] || ''}`;

  let score = 0;
  if (builtPassword.length >= 12) score += 40;
  else if (builtPassword.length >= 7) score += 20;
  if (selectedWords.length === 2) score += 25;
  if (selectedNumber) score += 18;
  if (selectedSymbol) score += 17;

  const isStrong = score >= 90;
  const strengthLabel = isStrong ? ui.strong : score >= 50 ? ui.medium : ui.weak;

  const handleCheck = () => {
    setChecked(true);
    if (isStrong) {
      completeGame('password-builder', 2);
    }
  };

  const handleReset = () => {
    setSelectedWords([]);
    setSelectedNumber('');
    setSelectedSymbol('');
    setChecked(false);
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 10, marginBottom: 14 }}>
        <div>
          <h3 style={{ margin: '0 0 4px' }}>{ui.title}</h3>
          <p style={{ margin: 0, color: 'var(--ds-text-muted)' }}>{ui.desc}</p>
        </div>
        <button type="button" className="btn btn-secondary" onClick={handleReset}>
          <RotateCcw size={16} aria-hidden="true" />
          <span>{ui.clear}</span>
        </button>
      </div>

      <div style={{ marginBottom: 14 }}>
        <strong style={{ display: 'block', marginBottom: 8 }}>{ui.step1}</strong>
        <div className="password-chips-group">
          {passwordBuilderBlocks.words.map((w) => (
            <button
              key={w}
              type="button"
              className={`password-chip ${selectedWords.includes(w) ? 'selected' : ''}`}
              onClick={() => toggleWord(w)}
            >
              {w}
            </button>
          ))}
        </div>

        <strong style={{ display: 'block', marginBottom: 8 }}>{ui.step2}</strong>
        <div className="password-chips-group">
          {passwordBuilderBlocks.numbers.map((n) => (
            <button
              key={n}
              type="button"
              className={`password-chip ${selectedNumber === n ? 'selected' : ''}`}
              onClick={() => {
                setChecked(false);
                setSelectedNumber((prev) => (prev === n ? '' : n));
              }}
            >
              {n}
            </button>
          ))}
        </div>

        <strong style={{ display: 'block', marginBottom: 8 }}>{ui.step3}</strong>
        <div className="password-chips-group">
          {passwordBuilderBlocks.symbols.map((sym) => (
            <button
              key={sym}
              type="button"
              className={`password-chip ${selectedSymbol === sym ? 'selected' : ''}`}
              onClick={() => {
                setChecked(false);
                setSelectedSymbol((prev) => (prev === sym ? '' : sym));
              }}
            >
              {sym}
            </button>
          ))}
        </div>
      </div>

      <div>
        <strong>{ui.preview}</strong>
        <div className="password-preview-box" aria-live="polite">
          {builtPassword || ui.emptyPreview}
        </div>
      </div>

      <ProgressBar value={score} max={100} label={ui.strength} />
      <p style={{ fontWeight: 700, marginTop: 8, color: isStrong ? '#15803d' : '#b45309' }}>
        {isStrong ? (
          <CheckCircle2 size={17} style={{ display: 'inline', verticalAlign: 'middle', marginRight: 6 }} aria-hidden="true" />
        ) : (
          <AlertCircle size={17} style={{ display: 'inline', verticalAlign: 'middle', marginRight: 6 }} aria-hidden="true" />
        )}
        {strengthLabel}
      </p>

      <button
        type="button"
        className="btn btn-primary"
        onClick={handleCheck}
        disabled={!builtPassword}
      >
        <KeyRound size={17} aria-hidden="true" />
        <span>{ui.checkBtn}</span>
      </button>

      {checked && (
        <GameFeedback
          type={isStrong ? 'success' : 'info'}
          title={isStrong ? t('kids.gamesSection.gameCompletedMsg') : ui.strength}
          explanation={strengthLabel}
        />
      )}

      <div
        style={{
          marginTop: 20,
          background: '#f8fafc',
          border: '1.5px solid var(--ds-border)',
          borderRadius: 14,
          padding: 16,
        }}
      >
        <strong style={{ display: 'block', marginBottom: 8 }}>{ui.tipsTitle}</strong>
        <ul className="lesson-list">
          {ui.tips.map((tip, i) => (
            <li key={i}>{tip}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}
