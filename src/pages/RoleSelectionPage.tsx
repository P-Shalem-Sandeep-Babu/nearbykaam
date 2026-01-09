import React from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { useAuth, UserRole } from '@/contexts/AuthContext';
import { LanguageToggle } from '@/components/LanguageToggle';
import { Card, CardContent } from '@/components/ui/card';
import { MapPin, Briefcase, Search, ArrowRight } from 'lucide-react';

interface RoleSelectionPageProps {
  onComplete: () => void;
}

export const RoleSelectionPage: React.FC<RoleSelectionPageProps> = ({ onComplete }) => {
  const { t } = useLanguage();
  const { setRole } = useAuth();

  const handleSelectRole = (role: UserRole) => {
    setRole(role);
    onComplete();
  };

  const roles = [
    {
      id: 'seeker' as UserRole,
      icon: Search,
      title: t('role.findWork'),
      description: t('role.findWorkDesc'),
      gradient: 'gradient-primary',
    },
    {
      id: 'employer' as UserRole,
      icon: Briefcase,
      title: t('role.hireWorkers'),
      description: t('role.hireWorkersDesc'),
      gradient: 'gradient-accent',
    },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-background">
      {/* Header */}
      <header className="container flex items-center justify-between py-4">
        <div className="flex items-center gap-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl gradient-primary">
            <MapPin className="h-6 w-6 text-primary-foreground" />
          </div>
          <span className="font-bold text-xl">{t('app.name')}</span>
        </div>
        <LanguageToggle />
      </header>

      {/* Content */}
      <main className="flex-1 flex items-center justify-center px-4 pb-8">
        <div className="w-full max-w-md">
          <div className="text-center mb-8">
            <h1 className="text-2xl font-bold text-foreground mb-2">
              {t('role.title')}
            </h1>
          </div>

          <div className="space-y-4">
            {roles.map((role) => {
              const Icon = role.icon;

              return (
                <Card
                  key={role.id}
                  className="cursor-pointer transition-all duration-200 hover:shadow-lg hover:scale-[1.02] active:scale-[0.98]"
                  onClick={() => handleSelectRole(role.id)}
                >
                  <CardContent className="p-5">
                    <div className="flex items-center gap-4">
                      <div className={`flex h-14 w-14 items-center justify-center rounded-xl ${role.gradient}`}>
                        <Icon className="h-7 w-7 text-primary-foreground" />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold text-lg">{role.title}</h3>
                        <p className="text-sm text-muted-foreground">
                          {role.description}
                        </p>
                      </div>
                      <ArrowRight className="h-5 w-5 text-muted-foreground" />
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </main>
    </div>
  );
};
