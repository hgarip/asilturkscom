
'use client';

import { useLanguage } from '@/lib/language-context';
import { Button } from '@/components/ui/button';

export function LanguageSwitcher() {
  const { language, setLanguage } = useLanguage();

  return (
    <div className="flex items-center space-x-2">
      <Button
        variant={language === 'tr' ? 'default' : 'outline'}
        size="sm"
        onClick={() => setLanguage('tr')}
        className={`${
          language === 'tr' 
            ? 'bg-gradient-to-r from-blue-900 to-blue-800 hover:from-blue-800 hover:to-blue-700' 
            : 'border-blue-900 text-blue-900 hover:bg-blue-50'
        }`}
      >
        TR
      </Button>
      <Button
        variant={language === 'en' ? 'default' : 'outline'}
        size="sm"
        onClick={() => setLanguage('en')}
        className={`${
          language === 'en' 
            ? 'bg-gradient-to-r from-blue-900 to-blue-800 hover:from-blue-800 hover:to-blue-700' 
            : 'border-blue-900 text-blue-900 hover:bg-blue-50'
        }`}
      >
        EN
      </Button>
    </div>
  );
}
