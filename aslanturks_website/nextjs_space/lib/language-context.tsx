
'use client';

import React, { createContext, useContext, useState, ReactNode } from 'react';

type Language = 'tr' | 'en';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const translations = {
  tr: {
    // Header
    'nav.services': 'Hizmetler',
    'nav.about': 'Hakkımda',
    'nav.contact': 'İletişim',
    
    // Hero Section
    'hero.title': 'Teknik Analiz ve Strateji Geliştirme Uzmanı',
    'hero.subtitle': 'Özel Danışmanlık',
    'hero.description': 'Yatırımcılar ve kurumsal müşteriler için profesyonel teknik analiz danışmanlığı. Forex, kripto para ve hisse senedi piyasalarında uzman rehberlik.',
    'hero.cta': 'İletişime Geçin',
    
    // Services Section
    'services.title': 'Özel Danışmanlık Hizmetleri',
    'services.subtitle': 'Profesyonel yatırım danışmanlığı ve teknik analiz hizmetleri',
    'services.consulting.title': 'Bireysel Danışmanlık',
    'services.consulting.desc': 'Kişisel yatırım hedeflerinize özel teknik analiz ve strateji danışmanlığı',
    'services.corporate.title': 'Kurumsal Hizmetler',
    'services.corporate.desc': 'Kurumsal müşteriler için kapsamlı piyasa analizi ve risk yönetimi danışmanlığı',
    'services.training.title': 'Eğitim Programları',
    'services.training.desc': 'Teknik analiz ve trading stratejileri konularında profesyonel eğitim programları',
    
    // Expertise Section
    'expertise.title': 'Uzmanlık Alanları',
    'expertise.forex': 'Forex Piyasaları',
    'expertise.crypto': 'Kripto Para',
    'expertise.stocks': 'Hisse Senedi',
    
    // Contact Section
    'contact.title': 'İletişim',
    'contact.subtitle': 'Profesyonel danışmanlık hizmetleri için bizimle iletişime geçin',
    'contact.whatsapp': 'WhatsApp ile İletişim',
    'contact.phone': 'Telefon',
    'contact.social': 'Sosyal Medya',
  },
  en: {
    // Header
    'nav.services': 'Services',
    'nav.about': 'About',
    'nav.contact': 'Contact',
    
    // Hero Section
    'hero.title': 'Technical Analysis and Strategy Development Specialist',
    'hero.subtitle': 'Private Consulting',
    'hero.description': 'Professional technical analysis consulting for investors and corporate clients. Expert guidance in Forex, cryptocurrency, and stock markets.',
    'hero.cta': 'Get In Touch',
    
    // Services Section
    'services.title': 'Private Consulting Services',
    'services.subtitle': 'Professional investment advisory and technical analysis services',
    'services.consulting.title': 'Individual Consulting',
    'services.consulting.desc': 'Personalized technical analysis and strategy consulting tailored to your investment goals',
    'services.corporate.title': 'Corporate Services',
    'services.corporate.desc': 'Comprehensive market analysis and risk management consulting for corporate clients',
    'services.training.title': 'Training Programs',
    'services.training.desc': 'Professional training programs in technical analysis and trading strategies',
    
    // Expertise Section
    'expertise.title': 'Areas of Expertise',
    'expertise.forex': 'Forex Markets',
    'expertise.crypto': 'Cryptocurrency',
    'expertise.stocks': 'Stock Market',
    
    // Contact Section
    'contact.title': 'Contact',
    'contact.subtitle': 'Get in touch for professional consulting services',
    'contact.whatsapp': 'Contact via WhatsApp',
    'contact.phone': 'Phone',
    'contact.social': 'Social Media',
  }
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<Language>('tr');

  const t = (key: string): string => {
    return translations[language][key as keyof typeof translations[Language]] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = (): LanguageContextType => {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
