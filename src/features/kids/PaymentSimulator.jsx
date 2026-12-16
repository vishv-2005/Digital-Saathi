import React, { useState } from 'react';
import { Wallet, QrCode, ShieldCheck, AlertTriangle, RotateCcw, CheckCircle2 } from 'lucide-react';
import { useLanguage } from '../../hooks/useLanguage';
import { useProgress } from '../../hooks/useProgress';
import GameFeedback from '../../components/GameFeedback';

const PAYMENT_CONTENT = {
  en: {
    badge: 'Educational Simulation Only — No Real Money, Bank, or PIN Used',
    title: 'Digital Payment Awareness Simulator',
    subtitle: 'Understand how fictional UPI-style payments and QR codes work, and learn when to stop a risky payment.',
    profileName: 'Aarav Demo (Student Profile)',
    upiId: 'aarav.demo@shaathi',
    balanceLabel: 'Simulated Balance',
    selectScenario: 'Choose a Fictional Payment Scenario',
    confirmSafe: 'Verify & Simulate Safe Payment',
    refuseSuspicious: 'Stop & Refuse Risky Request',
    resetBtn: 'Reset Demo Balance',
    safetyRule:
      'Golden Safety Rule: You NEVER enter a UPI PIN or scan a QR code to RECEIVE money. Only trusted adults should handle real payments.',
    scenarios: [
      {
        id: 'bookstore',
        merchant: 'Vidya School Bookstore',
        upi: 'vidyabooks@shaathi',
        amount: 120,
        type: 'pay',
        isSafe: true,
        desc: 'Buying a ₹120 notebook at the school counter with your parent.',
        explanation:
          'Safe! You verified the shop name ("Vidya School Bookstore") and exact amount (₹120) before confirming.',
      },
      {
        id: 'prize-qr',
        merchant: 'Unknown Caller — "Prize Refund QR"',
        upi: 'claim-refund99@unknown',
        amount: 500,
        type: 'receive-trick',
        isSafe: false,
        desc: 'A stranger says: "Scan this QR code and confirm to RECEIVE ₹500 prize money."',
        explanation:
          'Blocked for Safety! Scanning a payment QR code and confirming sends money OUT of your account — it never brings money in!',
      },
      {
        id: 'canteen',
        merchant: 'School Canteen Counter',
        upi: 'schoolcanteen@shaathi',
        amount: 50,
        type: 'pay',
        isSafe: true,
        desc: 'Paying ₹50 for snacks after checking the verified canteen QR board.',
        explanation:
          'Safe! The QR code belongs to the verified school canteen and the amount matches your bill.',
      },
    ],
  },
  hi: {
    badge: 'केवल शैक्षिक सिमुलेशन — कोई असली पैसा, बैंक या पिन उपयोग नहीं होता',
    title: 'डिजिटल भुगतान जागरूकता सिमुलेटर',
    subtitle: 'समझें कि काल्पनिक UPI-शैली के भुगतान और QR कोड कैसे काम करते हैं, और जोखिम भरे भुगतान को कब रोकना है।',
    profileName: 'आरव डेमो (छात्र प्रोफ़ाइल)',
    upiId: 'aarav.demo@shaathi',
    balanceLabel: 'सिमुलेटेड बैलेंस',
    selectScenario: 'एक काल्पनिक भुगतान परिस्थिति चुनें',
    confirmSafe: 'सत्यापित करें और सुरक्षित भुगतान सिमुलेट करें',
    refuseSuspicious: 'जोखिम भरा अनुरोध रोकें और मना करें',
    resetBtn: 'डेमो बैलेंस रीसेट करें',
    safetyRule:
      'सुनहरा सुरक्षा नियम: पैसे प्राप्त करने के लिए कभी भी UPI पिन नहीं डालना होता और न ही QR कोड स्कैन करना होता है।',
    scenarios: [
      {
        id: 'bookstore',
        merchant: 'विद्या स्कूल बुकस्टोर',
        upi: 'vidyabooks@shaathi',
        amount: 120,
        type: 'pay',
        isSafe: true,
        desc: 'माता-पिता के साथ स्कूल काउंटर पर ₹120 की नोटबुक खरीदना।',
        explanation:
          'सुरक्षित! आपने पुष्टि करने से पहले दुकान का नाम और सही राशि (₹120) जांच ली।',
      },
      {
        id: 'prize-qr',
        merchant: 'अनजान कॉलर — "इनाम रिफंड QR"',
        upi: 'claim-refund99@unknown',
        amount: 500,
        type: 'receive-trick',
        isSafe: false,
        desc: 'कोई अजनबी कहता है: "₹500 इनाम पाने के लिए यह QR कोड स्कैन करें।"',
        explanation:
          'सुरक्षा के लिए रोका गया! भुगतान QR कोड स्कैन करने से पैसे खाते से बाहर जाते हैं — अंदर नहीं आते!',
      },
      {
        id: 'canteen',
        merchant: 'स्कूल कैंटीन काउंटर',
        upi: 'schoolcanteen@shaathi',
        amount: 50,
        type: 'pay',
        isSafe: true,
        desc: 'सत्यापित कैंटीन QR बोर्ड जांचने के बाद ₹50 का भुगतान।',
        explanation:
          'सुरक्षित! QR कोड सत्यापित स्कूल कैंटीन का है और राशि आपके बिल से मेल खाती है।',
      },
    ],
  },
  gu: {
    badge: 'માત્ર શૈક્ષણિક સિમ્યુલેશન — કોઈ અસલી પૈસા, બેંક કે પિન વપરાતો નથી',
    title: 'ડિજિટલ ચુકવણી જાગૃતિ સિમ્યુલેટર',
    subtitle: 'સમજો કે કાલ્પનિક UPI-શૈલીની ચુકવણી અને QR કોડ કેવી રીતે કામ કરે છે, અને જોખમી ચુકવણી ક્યારે અટકાવવી.',
    profileName: 'આરવ ડેમો (વિદ્યાર્થી પ્રોફાઇલ)',
    upiId: 'aarav.demo@shaathi',
    balanceLabel: 'સિમ્યુલેટેડ બેલેન્સ',
    selectScenario: 'એક કાલ્પનિક ચુકવણી પરિસ્થિતિ પસંદ કરો',
    confirmSafe: 'ચકાસો અને સુરક્ષિત ચુકવણી સિમ્યુલેટ કરો',
    refuseSuspicious: 'જોખમી વિનંતી અટકાવો અને ના પાડો',
    resetBtn: 'ડેમો બેલેન્સ રીસેટ કરો',
    safetyRule:
      'સુવર્ણ સુરક્ષા નિયમ: પૈસા મેળવવા માટે ક્યારેય UPI પિન નાખવો પડતો નથી કે QR કોડ સ્કેન કરવો પડતો નથી.',
    scenarios: [
      {
        id: 'bookstore',
        merchant: 'વિદ્યા સ્કૂલ બુકસ્ટોર',
        upi: 'vidyabooks@shaathi',
        amount: 120,
        type: 'pay',
        isSafe: true,
        desc: 'માતા-પિતા સાથે શાળાના કાઉન્ટર પર ₹120 ની નોટબુક ખરીદવી.',
        explanation:
          'સુરક્ષિત! તમે પુષ્ટિ કરતા પહેલા દુકાનનું નામ અને ચોક્કસ રકમ (₹120) તપાસી લીધી.',
      },
      {
        id: 'prize-qr',
        merchant: 'અજાણ્યો કોલર — "ઈનામ રિફંડ QR"',
        upi: 'claim-refund99@unknown',
        amount: 500,
        type: 'receive-trick',
        isSafe: false,
        desc: 'કોઈ અજાણ્યો વ્યક્તિ કહે છે: "₹500 ઈનામ મેળવવા માટે આ QR કોડ સ્કેન કરો."',
        explanation:
          'સુરક્ષા માટે અટકાવ્યું! ચુકવણી QR કોડ સ્કેન કરવાથી પૈસા ખાતામાંથી બહાર જાય છે — અંદર આવતા નથી!',
      },
      {
        id: 'canteen',
        merchant: 'સ્કૂલ કેન્ટીન કાઉન્ટર',
        upi: 'schoolcanteen@shaathi',
        amount: 50,
        type: 'pay',
        isSafe: true,
        desc: 'ચકાસાયેલ કેન્ટીન QR બોર્ડ તપાસ્યા પછી ₹50 ની ચુકવણી.',
        explanation:
          'સુરક્ષિત! QR કોડ ચકાસાયેલ સ્કૂલ કેન્ટીનનો છે અને રકમ તમારા બિલ સાથે મેળ ખાય છે.',
      },
    ],
  },
};

export default function PaymentSimulator() {
  const { language } = useLanguage();
  const { completeGame } = useProgress();
  const content = PAYMENT_CONTENT[language] || PAYMENT_CONTENT.en;

  const [balance, setBalance] = useState(1500);
  const [selectedId, setSelectedId] = useState(content.scenarios[0].id);
  const [result, setResult] = useState(null);
  const [completedCount, setCompletedCount] = useState(0);

  const activeScenario =
    content.scenarios.find((s) => s.id === selectedId) || content.scenarios[0];

  const handleAction = (userChoseSafePay) => {
    const isCorrectDecision =
      (activeScenario.isSafe && userChoseSafePay) ||
      (!activeScenario.isSafe && !userChoseSafePay);

    if (activeScenario.isSafe && userChoseSafePay) {
      setBalance((b) => Math.max(0, b - activeScenario.amount));
    }

    setResult({
      ok: isCorrectDecision,
      title: isCorrectDecision ? 'Smart Decision!' : 'Watch Out!',
      explanation: activeScenario.explanation,
    });

    if (isCorrectDecision) {
      const next = completedCount + 1;
      setCompletedCount(next);
      if (next >= 2) {
        completeGame('payment-simulator', 2, content.title);
      }
    }
  };

  return (
    <div className="sim-shell">
      <div style={{ marginBottom: 14 }}>
        <span className="section-badge" style={{ background: '#fef3c7', color: '#92400e', marginBottom: 8 }}>
          <AlertTriangle size={14} aria-hidden="true" />
          {content.badge}
        </span>
        <h3 style={{ margin: '0 0 4px', display: 'flex', alignItems: 'center', gap: 8 }}>
          <Wallet size={22} color="#0f766e" aria-hidden="true" />
          {content.title}
        </h3>
        <p style={{ margin: 0, color: 'var(--ds-text-muted)', fontSize: '0.94rem' }}>
          {content.subtitle}
        </p>
      </div>

      <div className="payment-demo-grid">
        <div className="payment-wallet-card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8 }}>
            <div>
              <strong style={{ display: 'block', fontSize: '1.05rem' }}>{content.profileName}</strong>
              <span style={{ fontSize: '0.86rem', color: '#bae6fd' }}>UPI ID: {content.upiId}</span>
            </div>
            <div style={{ textAlign: 'right' }}>
              <span style={{ display: 'block', fontSize: '0.8rem', color: '#bae6fd' }}>{content.balanceLabel}</span>
              <strong style={{ fontSize: '1.45rem', color: '#fde047' }}>₹{balance}</strong>
            </div>
          </div>

          <div style={{ marginTop: 14, padding: 12, borderRadius: 12, background: 'rgba(255,255,255,0.1)', fontSize: '0.88rem' }}>
            <ShieldCheck size={16} style={{ display: 'inline', verticalAlign: 'middle', marginRight: 6 }} aria-hidden="true" />
            {content.safetyRule}
          </div>

          <button
            type="button"
            className="btn btn-secondary"
            style={{ marginTop: 12, padding: '7px 12px', fontSize: '0.85rem' }}
            onClick={() => {
              setBalance(1500);
              setResult(null);
            }}
          >
            <RotateCcw size={14} aria-hidden="true" />
            <span>{content.resetBtn}</span>
          </button>
        </div>

        <div className="lesson-detail-card" style={{ padding: 18 }}>
          <strong style={{ display: 'block', marginBottom: 10 }}>{content.selectScenario}:</strong>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 14 }}>
            {content.scenarios.map((sc) => (
              <button
                key={sc.id}
                type="button"
                className={`a11y-btn ${selectedId === sc.id ? 'active' : ''}`}
                onClick={() => {
                  setSelectedId(sc.id);
                  setResult(null);
                }}
              >
                {sc.merchant}
              </button>
            ))}
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 14, padding: 14, borderRadius: 14, background: '#f8fafc', border: '1.5px solid var(--ds-border)', marginBottom: 14 }}>
            <div style={{ width: 56, height: 56, borderRadius: 12, background: '#ffffff', border: '1.5px solid #cbd5e1', display: 'grid', placeItems: 'center', flexShrink: 0 }}>
              <QrCode size={32} color="#0f172a" aria-hidden="true" />
            </div>
            <div>
              <strong style={{ display: 'block' }}>{activeScenario.merchant}</strong>
              <span style={{ fontSize: '0.84rem', color: 'var(--ds-text-muted)' }}>
                {activeScenario.upi} • ₹{activeScenario.amount}
              </span>
              <p style={{ margin: '4px 0 0', fontSize: '0.92rem' }}>{activeScenario.desc}</p>
            </div>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => handleAction(true)}
            >
              <CheckCircle2 size={16} aria-hidden="true" />
              <span>{content.confirmSafe}</span>
            </button>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => handleAction(false)}
            >
              <AlertTriangle size={16} aria-hidden="true" />
              <span>{content.refuseSuspicious}</span>
            </button>
          </div>

          {result && (
            <GameFeedback
              type={result.ok ? 'success' : 'danger'}
              title={result.title}
              explanation={result.explanation}
            />
          )}
        </div>
      </div>
    </div>
  );
}
