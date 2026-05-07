import React, { createContext, useContext, useState, useEffect } from 'react';

type Language = 'en' | 'hi' | 'bn' | 'ta' | 'te' | 'pa';

interface Translations {
  [key: string]: {
    [lang in Language]: string;
  };
}

const translations: Translations = {
  home: { en: 'Home', hi: 'होम', bn: 'হোম', ta: 'முகப்பு', te: 'హోమ్', pa: 'ਹੋਮ' },
  coffee: { en: 'Coffee', hi: 'कॉफी', bn: 'কফি', ta: 'காபி', te: 'కాఫీ', pa: 'ਕਾਫੀ' },
  equipment: { en: 'Equipment', hi: 'उपकरण', bn: 'সরঞ্জাম', ta: 'உபகரணங்கள்', te: 'పరికరాలు', pa: 'ਉਪਕਰਨ' },
  gifts: { en: 'Gifts', hi: 'उपहार', bn: 'উপহার', ta: 'பரிசுகள்', te: 'బహుమతులు', pa: 'ਤੋਹਫ਼ੇ' },
  knowledge: { en: 'Knowledge', hi: 'ज्ञान', bn: 'জ্ঞান', ta: 'அறிவு', te: 'జ్ఞానం', pa: 'ਗਿਆਨ' },
  about: { en: 'About Us', hi: 'हमारे बारे में', bn: 'আমাদের সম্পর্কে', ta: 'எங்களைப் பற்றி', te: 'మా గురించి', pa: 'ਸਾਡੇ ਬਾਰੇ' },
  featured: { en: 'Featured Products', hi: 'विशेष उत्पाद', bn: 'বৈশিষ্ট্যযুক্ত পণ্য', ta: 'சிறப்பு தயாரிப்புகள்', te: 'ఫీచర్ చేసిన ఉత్పత్తులు', pa: 'ਖਾਸ ਉਤਪਾਦ' },
  basket: { en: 'Your Basket', hi: 'आपकी टोकरी', bn: 'আপনার ঝুড়ি', ta: 'உங்கள் கூடை', te: 'మీ బుట్ట', pa: 'ਤੁਹਾਡੀ ਟੋਕਰੀ' },
  login: { en: 'Login / Register', hi: 'लॉगिन / रजिस्टर', bn: 'লগইন / রেজিস্টার', ta: 'உள்நுழைக / பதிவு செய்க', te: 'లాగిన్ / రిజిస్టర్', pa: 'ਲੌਗਇਨ / ਰਜਿਸਟਰ' },
  account: { en: 'My Account', hi: 'मेरा खाता', bn: 'আমার অ্যাকাউন্ট', ta: 'எனது கணக்கு', te: 'నా ఖాతా', pa: 'ਮੇਰਾ ਖਾਤਾ' },
  search: { en: 'Search collection...', hi: 'संग्रह खोजें...', bn: 'সংগ্রহ খুঁজুন...', ta: 'தேடல்...', te: 'వెతకండి...', pa: 'ਖੋਜੋ...' },
  add_to_cart: { en: 'Add to Cart', hi: 'कार्ट में जोड़ें', bn: 'কার্টে যোগ করুন', ta: 'வண்டியில் சேர்', te: 'కార్ట్‌కు జోడించు', pa: 'ਕਾਰਟ ਵਿੱਚ ਜੋੜੋ' },
  checkout: { en: 'Checkout Now', hi: 'चेकआउट करें', bn: 'চেকআউট করুন', ta: 'இப்போது சரிபார்க்கவும்', te: 'చెక్అవుట్ చేయండి', pa: 'ਚੈੱਕਆਉਟ ਕਰੋ' },
  total: { en: 'Order Total', hi: 'कुल योग', bn: 'মোট মূল্য', ta: 'மொத்தம்', te: 'మొత్తం', pa: 'ਕੁੱਲ' },
  selection: { en: 'Selection', hi: 'चयन', bn: 'নির্বাচন', ta: 'தேர்வு', te: 'ఎంపిక', pa: 'ਚੋਣ' },
  orders: { en: 'Orders', hi: 'आदेश', bn: 'অর্ডারগুলি', ta: 'ஆர்டர்கள்', te: 'ఆర్డర్లు', pa: 'ਆਰਡਰ' },
  profile: { en: 'Profile', hi: 'प्रोफ़ाइल', bn: 'প্রোফাইল', ta: 'சுயவிவரம்', te: 'ప్రొఫైల్', pa: 'ਪ੍ਰੋਫਾਈਲ' },
  logout: { en: 'Logout', hi: 'लॉगआउट', bn: 'লগ আউট', ta: 'வெளியேறு', te: 'లాగౌట్', pa: 'ਲੌਗ ਆਉਟ' },
  address: { en: 'Delivery Address', hi: 'वितरण का पता', bn: 'প্রসবের ঠিকানা', ta: 'டெலிவரி முகவரி', te: 'డెలివరీ చిరునామా', pa: 'ਡਿਲੀਵਰੀ పతా' },
  phone: { en: 'Phone Number', hi: 'फ़ोन नंबर', bn: 'ফোন নম্বর', ta: 'தொலைபேசி எண்', te: 'ఫోన్ నంబర్', pa: 'ਫੋਨ ਨੰਬਰ' },
  items: { en: 'items', hi: 'आइटम', bn: 'আইটেম', ta: 'உருப்படிகள்', te: 'వస్తువులు', pa: 'ਆਈਟਮਾਂ' },
  empty_cart: { en: 'Your cart is empty', hi: 'आपकी टोकरी खाली है', bn: 'আপনার ঝুড়ি খালি', ta: 'உங்கள் கூடை காலியாக உள்ளது', te: 'మీ బుట్ట ఖాళీగా ఉంది', pa: 'ਤੁਹਾਡੀ ਟੋਕਰੀ ਖਾਲੀ ਹੈ' },
  no_orders: { en: 'No orders found', hi: 'कोई आदेश नहीं मिला', bn: 'কোন অর্ডার পাওয়া যায়নি', ta: 'ஆர்டர்கள் எதுவும் இல்லை', te: 'ఆర్డర్లు లేవు', pa: 'ਕੋਈ ਆਰਡਰ ਨਹੀਂ ਮਿਲਿਆ' },
  password: { en: 'Password', hi: 'पासवर्ड', bn: 'পাসওয়ার্ড', ta: 'கடவுச்சொல்', te: 'పాస్‌వర్డ్', pa: 'ਪਾਸਵਰਡ' },
  submit: { en: 'Submit', hi: 'जमा करें', bn: 'জমা দিন', ta: 'சமர்ப்பிக்கவும்', te: 'సమర్పించు', pa: 'ਸਬਮਿਟ' },
  view_all: { en: 'View All', hi: 'सभी देखें', bn: 'সব দেখুন', ta: 'அனைத்தையும் பார்', te: 'అన్నీ చూడండి', pa: 'ਸਭ ਵੇਖੋ' },
  read_more: { en: 'Read More', hi: 'और पढ़ें', bn: 'আরও পড়ুন', ta: 'மேலும் படிக்க', te: 'మరింత చదవండి', pa: 'ਹੋਰ ਪੜ੍ਹੋ' }
};

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<Language>('en');

  const t = (key: string) => {
    return translations[key]?.[language] || translations[key]?.['en'] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) throw new Error('useLanguage must be used within a LanguageProvider');
  return context;
};
