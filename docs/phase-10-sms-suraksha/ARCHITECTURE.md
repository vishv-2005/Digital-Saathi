# Phase 10 Architecture — SMS Suraksha

## Directory Layout
```text
src/features/cyber-safety/sms-checker/
├── engine/
│   ├── constants.js          # Max length, risk levels, version, fixed official resources
│   ├── normalize.js          # Input validation, NFC normalization, obfuscation-safe cleaning
│   ├── originalRules.js      # Exact 1:1 port of Fake-SMS-Detection-System rules (parity-tested)
│   ├── urlAnalyzer.js        # Local, offline, safe URL structural analysis (never fetches)
│   ├── multilingualRules.js  # Extended EN/HI/GU/Hinglish/Gujlish + context-aware rules
│   ├── analyzeSms.js         # Main deterministic pipeline & explainable risk classifier
│   └── index.js              # Pure JS public engine export
├── data/
│   ├── sampleMessages.js     # Synthetic educational SMS examples (en, hi, gu; safe & scam)
│   └── smsTranslations.js    # Complete EN / HI / GU UI & indicator translations
├── components/
│   └── SmsChecker.jsx        # Accessible, multilingual, voice-enabled reusable UI
├── tests/
│   ├── parity.test.js        # Python vs JS parity fixtures
│   ├── engine.test.js        # Unit, boundary, multilingual, false-positive, URL & perf tests
│   └── security.test.js      # XSS, ReDoS, privacy & static grep boundary tests
└── index.js                  # Feature barrel export
```

And canonical page route:
- `src/pages/SmsSuraksha.jsx` mounted at `/cyber-safety/sms-checker` in `src/App.jsx`.

## Public Engine Contract
```javascript
analyzeSms({ message, locale = 'en' })
```
Returns:
```javascript
{
  engineVersion: '1.0.0',
  riskLevel: 'low' | 'medium' | 'high' | 'unknown',
  riskLabelKey: 'sms.risk.low' | 'sms.risk.medium' | 'sms.risk.high' | 'sms.risk.unknown',
  categories: string[],
  indicators: [
    {
      ruleId: string,
      source: 'original' | 'extended' | 'url',
      type: string,
      severity: 'low' | 'medium' | 'high',
      messageKey: string
    }
  ],
  recommendationKeys: string[],
  disclaimerKey: 'sms.disclaimer',
  analysisStatus: 'completed' | 'invalid_input' | 'too_long',
  errorKey: string | null,
  urlSummary: {
    count: number,
    hasSuspiciousUrl: boolean,
    malformedCount: number
  }
}
```
Note: Raw SMS text is **never** returned in `analyzeSms()` output, **never** logged, **never** persisted, and **never** sent over the network.
