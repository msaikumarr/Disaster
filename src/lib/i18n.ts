"use client";
import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

// Static translations for 10 Indian languages (minimal example, expand as needed)
const resources = {
  en: { translation: { 'welcome': 'Welcome', 'emergency_controls': 'Emergency Controls', 'alerts': 'Alerts', 'info': 'Information' } },
  hi: { translation: { 'welcome': 'स्वागत है', 'emergency_controls': 'आपातकालीन नियंत्रण', 'alerts': 'चेतावनी', 'info': 'जानकारी' } },
  ta: { translation: { 'welcome': 'வரவேற்கிறோம்', 'emergency_controls': 'அவசர கட்டுப்பாடுகள்', 'alerts': 'எச்சரிக்கைகள்', 'info': 'தகவல்' } },
  te: { translation: { 'welcome': 'స్వాగతం', 'emergency_controls': 'అత్యవసర నియంత్రణలు', 'alerts': 'హెచ్చరికలు', 'info': 'సమాచారం' } },
  kn: { translation: { 'welcome': 'ಸ್ವಾಗತ', 'emergency_controls': 'ತುರ್ತು ನಿಯಂತ್ರಣಗಳು', 'alerts': 'ಎಚ್ಚರಿಕೆಗಳು', 'info': 'ಮಾಹಿತಿ' } },
  ml: { translation: { 'welcome': 'സ്വാഗതം', 'emergency_controls': 'അപാത്കാല നിയന്ത്രണങ്ങൾ', 'alerts': 'മുന്നറിയിപ്പുകൾ', 'info': 'വിവരം' } },
  mr: { translation: { 'welcome': 'स्वागत आहे', 'emergency_controls': 'आपत्कालीन नियंत्रण', 'alerts': 'इशारे', 'info': 'माहिती' } },
  gu: { translation: { 'welcome': 'સ્વાગત છે', 'emergency_controls': 'એમર્જન્સી નિયંત્રણો', 'alerts': 'ચેતવણીઓ', 'info': 'માહિતી' } },
  pa: { translation: { 'welcome': 'ਸੁਆਗਤ ਹੈ', 'emergency_controls': 'ਐਮਰਜੈਂਸੀ ਕੰਟਰੋਲ', 'alerts': 'ਚੇਤਾਵਨੀਆਂ', 'info': 'ਜਾਣਕਾਰੀ' } },
  bn: { translation: { 'welcome': 'স্বাগতম', 'emergency_controls': 'জরুরি নিয়ন্ত্রণ', 'alerts': 'সতর্কতা', 'info': 'তথ্য' } },
  ur: { translation: { 'welcome': 'خوش آمدید', 'emergency_controls': 'ایمرجنسی کنٹرولز', 'alerts': 'انتباہات', 'info': 'معلومات' } },
};

// i18n config
export function setupI18n(language: string) {
  i18n
    .use(initReactI18next)
    .init({
      resources,
      lng: language,
      fallbackLng: 'en',
      interpolation: { escapeValue: false },
    });
  return i18n;
}

export default i18n;
