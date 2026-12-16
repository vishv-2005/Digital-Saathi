/**
 * Localized UI strings for Phase 3 Elderly Assessment subsystem.
 * Stored inside src/features/elderly/assessments/ to preserve shared translations.js ownership.
 * Exact key parity across en, hi, and gu is verified by tests/assessmentData.test.js.
 */

export const ASSESSMENT_TRANSLATIONS = {
  en: {
    sectionTitle: 'Personal Learning Check-In (Optional)',
    sectionSubtitle:
      'See what you already know, learn at your own pace, and compare your progress afterwards.',
    subnavLabel: 'Learning Check-In',
    reportNavLabel: 'My Report',
    storageWarningTitle: 'Browser storage is unavailable',
    storageWarningBody:
      'Your assessment is working in this tab, but browser storage could not save it. Avoid refreshing before finishing, as progress may not survive reload.',
    intro: {
      heading: 'Let’s discover what you already know.',
      body: 'This activity helps us understand which digital skills you already feel comfortable with. There is no time limit, and making mistakes is completely okay.',
      notExamNote:
        'This is not a school examination. Answer honestly — choosing “I don’t know” is always okay.',
      highlights: [
        '10 simple questions before and after learning',
        'Optional 5-question comfort check',
        'No time limit and no personal details needed',
        'Read-aloud support available on every screen',
      ],
      privacyNoticeTitle: 'Privacy & Storage Notice',
      privacyNoticeBody:
        'Your answers are saved only in this browser on this device when storage is available. Using this check-in for personal learning does not automatically enroll you in a research study or send anything to a server.',
      priorTrainingNotice:
        'Note: You have already completed some learning guides or practice labs on this device. You can still take this check-in for personal learning, and your report will note this prior training exposure.',
      statusLabels: {
        not_started: 'Not started yet',
        baseline_in_progress: 'Before-learning check-in in progress',
        baseline_completed: 'Before-learning check-in completed — ready to learn',
        training_in_progress: 'Learning in progress — ready for after-learning check-in whenever you wish',
        post_assessment_in_progress: 'After-learning check-in in progress',
        assessment_completed: 'Before and after comparison completed',
        assessment_skipped: 'Skipped for now — all learning guides remain open',
      },
      startBaselineBtn: 'Start Check-In (10 Questions)',
      resumeBaselineBtn: 'Resume Before-Learning Check-In',
      startPostBtn: 'Start After-Learning Check-In',
      resumePostBtn: 'Resume After-Learning Check-In',
      viewReportBtn: 'View My Learning Report',
      skipBtn: 'Skip & Go to Learning Guides',
      continueLearningBtn: 'Continue Learning Guides',
      reopenAfterSkipBtn: 'Take the Optional Check-In',
      partialTrainingPromptTitle: 'Friendly Learning Reminder',
      partialTrainingPromptBody:
        'You have completed {lessonsDone} of {lessonsTotal} guides and {simsDone} of {simsTotal} practice labs. You may review more guides first or continue whenever you feel ready.',
      postBlockedNote:
        'Complete the short before-learning check-in first so your report can compare your before and after progress accurately.',
    },
    runner: {
      preTitle: 'Before-Learning Check-In',
      postTitle: 'After-Learning Check-In',
      questionLabel: 'Question',
      ofLabel: 'of',
      answeredLabel: 'Answered',
      readQuestionAloud: 'Read Question & Options Aloud',
      prevBtn: 'Previous Question',
      nextBtn: 'Next Question',
      reviewBtn: 'Review Answers',
      exitToLearningBtn: 'Pause & Return to Portal',
      selectionHint: 'Choose one option below. Answers are checked after you submit.',
    },
    confidence: {
      titleBefore: 'Quick Comfort Check (Optional)',
      titleAfter: 'After-Learning Comfort Check (Optional)',
      subtitle:
        'Tell us how comfortable you feel today with each skill. You may skip any item you prefer not to answer.',
      itemLabel: 'Skill',
      skipItemBtn: 'Clear / Skip this item',
      backToQuestionsBtn: 'Back to Questions',
      continueReviewBtn: 'Continue to Review',
      speechPrefix: 'Comfort check.',
    },
    review: {
      title: 'Review Before Submitting',
      subtitle:
        'Check your answers calmly. You can tap any question below to change your choice before submitting.',
      totalQuestions: 'Total Questions',
      answeredCount: 'Answered',
      unansweredCount: 'Unanswered',
      incompleteWarning:
        'Please answer all 10 questions before submitting (you can choose “I don’t know” if unsure), or click Pause to resume later.',
      confirmCheckboxLabel:
        'I have reviewed my answers and am ready to submit this check-in.',
      submitPreBtn: 'Submit Before-Learning Check-In',
      submitPostBtn: 'Submit After-Learning Check-In',
      returnBtn: 'Back to Questions',
      goToConfidenceBtn: 'Update Comfort Check',
      questionStatusAnswered: 'Answered',
      questionStatusUnanswered: 'Unanswered',
      baselineSubmittedTitle: 'Before-learning check-in saved!',
      baselineSubmittedBody:
        'Thank you! Now explore the Step-by-Step Guides and Safe Practice Lab at your own pace. Come back for the after-learning check-in whenever you feel ready.',
      baselineRecordedInMemoryTitle: 'Before-learning check-in recorded for this tab!',
      baselineRecordedInMemoryBody:
        'Thank you! Browser storage could not save this result, so keep this tab open while you explore the guides and return for the after-learning check-in.',
      goToGuidesBtn: 'Open Step-by-Step Guides',
      goToPracticeBtn: 'Open Safe Practice Lab',
    },
    report: {
      title: 'My Personal Learning Report',
      subtitle:
        'A calm summary of your before and after check-ins, comfort ratings, and helpful guides to revisit.',
      printBtn: 'Print Report',
      printHeaderTitle: 'Digital Shaathi (KHJ227) — Elderly Portal Learning Summary',
      printHeaderMeta: 'Assessment Version',
      noPersonalDetailsNote: 'No personal names or private details are collected or printed.',
      emptyTitle: 'No check-in results yet',
      emptyBody:
        'Your personal report will appear here once you complete the before-learning check-in.',
      baselineOnlyNotice:
        'You have completed the before-learning check-in. Complete the after-learning check-in anytime to see your comparison.',
      priorTrainingBadge: 'Prior platform training detected before baseline',
      partialTrainingBadge: 'Partial training completed before post check-in',
      completeTrainingBadge: 'Full guides and practice labs completed',
      cleanBaselineBadge: 'Baseline taken before Elderly Portal training',
      missingConfidenceBadge: 'Some comfort ratings were skipped',
      overallTitle: 'Overall Knowledge Summary',
      beforeLabel: 'Before Learning',
      afterLabel: 'After Learning',
      changeLabel: 'Difference',
      correctOutOf: 'correct out of',
      percentagePointsUnit: 'percentage points',
      pendingAfterLabel: 'Not taken yet',
      domainsTitle: 'Skill Areas (2 Questions Each)',
      domainNote:
        'Each topic has 2 questions, so scores show 0%, 50%, or 100% as a helpful guide — not a final judgment.',
      domainEncouragementGood: 'Good progress in this topic.',
      domainEncouragementPractice: 'Keep practising this skill — you can improve at your own pace.',
      domainEncouragementReview: 'Review this guide again whenever you wish.',
      domains: {
        'smartphone-fundamentals': 'Smartphone Fundamentals',
        'digital-communication': 'Digital Communication',
        'internet-safety': 'Internet Safety & Misinformation',
        'digital-payments': 'UPI & Digital Banking Safety',
        'fraud-awareness': 'Fraud Awareness & Response',
      },
      confidenceTitle: 'Digital Comfort Comparison',
      confidenceSubtitle:
        'Shown separately from knowledge scores. Paired change counts only items answered both before and after.',
      confidenceBeforeAvg: 'Before Average (out of 5)',
      confidenceAfterAvg: 'After Average (out of 5)',
      confidenceMatchedItems: 'Matched items answered both times',
      confidenceChangeLabel: 'Comfort Change',
      confidenceNoMatched: 'Not enough matched before-and-after ratings yet.',
      exposureTitle: 'Learning Activities Completed',
      exposureGuides: 'Step-by-Step Guides Completed',
      exposureLabs: 'Practice Lab Simulators Completed',
      exposureBaselineSnapshot: 'Guides completed at before-learning check-in',
      exposurePostSnapshot: 'Guides completed at after-learning check-in',
      recommendationsTitle: 'Recommended Guides for Revision',
      recommendationsAllGood:
        'Great job! You answered every assessed skill safely. Revisit any guide periodically whenever you want a refresher.',
      openGuideBtn: 'Open Guide',
      explanationsTitle: 'Answer Explanations (After-Learning Review)',
      yourChoiceLabel: 'Your answer',
      safeChoiceLabel: 'Safe answer',
    },
    feedback: {
      title: 'Optional Feedback on Digital Shaathi',
      subtitle:
        'Share how this website felt for you. Stored only on this device unless your faculty coordinator uses an approved study process.',
      localOnlyNotice:
        'Note: Saving feedback stores it only in this browser — it is not sent automatically to any server.',
      submitBtn: 'Save Feedback Locally',
      skipBtn: 'No Thanks / Skip',
      savedTitle: 'Thank you! Feedback saved in this browser.',
      savedBody: 'Your feedback helps demonstrate how easy or clear the portal feels.',
      recordedInMemoryTitle: 'Thank you! Feedback recorded for this tab.',
      recordedInMemoryBody:
        'Browser storage was unavailable, so this feedback stays only in this open tab and is not saved after reload.',
    },
    reset: {
      btn: 'Reset Check-In Data',
      confirmTitle: 'Reset your Learning Check-In data?',
      confirmBody:
        'This deletes only your before/after check-ins, comfort ratings, drafts, and local feedback in this browser. Your 8 Step-by-Step Guides, Practice Lab completions, Practice Quiz score, Kids portal, and language settings will NOT be erased.',
      confirmBtn: 'Yes, Reset Check-In',
      cancelBtn: 'Cancel',
      storageDeleteFailed:
        'Browser storage prevented clearing the previous saved check-in. This tab was reset, but reloading may restore earlier saved data.',
    },
  },

  hi: {
    sectionTitle: 'व्यक्तिगत सीखने की जांच (वैकल्पिक)',
    sectionSubtitle:
      'देखें कि आप पहले से क्या जानते हैं, अपनी गति से सीखें और बाद में अपनी प्रगति की तुलना करें।',
    subnavLabel: 'सीखने की जांच',
    reportNavLabel: 'मेरी रिपोर्ट',
    storageWarningTitle: 'ब्राउज़र स्टोरेज उपलब्ध नहीं है',
    storageWarningBody:
      'आपकी जांच अभी इस टैब में काम कर रही है, लेकिन ब्राउज़र स्टोरेज इसे सेव नहीं कर सका। पूरा होने से पहले पेज रीफ्रेश न करें।',
    intro: {
      heading: 'आइए देखें कि आप पहले से क्या जानते हैं।',
      body: 'यह गतिविधि यह समझने में मदद करती है कि आप किन डिजिटल कौशलों में सहज हैं। इसमें कोई समय-सीमा नहीं है और गलती होना बिल्कुल सामान्य है।',
      notExamNote:
        'यह कोई स्कूल की परीक्षा नहीं है। ईमानदारी से उत्तर दें — "मुझे नहीं पता" चुनना भी बिल्कुल ठीक है।',
      highlights: [
        'सीखने से पहले और बाद में 10 सरल प्रश्न',
        'वैकल्पिक 5-प्रश्न सहजता जांच',
        'कोई समय-सीमा नहीं और कोई व्यक्तिगत विवरण नहीं',
        'हर स्क्रीन पर "सुनें" (Read Aloud) सहायता उपलब्ध',
      ],
      privacyNoticeTitle: 'गोपनीयता और स्टोरेज सूचना',
      privacyNoticeBody:
        'स्टोरेज उपलब्ध होने पर आपके उत्तर केवल इस डिवाइस के इसी ब्राउज़र में सेव होते हैं। व्यक्तिगत सीखने के लिए इसका उपयोग करने से कोई जानकारी सर्वर पर नहीं भेजी जाती।',
      priorTrainingNotice:
        'ध्यान दें: आप इस डिवाइस पर पहले ही कुछ गाइड या अभ्यास पूरे कर चुके हैं। आप फिर भी अपनी सीख के लिए यह जांच कर सकते हैं, और रिपोर्ट में पूर्व अभ्यास का उल्लेख रहेगा।',
      statusLabels: {
        not_started: 'अभी शुरू नहीं हुआ',
        baseline_in_progress: 'सीखने से पहले की जांच जारी है',
        baseline_completed: 'सीखने से पहले की जांच पूरी — अब गाइड सीखें',
        training_in_progress: 'सीखना जारी है — जब चाहें सीखने के बाद की जांच करें',
        post_assessment_in_progress: 'सीखने के बाद की जांच जारी है',
        assessment_completed: 'पहले और बाद की तुलना पूरी हो गई',
        assessment_skipped: 'अभी छोड़ा गया — सभी सीखने की गाइड खुली हैं',
      },
      startBaselineBtn: 'जांच शुरू करें (10 प्रश्न)',
      resumeBaselineBtn: 'अधूरी पहले की जांच जारी रखें',
      startPostBtn: 'सीखने के बाद की जांच शुरू करें',
      resumePostBtn: 'सीखने के बाद की जांच जारी रखें',
      viewReportBtn: 'मेरी सीखने की रिपोर्ट देखें',
      skipBtn: 'छोड़ें और सीखने की गाइड पर जाएँ',
      continueLearningBtn: 'सीखने की गाइड जारी रखें',
      reopenAfterSkipBtn: 'वैकल्पिक जांच करें',
      partialTrainingPromptTitle: 'मैत्रीपूर्ण सीखने की सलाह',
      partialTrainingPromptBody:
        'आपने {lessonsTotal} में से {lessonsDone} गाइड और {simsTotal} में से {simsDone} अभ्यास लैब पूरे किए हैं। आप चाहें तो पहले और गाइड देख सकते हैं या अभी आगे बढ़ सकते हैं।',
      postBlockedNote:
        'पहले सीखने से पहले की छोटी जांच पूरी करें ताकि आपकी रिपोर्ट पहले और बाद की सही तुलना दिखा सके।',
    },
    runner: {
      preTitle: 'सीखने से पहले की जांच',
      postTitle: 'सीखने के बाद की जांच',
      questionLabel: 'प्रश्न',
      ofLabel: 'में से',
      answeredLabel: 'उत्तर दिए गए',
      readQuestionAloud: 'प्रश्न और विकल्प सुनें',
      prevBtn: 'पिछला प्रश्न',
      nextBtn: 'अगला प्रश्न',
      reviewBtn: 'उत्तर जांचें',
      exitToLearningBtn: 'रोकें और पोर्टल पर लौटें',
      selectionHint: 'नीचे से एक विकल्प चुनें। सही उत्तर सबमिट करने के बाद दिखेंगे।',
    },
    confidence: {
      titleBefore: 'सहजता जांच (वैकल्पिक)',
      titleAfter: 'सीखने के बाद सहजता जांच (वैकल्पिक)',
      subtitle:
        'बताएं कि आज आप हर कौशल में कितना सहज महसूस करते हैं। आप किसी भी प्रश्न को छोड़ सकते हैं।',
      itemLabel: 'कौशल',
      skipItemBtn: 'यह विकल्प हटाएँ / छोड़ें',
      backToQuestionsBtn: 'प्रश्नों पर लौटें',
      continueReviewBtn: 'समीक्षा पर आगे बढ़ें',
      speechPrefix: 'सहजता जांच।',
    },
    review: {
      title: 'सबमिट करने से पहले जांचें',
      subtitle:
        'आराम से अपने उत्तर देखें। सबमिट करने से पहले किसी भी प्रश्न को बदल सकते हैं।',
      totalQuestions: 'कुल प्रश्न',
      answeredCount: 'उत्तर दिए',
      unansweredCount: 'बिना उत्तर',
      incompleteWarning:
        'सबमिट करने से पहले कृपया सभी 10 प्रश्नों का उत्तर दें (संदेह होने पर "मुझे नहीं पता" चुन सकते हैं), या बाद में जारी रखने के लिए रोकें दबाएँ।',
      confirmCheckboxLabel: 'मैंने अपने उत्तर देख लिए हैं और इस जांच को सबमिट करने के लिए तैयार हूँ।',
      submitPreBtn: 'सीखने से पहले की जांच सबमिट करें',
      submitPostBtn: 'सीखने के बाद की जांच सबमिट करें',
      returnBtn: 'प्रश्नों पर वापस जाएँ',
      goToConfidenceBtn: 'सहजता जांच बदलें',
      questionStatusAnswered: 'उत्तर दिया',
      questionStatusUnanswered: 'उत्तर बाकी',
      baselineSubmittedTitle: 'सीखने से पहले की जांच सेव हो गई!',
      baselineSubmittedBody:
        'धन्यवाद! अब अपनी गति से सरल गाइड और सुरक्षित अभ्यास लैब आज़माएँ। जब तैयार हों, तब सीखने के बाद की जांच के लिए वापस आएँ।',
      baselineRecordedInMemoryTitle: 'सीखने से पहले की जांच इस टैब में दर्ज हो गई!',
      baselineRecordedInMemoryBody:
        'धन्यवाद! ब्राउज़र स्टोरेज इसे सेव नहीं कर सका, इसलिए गाइड देखते समय यह टैब खुला रखें और बाद की जांच के लिए वापस आएँ।',
      goToGuidesBtn: 'चरण-दर-चरण गाइड खोलें',
      goToPracticeBtn: 'सुरक्षित अभ्यास लैब खोलें',
    },
    report: {
      title: 'मेरी व्यक्तिगत सीखने की रिपोर्ट',
      subtitle:
        'सीखने से पहले और बाद की जांच, सहजता स्तर और दोहराने योग्य उपयोगी गाइड का सरल सारांश।',
      printBtn: 'रिपोर्ट प्रिंट करें',
      printHeaderTitle: 'डिजिटल साथी (KHJ227) — वरिष्ठ नागरिक सीखने का सारांश',
      printHeaderMeta: 'मूल्यांकन संस्करण',
      noPersonalDetailsNote: 'कोई भी व्यक्तिगत नाम या निजी विवरण एकत्र या प्रिंट नहीं किया जाता।',
      emptyTitle: 'अभी कोई जांच परिणाम नहीं है',
      emptyBody:
        'सीखने से पहले की जांच पूरी करने के बाद आपकी व्यक्तिगत रिपोर्ट यहाँ दिखाई देगी।',
      baselineOnlyNotice:
        'आपने सीखने से पहले की जांच पूरी कर ली है। तुलना देखने के लिए कभी भी सीखने के बाद की जांच पूरी करें।',
      priorTrainingBadge: 'बेसलाइन से पहले पूर्व अभ्यास पाया गया',
      partialTrainingBadge: 'पोस्ट जांच से पहले आंशिक प्रशिक्षण पूरा हुआ',
      completeTrainingBadge: 'सभी गाइड और अभ्यास लैब पूरे हुए',
      cleanBaselineBadge: 'प्रशिक्षण से पहले की स्वच्छ बेसलाइन जांच',
      missingConfidenceBadge: 'कुछ सहजता रेटिंग छोड़ी गईं',
      overallTitle: 'कुल ज्ञान सारांश',
      beforeLabel: 'सीखने से पहले',
      afterLabel: 'सीखने के बाद',
      changeLabel: 'अंतर',
      correctOutOf: 'सही, कुल',
      percentagePointsUnit: 'प्रतिशत अंक',
      pendingAfterLabel: 'अभी नहीं दिया गया',
      domainsTitle: 'कौशल क्षेत्र (प्रत्येक में 2 प्रश्न)',
      domainNote:
        'हर विषय में 2 प्रश्न हैं, इसलिए 0%, 50% या 100% केवल एक सहायक संकेत है — कोई अंतिम निर्णय नहीं।',
      domainEncouragementGood: 'इस विषय में अच्छी प्रगति।',
      domainEncouragementPractice: 'इस कौशल का अभ्यास जारी रखें — आप अपनी गति से सुधार कर सकते हैं।',
      domainEncouragementReview: 'जब चाहें इस गाइड को फिर से देखें।',
      domains: {
        'smartphone-fundamentals': 'स्मार्टफोन की बुनियादी बातें',
        'digital-communication': 'डिजिटल संवाद',
        'internet-safety': 'इंटरनेट सुरक्षा और भ्रामक खबरें',
        'digital-payments': 'UPI और डिजिटल बैंकिंग सुरक्षा',
        'fraud-awareness': 'धोखाधड़ी पहचान और कार्रवाई',
      },
      confidenceTitle: 'डिजिटल सहजता तुलना',
      confidenceSubtitle:
        'ज्ञान स्कोर से अलग दिखाया गया है। तुलना केवल उन्हीं प्रश्नों पर आधारित है जिनका उत्तर दोनों बार दिया गया।',
      confidenceBeforeAvg: 'पहले औसत (5 में से)',
      confidenceAfterAvg: 'बाद में औसत (5 में से)',
      confidenceMatchedItems: 'दोनों बार उत्तर दिए गए कौशल',
      confidenceChangeLabel: 'सहजता में बदलाव',
      confidenceNoMatched: 'अभी दोनों बार की पर्याप्त मिलान रेटिंग उपलब्ध नहीं है।',
      exposureTitle: 'पूरे किए गए सीखने के कार्य',
      exposureGuides: 'पूरी की गई चरण-दर-चरण गाइड',
      exposureLabs: 'पूरे किए गए अभ्यास लैब सिमुलेटर',
      exposureBaselineSnapshot: 'पहले की जांच के समय पूरी गाइड',
      exposurePostSnapshot: 'बाद की जांच के समय पूरी गाइड',
      recommendationsTitle: 'दोहराने के लिए सुझाई गई गाइड',
      recommendationsAllGood:
        'शाबाश! आपने सभी जांचे गए कौशलों का सुरक्षित उत्तर दिया। समय-समय पर गाइड दोहराते रहें।',
      openGuideBtn: 'गाइड खोलें',
      explanationsTitle: 'उत्तर स्पष्टीकरण (सीखने के बाद समीक्षा)',
      yourChoiceLabel: 'आपका उत्तर',
      safeChoiceLabel: 'सुरक्षित उत्तर',
    },
    feedback: {
      title: 'डिजिटल साथी पर वैकल्पिक प्रतिक्रिया',
      subtitle:
        'बताएं कि यह वेबसाइट कैसी लगी। जब तक संकाय समन्वयक स्वीकृत अध्ययन प्रक्रिया न अपनाएं, यह केवल इसी डिवाइस पर रहती है।',
      localOnlyNotice:
        'ध्यान दें: प्रतिक्रिया केवल इस ब्राउज़र में सेव होती है — यह किसी सर्वर पर नहीं भेजी जाती।',
      submitBtn: 'प्रतिक्रिया यहाँ सेव करें',
      skipBtn: 'छोड़ें',
      savedTitle: 'धन्यवाद! आपकी प्रतिक्रिया इस ब्राउज़र में सेव हो गई।',
      savedBody: 'आपकी राय वेबसाइट को और सरल बनाने में मदद करती है।',
      recordedInMemoryTitle: 'धन्यवाद! आपकी प्रतिक्रिया इस टैब में दर्ज हो गई।',
      recordedInMemoryBody:
        'ब्राउज़र स्टोरेज उपलब्ध नहीं था, इसलिए यह प्रतिक्रिया केवल इसी खुले टैब में रहेगी और रीलोड पर नहीं बचेगी।',
    },
    reset: {
      btn: 'जांच डेटा रीसेट करें',
      confirmTitle: 'क्या आप सीखने की जांच का डेटा रीसेट करना चाहते हैं?',
      confirmBody:
        'इससे केवल इस ब्राउज़र में पहले/बाद की जांच, सहजता रेटिंग, अधूरा ड्राफ्ट और प्रतिक्रिया हटेगी। आपकी 8 गाइड, अभ्यास लैब, प्रैक्टिस क्विज़ स्कोर, किड्स पोर्टल और भाषा सेटिंग सुरक्षित रहेंगी।',
      confirmBtn: 'हाँ, जांच रीसेट करें',
      cancelBtn: 'रद्द करें',
      storageDeleteFailed:
        'ब्राउज़र स्टोरेज ने पहले से सेव जांच को हटाने से रोक दिया। यह टैब रीसेट हो गया है, लेकिन रीलोड करने पर पुराना डेटा वापस आ सकता है।',
    },
  },

  gu: {
    sectionTitle: 'વ્યક્તિગત શીખવાની ચકાસણી (વૈકલ્પિક)',
    sectionSubtitle:
      'જુઓ કે તમે પહેલેથી શું જાણો છો, તમારી ગતિએ શીખો અને પછી તમારી પ્રગતિની સરખામણી કરો.',
    subnavLabel: 'શીખવાની ચકાસણી',
    reportNavLabel: 'મારો રિપોર્ટ',
    storageWarningTitle: 'બ્રાઉઝર સ્ટોરેજ ઉપલબ્ધ નથી',
    storageWarningBody:
      'તમારી ચકાસણી આ ટેબમાં ચાલી રહી છે, પરંતુ બ્રાઉઝર સ્ટોરેજ તેને સાચવી શક્યું નથી. પૂર્ણ કરતા પહેલાં પેજ રિફ્રેશ ન કરો.',
    intro: {
      heading: 'ચાલો જોઈએ કે તમે પહેલેથી શું જાણો છો.',
      body: 'આ પ્રવૃત્તિ એ સમજવામાં મદદ કરે છે કે તમે કઈ ડિજિટલ કુશળતામાં સહજ છો. કોઈ સમય મર્યાદા નથી અને ભૂલ થવી બિલકુલ સામાન્ય છે.',
      notExamNote:
        'આ કોઈ શાળાની પરીક્ષા નથી. પ્રામાણિકતાથી જવાબ આપો — "મને ખબર નથી" પસંદ કરવું પણ બિલકુલ યોગ્ય છે.',
      highlights: [
        'શીખતા પહેલાં અને પછી 10 સરળ પ્રશ્નો',
        'વૈકલ્પિક 5-પ્રશ્નની સહજતા તપાસ',
        'કોઈ સમય મર્યાદા નહીં અને કોઈ વ્યક્તિગત વિગતો નહીં',
        'દરેક સ્ક્રીન પર "સાંભળો" (Read Aloud) મદદ ઉપલબ્ધ',
      ],
      privacyNoticeTitle: 'ગોપનીયતા અને સ્ટોરેજ સૂચના',
      privacyNoticeBody:
        'સ્ટોરેજ ઉપલબ્ધ હોય ત્યારે તમારા જવાબો ફક્ત આ ઉપકરણના આ બ્રાઉઝરમાં જ સાચવવામાં આવે છે. વ્યક્તિગત શીખવા માટે તેનો ઉપયોગ કરવાથી કોઈ માહિતી સર્વર પર મોકલાતી નથી.',
      priorTrainingNotice:
        'નોંધ: તમે આ ઉપકરણ પર પહેલેથી જ કેટલીક માર્ગદર્શિકા અથવા પ્રેક્ટિસ પૂર્ણ કરી છે. તમે હજુ પણ તમારી શીખ માટે આ ચકાસણી આપી શકો છો, અને રિપોર્ટમાં અગાઉની પ્રેક્ટિસની નોંધ રહેશે.',
      statusLabels: {
        not_started: 'હજુ શરૂ થયું નથી',
        baseline_in_progress: 'શીખતા પહેલાંની ચકાસણી ચાલુ છે',
        baseline_completed: 'શીખતા પહેલાંની ચકાસણી પૂર્ણ — હવે માર્ગદર્શિકા શીખો',
        training_in_progress: 'શીખવાનું ચાલુ છે — જ્યારે ઈચ્છો ત્યારે પછીની ચકાસણી કરો',
        post_assessment_in_progress: 'શીખ્યા પછીની ચકાસણી ચાલુ છે',
        assessment_completed: 'પહેલાં અને પછીની સરખામણી પૂર્ણ થઈ',
        assessment_skipped: 'હાલ પૂરતું છોડ્યું — બધી માર્ગદર્શિકા ખુલ્લી છે',
      },
      startBaselineBtn: 'ચકાસણી શરૂ કરો (10 પ્રશ્નો)',
      resumeBaselineBtn: 'અધૂરી પહેલાંની ચકાસણી ચાલુ રાખો',
      startPostBtn: 'શીખ્યા પછીની ચકાસણી શરૂ કરો',
      resumePostBtn: 'શીખ્યા પછીની ચકાસણી ચાલુ રાખો',
      viewReportBtn: 'મારો શીખવાનો રિપોર્ટ જુઓ',
      skipBtn: 'છોડો અને માર્ગદર્શિકા પર જાઓ',
      continueLearningBtn: 'માર્ગદર્શિકા શીખવાનું ચાલુ રાખો',
      reopenAfterSkipBtn: 'વૈકલ્પિક ચકાસણી આપો',
      partialTrainingPromptTitle: 'મૈત્રીપૂર્ણ શીખવાની સલાહ',
      partialTrainingPromptBody:
        'તમે {lessonsTotal} માંથી {lessonsDone} માર્ગદર્શિકા અને {simsTotal} માંથી {simsDone} પ્રેક્ટિસ લેબ પૂર્ણ કર્યા છે. તમે પહેલાં વધુ માર્ગદર્શિકા જોઈ શકો છો અથવા તૈયાર હોવ તો આગળ વધી શકો છો.',
      postBlockedNote:
        'પહેલાં શીખતા પહેલાંની નાની ચકાસણી પૂર્ણ કરો જેથી તમારો રિપોર્ટ પહેલાં અને પછીની સાચી સરખામણી બતાવી શકે.',
    },
    runner: {
      preTitle: 'શીખતા પહેલાંની ચકાસણી',
      postTitle: 'શીખ્યા પછીની ચકાસણી',
      questionLabel: 'પ્રશ્ન',
      ofLabel: 'માંથી',
      answeredLabel: 'જવાબ આપ્યા',
      readQuestionAloud: 'પ્રશ્ન અને વિકલ્પો સાંભળો',
      prevBtn: 'પાછલો પ્રશ્ન',
      nextBtn: 'આગલો પ્રશ્ન',
      reviewBtn: 'જવાબો ચકાસો',
      exitToLearningBtn: 'રોકો અને પોર્ટલ પર પાછા જાઓ',
      selectionHint: 'નીચેથી એક વિકલ્પ પસંદ કરો. સાચા જવાબ સબમિટ કર્યા પછી દેખાશે.',
    },
    confidence: {
      titleBefore: 'ઝડપી સહજતા તપાસ (વૈકલ્પિક)',
      titleAfter: 'શીખ્યા પછી સહજતા તપાસ (વૈકલ્પિક)',
      subtitle:
        'જણાવો કે આજે તમને દરેક કુશળતામાં કેટલો આત્મવિશ્વાસ લાગે છે. તમે કોઈપણ પ્રશ્ન છોડી શકો છો.',
      itemLabel: 'કુશળતા',
      skipItemBtn: 'આ વિકલ્પ દૂર કરો / છોડો',
      backToQuestionsBtn: 'પ્રશ્નો પર પાછા જાઓ',
      continueReviewBtn: 'સમીક્ષા માટે આગળ વધો',
      speechPrefix: 'સહજતા તપાસ.',
    },
    review: {
      title: 'સબમિટ કરતા પહેલાં ચકાસો',
      subtitle:
        'શાંતિથી તમારા જવાબો જુઓ. સબમિટ કરતા પહેલાં કોઈપણ પ્રશ્ન બદલી શકો છો.',
      totalQuestions: 'કુલ પ્રશ્નો',
      answeredCount: 'જવાબ આપેલ',
      unansweredCount: 'બાકી પ્રશ્નો',
      incompleteWarning:
        'સબમિટ કરતા પહેલાં કૃપા કરીને બધા 10 પ્રશ્નોના જવાબ આપો (શંકા હોય તો "મને ખબર નથી" પસંદ કરી શકો છો), અથવા પછી ચાલુ રાખવા રોકો દબાવો.',
      confirmCheckboxLabel: 'મેં મારા જવાબો ચકાસ્યા છે અને આ ચકાસણી સબમિટ કરવા તૈયાર છું.',
      submitPreBtn: 'શીખતા પહેલાંની ચકાસણી સબમિટ કરો',
      submitPostBtn: 'શીખ્યા પછીની ચકાસણી સબમિટ કરો',
      returnBtn: 'પ્રશ્નો પર પાછા જાઓ',
      goToConfidenceBtn: 'સહજતા તપાસ બદલો',
      questionStatusAnswered: 'જવાબ આપ્યો',
      questionStatusUnanswered: 'જવાબ બાકી',
      baselineSubmittedTitle: 'શીખતા પહેલાંની ચકાસણી સાચવાઈ ગઈ!',
      baselineSubmittedBody:
        'આભાર! હવે તમારી ગતિએ સરળ માર્ગદર્શિકા અને સુરક્ષિત પ્રેક્ટિસ લેબ અજમાવો. જ્યારે તૈયાર હોવ ત્યારે શીખ્યા પછીની ચકાસણી માટે પાછા આવો.',
      baselineRecordedInMemoryTitle: 'શીખતા પહેલાંની ચકાસણી આ ટેબમાં નોંધાઈ ગઈ!',
      baselineRecordedInMemoryBody:
        'આભાર! બ્રાઉઝર સ્ટોરેજ આ પરિણામ સાચવી શક્યું નથી, તેથી માર્ગદર્શિકા જોતી વખતે આ ટેબ ખુલ્લી રાખો અને પછીની ચકાસણી માટે પાછા આવો.',
      goToGuidesBtn: 'પગલાં-વાર માર્ગદર્શિકા ખોલો',
      goToPracticeBtn: 'સુરક્ષિત પ્રેક્ટિસ લેબ ખોલો',
    },
    report: {
      title: 'મારો વ્યક્તિગત શીખવાનો રિપોર્ટ',
      subtitle:
        'શીખતા પહેલાં અને પછીની ચકાસણી, આત્મવિશ્વાસ અને ફરી જોવા જેવી માર્ગદર્શિકાઓનો સરળ સારાંશ.',
      printBtn: 'રિપોર્ટ પ્રિન્ટ કરો',
      printHeaderTitle: 'ડિજિટલ સાથી (KHJ227) — વડીલો માટે શીખવાનો સારાંશ',
      printHeaderMeta: 'મૂલ્યાંકન આવૃત્તિ',
      noPersonalDetailsNote: 'કોઈ વ્યક્તિગત નામ કે ખાનગી વિગતો એકત્ર કે પ્રિન્ટ કરવામાં આવતી નથી.',
      emptyTitle: 'હજુ કોઈ ચકાસણી પરિણામ નથી',
      emptyBody:
        'શીખતા પહેલાંની ચકાસણી પૂર્ણ કર્યા પછી તમારો વ્યક્તિગત રિપોર્ટ અહીં દેખાશે.',
      baselineOnlyNotice:
        'તમે શીખતા પહેલાંની ચકાસણી પૂર્ણ કરી છે. સરખામણી જોવા માટે ગમે ત્યારે શીખ્યા પછીની ચકાસણી પૂર્ણ કરો.',
      priorTrainingBadge: 'બેઝલાઇન પહેલાં અગાઉની પ્રેક્ટિસ મળી છે',
      partialTrainingBadge: 'પોસ્ટ ચકાસણી પહેલાં આંશિક તાલીમ પૂર્ણ થઈ',
      completeTrainingBadge: 'બધી માર્ગદર્શિકા અને પ્રેક્ટિસ લેબ પૂર્ણ થયા',
      cleanBaselineBadge: 'તાલીમ પહેલાંની સ્વચ્છ બેઝલાઇન ચકાસણી',
      missingConfidenceBadge: 'કેટલાક સહજતા રેટિંગ છોડી દેવાયા',
      overallTitle: 'કુલ જ્ઞાન સારાંશ',
      beforeLabel: 'શીખતા પહેલાં',
      afterLabel: 'શીખ્યા પછી',
      changeLabel: 'તફાવત',
      correctOutOf: 'સાચા, કુલ',
      percentagePointsUnit: 'ટકાવારી પોઇન્ટ્સ',
      pendingAfterLabel: 'હજુ આપ્યું નથી',
      domainsTitle: 'કુશળતા વિભાગો (દરેકમાં 2 પ્રશ્નો)',
      domainNote:
        'દરેક વિષયમાં 2 પ્રશ્નો છે, તેથી 0%, 50% કે 100% માત્ર એક મદદરૂપ સંકેત છે — કોઈ અંતિમ ચુકાદો નથી.',
      domainEncouragementGood: 'આ વિષયમાં સારી પ્રગતિ.',
      domainEncouragementPractice: 'આ કુશળતાનો અભ્યાસ ચાલુ રાખો — તમે તમારી ગતિએ સુધારી શકો છો.',
      domainEncouragementReview: 'જ્યારે ઈચ્છો ત્યારે આ માર્ગદર્શિકા ફરીથી જુઓ.',
      domains: {
        'smartphone-fundamentals': 'સ્માર્ટફોનની મૂળભૂત બાબતો',
        'digital-communication': 'ડિજિટલ સંવાદ',
        'internet-safety': 'ઇન્ટરનેટ સુરક્ષા અને ખોટી માહિતી',
        'digital-payments': 'UPI અને ડિજિટલ બેંકિંગ સુરક્ષા',
        'fraud-awareness': 'છેતરપિંડી ઓળખ અને પગલાં',
      },
      confidenceTitle: 'ડિજિટલ આત્મવિશ્વાસ સરખામણી',
      confidenceSubtitle:
        'જ્ઞાન સ્કોરથી અલગ દર્શાવેલ છે. સરખામણી માત્ર બંને વખત જવાબ આપેલ વિગતો પર આધારિત છે.',
      confidenceBeforeAvg: 'પહેલાં સરેરાશ (5 માંથી)',
      confidenceAfterAvg: 'પછી સરેરાશ (5 માંથી)',
      confidenceMatchedItems: 'બંને વખત જવાબ આપેલ કુશળતા',
      confidenceChangeLabel: 'આત્મવિશ્વાસમાં ફેરફાર',
      confidenceNoMatched: 'હજુ સુધી બંને વખતના પૂરતા મેચ થતા રેટિંગ ઉપલબ્ધ નથી.',
      exposureTitle: 'પૂર્ણ કરેલી શીખવાની પ્રવૃત્તિઓ',
      exposureGuides: 'પૂર્ણ થયેલી પગલાં-વાર માર્ગદર્શિકા',
      exposureLabs: 'પૂર્ણ થયેલા પ્રેક્ટિસ લેબ સિમ્યુલેટર',
      exposureBaselineSnapshot: 'પહેલાંની ચકાસણી વખતે પૂર્ણ માર્ગદર્શિકા',
      exposurePostSnapshot: 'પછીની ચકાસણી વખતે પૂર્ણ માર્ગદર્શિકા',
      recommendationsTitle: 'પુનરાવર્તન માટે સૂચવેલ માર્ગદર્શિકા',
      recommendationsAllGood:
        'ખૂબ સરસ! તમે બધી ચકાસાયેલ કુશળતાઓના સુરક્ષિત જવાબ આપ્યા. સમયાંતરે માર્ગદર્શિકા ફરી જોતા રહો.',
      openGuideBtn: 'માર્ગદર્શિકા ખોલો',
      explanationsTitle: 'જવાબની સમજૂતી (શીખ્યા પછી સમીક્ષા)',
      yourChoiceLabel: 'તમારો જવાબ',
      safeChoiceLabel: 'સુરક્ષિત જવાબ',
    },
    feedback: {
      title: 'ડિજિટલ સાથી વિશે વૈકલ્પિક પ્રતિભાવ',
      subtitle:
        'જણાવો કે આ વેબસાઇટ તમને કેવી લાગી. જ્યાં સુધી ફેકલ્ટી મંજૂર અભ્યાસ પ્રક્રિયા ન હોય, તે ફક્ત આ ઉપકરણમાં રહે છે.',
      localOnlyNotice:
        'નોંધ: પ્રતિભાવ ફક્ત આ બ્રાઉઝરમાં જ સાચવવામાં આવે છે — તે કોઈ સર્વર પર આપમેળે મોકલાતો નથી.',
      submitBtn: 'પ્રતિભાવ અહીં સાચવો',
      skipBtn: 'છોડો',
      savedTitle: 'આભાર! તમારો પ્રતિભાવ આ બ્રાઉઝરમાં સાચવાયો.',
      savedBody: 'તમારો પ્રતિભાવ પોર્ટલને વધુ સરળ બનાવવામાં મદદ કરે છે.',
      recordedInMemoryTitle: 'આભાર! તમારો પ્રતિભાવ આ ટેબમાં નોંધાયો.',
      recordedInMemoryBody:
        'બ્રાઉઝર સ્ટોરેજ ઉપલબ્ધ ન હોવાથી, આ પ્રતિભાવ ફક્ત આ ખુલ્લી ટેબમાં જ રહેશે અને રિફ્રેશ પછી રહેશે નહીં.',
    },
    reset: {
      btn: 'ચકાસણી ડેટા રીસેટ કરો',
      confirmTitle: 'શું તમે શીખવાની ચકાસણીનો ડેટા રીસેટ કરવા માંગો છો?',
      confirmBody:
        'આનાથી ફક્ત આ બ્રાઉઝરમાં તમારી પહેલાં/પછીની ચકાસણી, આત્મવિશ્વાસ રેટિંગ, ડ્રાફ્ટ અને પ્રતિભાવ દૂર થશે. તમારી 8 માર્ગદર્શિકા, પ્રેક્ટિસ લેબ, પ્રેક્ટિસ ક્વિઝ સ્કોર, કિड्स પોર્ટલ અને ભાષા સેટિંગ સુરક્ષિત રહેશે.',
      confirmBtn: 'હા, ચકાસણી રીસેટ કરો',
      cancelBtn: 'રદ કરો',
      storageDeleteFailed:
        'બ્રાઉઝર સ્ટોરેજે પહેલાં સાચવેલી ચકાસણી દૂર કરવાની મંજૂરી આપી નથી. આ ટેબ રીસેટ થઈ છે, પરંતુ પેજ રિલોડ કરવાથી જૂનો ડેટા પાછો આવી શકે છે.',
    },
  },
};
