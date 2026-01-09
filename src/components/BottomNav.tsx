import React from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { useAuth } from '@/contexts/AuthContext';
import { cn } from '@/lib/utils';
import {
  Search,
  User,
  History,
  Briefcase,
  PlusCircle,
  Users,
} from 'lucide-react';

interface BottomNavProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

export const BottomNav: React.FC<BottomNavProps> = ({ activeTab, onTabChange }) => {
  const { language } = useLanguage();
  const { user } = useAuth();

  const seekerTabs = [
    { id: 'jobs', icon: Search, label: { en: 'Jobs', hi: 'नौकरियां', te: 'ఉద్యోగాలు' } },
    { id: 'history', icon: History, label: { en: 'History', hi: 'इतिहास', te: 'చరిత్ర' } },
    { id: 'profile', icon: User, label: { en: 'Profile', hi: 'प्रोफाइल', te: 'ప్రొఫైల్' } },
  ];

  const employerTabs = [
    { id: 'jobs', icon: Briefcase, label: { en: 'My Jobs', hi: 'मेरी नौकरियां', te: 'నా ఉద్యోగాలు' } },
    { id: 'post', icon: PlusCircle, label: { en: 'Post', hi: 'पोस्ट', te: 'పోస్ట్' } },
    { id: 'applicants', icon: Users, label: { en: 'Applicants', hi: 'आवेदक', te: 'దరఖాస్తుదారులు' } },
    { id: 'profile', icon: User, label: { en: 'Profile', hi: 'प्रोफाइल', te: 'ప్రొఫైల్' } },
  ];

  const tabs = user?.role === 'employer' ? employerTabs : seekerTabs;

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 border-t bg-card/95 backdrop-blur supports-[backdrop-filter]:bg-card/80">
      <div className="container flex h-16 items-center justify-around">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;

          return (
            <button
              key={tab.id}
              onClick={() => onTabChange(tab.id)}
              className={cn(
                'flex flex-col items-center gap-1 px-4 py-2 transition-colors',
                isActive
                  ? 'text-primary'
                  : 'text-muted-foreground hover:text-foreground'
              )}
            >
              <Icon
                className={cn(
                  'h-5 w-5 transition-transform',
                  isActive && 'scale-110'
                )}
              />
              <span className="text-xs font-medium">{tab.label[language as keyof typeof tab.label] || tab.label.en}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};
