export function getWelcomeMessage(language) {
  return {
    id: 'welcome',
    language,
    role: 'assistant',
    text:
      language === 'hi'
        ? 'नमस्ते! मैं डिजिटल साथी हूँ। मुझसे UPI सुरक्षा, पासवर्ड, संदिग्ध संदेश या सरकारी डिजिटल सेवाओं के बारे में कोई भी प्रश्न पूछें!'
        : language === 'gu'
        ? 'નમસ્તે! હું ડિજિટલ સાથી છું. મને UPI સુરક્ષા, પાસવર્ડ, શંકાસ્પદ સંદેશા કે સરકારી ડિજિટલ સેવાઓ વિશે કોઈપણ પ્રશ્ન પૂછો!'
        : 'Hello! I am Digital Shaathi. Ask me any question about UPI awareness, strong passwords, suspicious messages, or online safety!',
    relatedLessonIndex: 0,
    relatedSection: 'kids-learn',
    citations: [],
  };
}
