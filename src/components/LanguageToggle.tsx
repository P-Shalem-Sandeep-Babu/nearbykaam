import React from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { Button } from '@/components/ui/button';

export const LanguageToggle: React.FC = () => {
  const { language, setLanguage } = useLanguage();

  return (
    <div className="flex items-center gap-1 rounded-full bg-secondary p-1">
      <Button
        variant={language === 'en' ? 'default' : 'ghost'}
        size="sm"
        className="h-7 rounded-full px-2 text-xs font-medium"
        onClick={() => setLanguage('en')}
      >
        EN
      </Button>
      <Button
        variant={language === 'hi' ? 'default' : 'ghost'}
        size="sm"
        className="h-7 rounded-full px-2 text-xs font-medium"
        onClick={() => setLanguage('hi')}
      >
        हिं
      </Button>
      <Button
        variant={language === 'te' ? 'default' : 'ghost'}
        size="sm"
        className="h-7 rounded-full px-2 text-xs font-medium"
        onClick={() => setLanguage('te')}
      >
        తె
      </Button>
    </div>
  );
};
