import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, MessageCircle } from 'lucide-react';
import { useLanguage } from '../../hooks/useLanguage';

const practiceCopy = {
  en: {
    title: 'Make a message easier to read',
    instruction: 'Choose a text size and see the message change on this practice phone.',
    sizes: ['Standard', 'Larger', 'Largest'], sizeLabel: 'Message text size',
    sender: 'Family message', message: 'Tea at our place on Sunday? Come at four. I’ll put the kettle on.',
    next: 'Open the practice phone',
  },
  hi: {
    title: 'संदेश को पढ़ना आसान बनाएँ',
    instruction: 'अक्षरों का आकार चुनें और देखें कि इस अभ्यास वाले फ़ोन पर संदेश कैसे बदलता है।',
    sizes: ['सामान्य', 'बड़े', 'सबसे बड़े'], sizeLabel: 'संदेश के अक्षरों का आकार',
    sender: 'परिवार का संदेश', message: 'रविवार को हमारे घर चाय पीने आएँगे? चार बजे आइए। मैं चाय बना लूँगी।',
    next: 'अभ्यास वाला फ़ोन खोलें',
  },
  gu: {
    title: 'સંદેશ વાંચવાનું સરળ બનાવો',
    instruction: 'અક્ષરનું કદ પસંદ કરો અને જુઓ કે આ પ્રેક્ટિસ ફોન પર સંદેશ કેવી રીતે બદલાય છે.',
    sizes: ['સામાન્ય', 'મોટા', 'સૌથી મોટા'], sizeLabel: 'સંદેશના અક્ષરનું કદ',
    sender: 'પરિવારનો સંદેશ', message: 'રવિવારે અમારા ઘરે ચા પીવા આવશો? ચાર વાગ્યે આવજો. હું ચા મૂકીશ.',
    next: 'પ્રેક્ટિસ માટેનો ફોન ખોલો',
  },
};

export default function PhoneReadingPractice() {
  const { language } = useLanguage();
  const copy = practiceCopy[language];
  const [size, setSize] = useState(0);
  return (
    <section className="reading-practice" aria-labelledby="reading-title">
      <div>
        <h2 id="reading-title">{copy.title}</h2>
        <p>{copy.instruction}</p>
        <fieldset>
          <legend>{copy.sizeLabel}</legend>
          <div className="reading-sizes">{copy.sizes.map((label, index) => (
            <label key={index}>
              <input type="radio" name="practice-text-size" checked={size === index} onChange={() => setSize(index)} />
              {label}
            </label>
          ))}</div>
        </fieldset>
      </div>
      <div className="reading-screen">
        <div><MessageCircle size={22} aria-hidden="true" />{copy.sender}</div>
        <p data-size={size}>{copy.message}</p>
      </div>
      <Link className="reading-open" to="?activity=smartphone">{copy.next}<ArrowRight size={20} aria-hidden="true" /></Link>
    </section>
  );
}
