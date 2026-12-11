import React, { useState } from 'react';
import { Compass, Lock, CheckCircle2, Trophy, Star } from 'lucide-react';
import { useLanguage } from '../../hooks/useLanguage';
import { useProgress } from '../../hooks/useProgress';
import GameFeedback from '../../components/GameFeedback';

const ADVENTURE_CONTENT = {
  en: {
    title: 'Digital Safety Adventure (6 Sequential Missions)',
    subtitle: 'Complete each story mission with Cyber Buddy to unlock the next stage and earn stars!',
    lockedLabel: 'Complete previous mission to unlock',
    objectiveLabel: 'Mission Objective',
    rewardLabel: 'Reward: +2 Stars & Mission Badge',
    missions: [
      {
        id: 1,
        title: 'Mission 1: Explore the Digital World',
        story: 'Cyber Buddy invites you to the Digital Town Library! Before entering, you see two doors: one has a verified school sign, and the other is a flashing pop-up offering free prizes.',
        objective: 'Choose safe, trusted educational websites.',
        question: 'Which door should you open for your science project?',
        options: [
          'The verified school library website (https://)',
          'The flashing "Win a Free Tablet!" pop-up',
        ],
        correctIndex: 0,
        explanation: 'Trusted educational websites keep your device safe and give accurate information.',
      },
      {
        id: 2,
        title: 'Mission 2: Protect Personal Information',
        story: 'A new online quiz asks for your home address, phone number, and a photo in your school uniform before showing your score.',
        objective: 'Keep personal details private.',
        question: 'What is the safest action?',
        options: [
          'Close the quiz and never share home or school details',
          'Type your real address so you can see the score',
        ],
        correctIndex: 0,
        explanation: 'Fun quizzes never need your home address, phone number, or school uniform photos.',
      },
      {
        id: 3,
        title: 'Mission 3: Become a Password Expert',
        story: 'You need a strong lock for your learning account. Cyber Buddy shows you two keys.',
        objective: 'Pick a strong, hard-to-guess password.',
        question: 'Which key is stronger?',
        options: [
          '12345678',
          'Tiger#Star94!',
        ],
        correctIndex: 1,
        explanation: '"Tiger#Star94!" mixes letters, numbers, and symbols so others cannot guess it.',
      },
      {
        id: 4,
        title: 'Mission 4: Identify Suspicious Messages',
        story: 'A message pops up saying: "Your account will be deleted in 5 minutes! Click here and send your OTP."',
        objective: 'Spot fake urgency and never share OTPs.',
        question: 'How should you respond?',
        options: [
          'Do not click, do not send any OTP, and tell a parent',
          'Reply quickly with the OTP to save the account',
        ],
        correctIndex: 0,
        explanation: 'Fake urgency is a classic scam trick. Never share OTPs or click unknown links.',
      },
      {
        id: 5,
        title: 'Mission 5: Respond to Cyberbullying',
        story: 'Someone in a group chat writes unkind words about a classmate and asks others to join in.',
        objective: 'Stand up safely and get adult help.',
        question: 'What does a Cyber Hero do?',
        options: [
          'Do not join in, save evidence, block/report, and tell a trusted adult',
          'Write mean replies back to them',
        ],
        correctIndex: 0,
        explanation: 'Refusing to join in, blocking/reporting, and telling a trusted adult stops bullying safely.',
      },
      {
        id: 6,
        title: 'Mission 6: Become a Responsible Digital Citizen',
        story: 'You have reached the final gate of Digital Town! You see an amazing video online that sounds unbelievable.',
        objective: 'Verify information and spread kindness online.',
        question: 'What should you do before sharing surprising news?',
        options: [
          'Check if it is true with a trusted adult or reliable source first',
          'Forward it immediately to every group',
        ],
        correctIndex: 0,
        explanation: 'Verifying facts before sharing prevents rumours and makes the internet kinder and safer!',
      },
    ],
  },
  hi: {
    title: 'डिजिटल सुरक्षा साहसिक यात्रा (6 क्रमिक मिशन)',
    subtitle: 'अगला चरण अनलॉक करने और सितारे जीतने के लिए साइबर बडी के साथ प्रत्येक कहानी मिशन पूरा करें!',
    lockedLabel: 'अनलॉक करने के लिए पिछला मिशन पूरा करें',
    objectiveLabel: 'मिशन का उद्देश्य',
    rewardLabel: 'इनाम: +2 सितारे और मिशन बैज',
    missions: [
      {
        id: 1,
        title: 'मिशन 1: डिजिटल दुनिया की खोज',
        story: 'साइबर बडी आपको डिजिटल टाउन लाइब्रेरी में आमंत्रित करता है! दो दरवाजे हैं: एक पर सत्यापित स्कूल का चिह्न है, और दूसरे पर मुफ्त इनाम का चमकता पॉप-अप है।',
        objective: 'सुरक्षित और भरोसेमंद शैक्षिक वेबसाइट चुनें।',
        question: 'विज्ञान प्रोजेक्ट के लिए आपको कौन सा दरवाजा खोलना चाहिए?',
        options: [
          'सत्यापित स्कूल लाइब्रेरी वेबसाइट (https://)',
          'चमकता हुआ "मुफ्त टैबलेट जीतें!" पॉप-अप',
        ],
        correctIndex: 0,
        explanation: 'भरोसेमंद शैक्षिक वेबसाइटें आपके डिवाइस को सुरक्षित रखती हैं और सही जानकारी देती हैं।',
      },
      {
        id: 2,
        title: 'मिशन 2: व्यक्तिगत जानकारी की सुरक्षा',
        story: 'एक ऑनलाइन क्विज़ स्कोर दिखाने से पहले आपका घर का पता, फोन नंबर और स्कूल यूनिफ़ॉर्म की फोटो मांगता है।',
        objective: 'व्यक्तिगत विवरण निजी रखें।',
        question: 'सबसे सुरक्षित कदम क्या है?',
        options: [
          'क्विज़ बंद करें और घर या स्कूल का विवरण कभी साझा न करें',
          'स्कोर देखने के लिए अपना असली पता लिख दें',
        ],
        correctIndex: 0,
        explanation: 'किसी भी क्विज़ को आपके घर के पते या स्कूल यूनिफ़ॉर्म फोटो की जरूरत नहीं होती।',
      },
      {
        id: 3,
        title: 'मिशन 3: पासवर्ड विशेषज्ञ बनें',
        story: 'आपको अपने लर्निंग अकाउंट के लिए एक मजबूत ताला चाहिए। साइबर बडी आपको दो चाबियाँ दिखाता है।',
        objective: 'मजबूत और कठिन पासवर्ड चुनें।',
        question: 'कौन सी चाबी अधिक मजबूत है?',
        options: ['12345678', 'Tiger#Star94!'],
        correctIndex: 1,
        explanation: '"Tiger#Star94!" में अक्षर, अंक और प्रतीक हैं जिनका अनुमान लगाना कठिन है।',
      },
      {
        id: 4,
        title: 'मिशन 4: संदिग्ध संदेशों की पहचान',
        story: 'एक संदेश आता है: "आपका खाता 5 मिनट में बंद हो जाएगा! यहाँ क्लिक करें और अपना OTP भेजें।"',
        objective: 'नकली जल्दबाज़ी पहचानें और OTP कभी साझा न करें।',
        question: 'आपको क्या करना चाहिए?',
        options: [
          'क्लिक न करें, कोई OTP न भेजें और माता-पिता को बताएं',
          'खाता बचाने के लिए तुरंत OTP भेज दें',
        ],
        correctIndex: 0,
        explanation: 'नकली जल्दबाज़ी धोखाधड़ी की चाल है। कभी OTP साझा न करें।',
      },
      {
        id: 5,
        title: 'मिशन 5: साइबरबुलिंग का जवाब दें',
        story: 'ग्रुप चैट में कोई एक सहपाठी के बारे में गलत बातें लिखता है और दूसरों से भी ऐसा करने को कहता है।',
        objective: 'सुरक्षित रूप से खड़े हों और बड़ों की मदद लें।',
        question: 'एक साइबर हीरो क्या करता है?',
        options: [
          'शामिल न हों, सबूत सहेजें, ब्लॉक/रिपोर्ट करें और भरोसेमंद बड़े को बताएं',
          'उन्हें भी बुरे जवाब लिखें',
        ],
        correctIndex: 0,
        explanation: 'गलत व्यवहार में शामिल न होना और बड़ों को बताना साइबरबुलिंग को सुरक्षित रूप से रोकता है।',
      },
      {
        id: 6,
        title: 'मिशन 6: जिम्मेदार डिजिटल नागरिक बनें',
        story: 'आप डिजिटल टाउन के अंतिम द्वार पर हैं! आपको ऑनलाइन एक अविश्वसनीय वीडियो दिखता है।',
        objective: 'जानकारी की जाँच करें और ऑनलाइन दयालुता फैलाएं।',
        question: 'चौंकाने वाली खबर साझा करने से पहले क्या करें?',
        options: [
          'पहले भरोसेमंद बड़े या विश्वसनीय स्रोत से जाँच करें कि यह सच है या नहीं',
          'तुरंत हर ग्रुप में आगे भेज दें',
        ],
        correctIndex: 0,
        explanation: 'साझा करने से पहले तथ्यों की जाँच करने से अफवाहें रुकती हैं!',
      },
    ],
  },
  gu: {
    title: 'ડિજિટલ સુરક્ષા સાહસ યાત્રા (6 ક્રમિક મિશન)',
    subtitle: 'આગળનું સ્તર અનલોક કરવા અને સ્ટાર્સ જીતવા સાયબર બડી સાથે દરેક વાર્તા મિશન પૂર્ણ કરો!',
    lockedLabel: 'અનલોક કરવા માટે અગાઉનું મિશન પૂર્ણ કરો',
    objectiveLabel: 'મિશનનો ઉદ્દેશ્ય',
    rewardLabel: 'ઈનામ: +2 સ્ટાર્સ અને મિશન બેજ',
    missions: [
      {
        id: 1,
        title: 'મિશન 1: ડિજિટલ દુનિયાની શોધ',
        story: 'સાયબર બડી તમને ડિજિટલ ટાઉન લાઇબ્રેરીમાં આમંત્રણ આપે છે! બે દરવાજા છે: એક પર ચકાસાયેલ શાળાનું ચિહ્ન છે અને બીજા પર મફત ઈનામનું પોપ-અપ છે.',
        objective: 'સુરક્ષિત અને વિશ્વાસુ શૈક્ષણિક વેબસાઇટ પસંદ કરો.',
        question: 'વિજ્ઞાન પ્રોજેક્ટ માટે તમારે કયો દરવાજો ખોલવો જોઈએ?',
        options: [
          'ચકાસાયેલ શાળા લાઇબ્રેરી વેબસાઇટ (https://)',
          'ચમકતું "મફત ટેબલેટ જીતો!" પોપ-અપ',
        ],
        correctIndex: 0,
        explanation: 'વિશ્વાસુ શૈક્ષણિક વેબસાઇટ્સ તમારા ડિવાઇસને સુરક્ષિત રાખે છે.',
      },
      {
        id: 2,
        title: 'મિશન 2: અંગત માહિતીની સુરક્ષા',
        story: 'એક ઓનલાઇન ક્વિઝ સ્કોર બતાવતા પહેલા તમારા ઘરનું સરનામું, ફોન નંબર અને શાળાના યુનિફોર્મનો ફોટો માંગે છે.',
        objective: 'અંગત વિગતો ખાનગી રાખો.',
        question: 'સૌથી સુરક્ષિત પગલું શું છે?',
        options: [
          'ક્વિઝ બંધ કરો અને ઘર કે શાળાની વિગતો ક્યારેય શેર ન કરો',
          'સ્કોર જોવા માટે તમારું સાચું સરનામું લખી દો',
        ],
        correctIndex: 0,
        explanation: 'કોઈપણ ક્વિઝને તમારા ઘરના સરનામા કે શાળાના યુનિફોર્મના ફોટાની જરૂર હોતી નથી.',
      },
      {
        id: 3,
        title: 'મિશન 3: પાસવર્ડ નિષ્ણાત બનો',
        story: 'તમારે તમારા લર્નિંગ એકાઉન્ટ માટે મજબૂત તાળું જોઈએ છે. સાયબર બડી તમને બે ચાવીઓ બતાવે છે.',
        objective: 'મજબૂત અને અનુમાન ન લગાવી શકાય તેવો પાસવર્ડ પસંદ કરો.',
        question: 'કઈ ચાવી વધુ મજબૂત છે?',
        options: ['12345678', 'Tiger#Star94!'],
        correctIndex: 1,
        explanation: '"Tiger#Star94!" માં અક્ષરો, અંકો અને ચિહ્નો છે જેનું અનુમાન લગાવવું મુશ્કેલ છે.',
      },
      {
        id: 4,
        title: 'મિશન 4: શંકાસ્પદ સંદેશાઓની ઓળખ',
        story: 'એક સંદેશ આવે છે: "તમારું એકાઉન્ટ 5 મિનિટમાં બંધ થઈ જશે! અહીં ક્લિક કરો અને તમારો OTP મોકલો."',
        objective: 'નકલી ઉતાવળ ઓળખો અને OTP ક્યારેય શેર ન કરો.',
        question: 'તમારે કેવી રીતે જવાબ આપવો જોઈએ?',
        options: [
          'ક્લિક ન કરો, કોઈ OTP ન મોકલો અને માતા-પિતાને જણાવો',
          'એકાઉન્ટ બચાવવા તરત OTP મોકલી દો',
        ],
        correctIndex: 0,
        explanation: 'નકલી ઉતાવળ એ છેતરપિંડીની યુક્તિ છે. ક્યારેય OTP શેર ન કરો.',
      },
      {
        id: 5,
        title: 'મિશન 5: સાયબરબુલિંગનો જવાબ આપો',
        story: 'ગ્રુપ ચેટમાં કોઈ સહપાઠી વિશે ખરાબ શબ્દો લખે છે અને બીજાને પણ જોડાવા કહે છે.',
        objective: 'સુરક્ષિત રીતે ઊભા રહો અને વડીલની મદદ લો.',
        question: 'સાયબર હીરો શું કરે છે?',
        options: [
          'જોડાશો નહીં, પુરાવા સાચવો, બ્લોક/રિપોર્ટ કરો અને વિશ્વાસુ વડીલને જણાવો',
          'સામે ખરાબ જવાબો લખો',
        ],
        correctIndex: 0,
        explanation: 'ખરાબ વર્તનમાં ન જોડાવું અને વડીલને જણાવવું સાયબરબુલિંગને સુરક્ષિત રીતે અટકાવે છે.',
      },
      {
        id: 6,
        title: 'મિશન 6: જવાબદાર ડિજિટલ નાગરિક બનો',
        story: 'તમે ડિજિટલ ટાઉનના અંતિમ દરવાજે પહોંચી ગયા છો! તમને ઓનલાઇન એક અવિશ્વસનીય વીડિયો દેખાય છે.',
        objective: 'માહિતીની ચકાસણી કરો અને ઓનલાઇન દયાળુતા ફેલાવો.',
        question: 'ચોંકાવનારા સમાચાર શેર કરતા પહેલા શું કરવું જોઈએ?',
        options: [
          'પહેલા વિશ્વાસુ વડીલ કે વિશ્વસનીય સ્ત્રોત પાસેથી તપાસો કે તે સાચું છે કે નહીં',
          'તરત જ દરેક ગ્રુપમાં ફોરવર્ડ કરી દો',
        ],
        correctIndex: 0,
        explanation: 'શેર કરતા પહેલા હકીકતો તપાસવાથી અફવાઓ અટકે છે!',
      },
    ],
  },
};

export default function DigitalSafetyAdventure() {
  const { language } = useLanguage();
  const { progress, completeMission } = useProgress();
  const content = ADVENTURE_CONTENT[language] || ADVENTURE_CONTENT.en;

  const [activeMissionIdx, setActiveMissionIdx] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);

  const completedMissions = progress.completedMissions || [];
  const mission = content.missions[activeMissionIdx];
  const isAnswered = selectedOption !== null;
  const isCorrect = selectedOption === mission.correctIndex;

  const isUnlocked = (idx) => {
    if (idx === 0) return true;
    const prevId = content.missions[idx - 1].id;
    return completedMissions.includes(prevId);
  };

  const handleSelectOption = (idx) => {
    setSelectedOption(idx);
    if (idx === mission.correctIndex) {
      completeMission(mission.id, mission.title);
    }
  };

  return (
    <div className="sim-shell">
      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 10, marginBottom: 14 }}>
        <div>
          <h3 style={{ margin: '0 0 4px', display: 'flex', alignItems: 'center', gap: 8 }}>
            <Compass size={22} color="#0284c7" aria-hidden="true" />
            {content.title}
          </h3>
          <p style={{ margin: 0, color: 'var(--ds-text-muted)', fontSize: '0.94rem' }}>{content.subtitle}</p>
        </div>
        <span className="section-badge" style={{ marginBottom: 0 }}>
          <Trophy size={14} aria-hidden="true" />
          {completedMissions.length} / {content.missions.length}
        </span>
      </div>

      <div className="adventure-map-grid">
        {content.missions.map((m, idx) => {
          const unlocked = isUnlocked(idx);
          const done = completedMissions.includes(m.id);
          const active = idx === activeMissionIdx;

          return (
            <button
              key={m.id}
              type="button"
              disabled={!unlocked}
              className={`adventure-node ${active ? 'active' : ''} ${done ? 'done' : ''}`}
              onClick={() => {
                setActiveMissionIdx(idx);
                setSelectedOption(null);
              }}
              aria-label={!unlocked ? `${m.title} (${content.lockedLabel})` : m.title}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%' }}>
                <span style={{ fontWeight: 800, fontSize: '0.84rem' }}>#{m.id}</span>
                {done ? (
                  <CheckCircle2 size={16} color="#16a34a" aria-hidden="true" />
                ) : !unlocked ? (
                  <Lock size={15} color="#94a3b8" aria-hidden="true" />
                ) : (
                  <Star size={15} color="#eab308" aria-hidden="true" />
                )}
              </div>
              <span style={{ fontSize: '0.86rem', fontWeight: 700, textAlign: 'left' }}>{m.title}</span>
            </button>
          );
        })}
      </div>

      <div className="lesson-detail-card" style={{ padding: 20, marginTop: 16 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8, marginBottom: 10 }}>
          <h4 style={{ margin: 0, fontSize: '1.2rem', color: 'var(--ds-navy)' }}>{mission.title}</h4>
          <span className="section-badge" style={{ marginBottom: 0 }}>{content.rewardLabel}</span>
        </div>

        <p style={{ margin: '0 0 12px', fontSize: '1rem' }}>{mission.story}</p>
        <p style={{ margin: '0 0 14px', fontSize: '0.92rem', color: 'var(--ds-teal)', fontWeight: 700 }}>
          {content.objectiveLabel}: {mission.objective}
        </p>

        <p style={{ fontWeight: 800, marginBottom: 10 }}>{mission.question}</p>
        <div className="option-btn-grid">
          {mission.options.map((opt, idx) => {
            let cls = 'option-choice-btn';
            if (isAnswered) {
              if (idx === selectedOption) cls += isCorrect ? ' selected-correct' : ' selected-wrong';
              else if (idx === mission.correctIndex) cls += ' selected-correct';
            }
            return (
              <button
                key={idx}
                type="button"
                className={cls}
                onClick={() => handleSelectOption(idx)}
              >
                <span>{opt}</span>
              </button>
            );
          })}
        </div>

        {isAnswered && (
          <GameFeedback
            type={isCorrect ? 'success' : 'danger'}
            title={isCorrect ? 'Mission Complete!' : 'Try the Safer Choice!'}
            explanation={mission.explanation}
          />
        )}
      </div>
    </div>
  );
}
