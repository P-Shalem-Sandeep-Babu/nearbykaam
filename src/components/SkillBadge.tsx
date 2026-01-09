import React from 'react';
import { Badge } from '@/components/ui/badge';
import { useLanguage } from '@/contexts/LanguageContext';
import { skillOptions } from '@/data/mockData';
import { cn } from '@/lib/utils';

interface SkillBadgeProps {
  skillId: string;
  variant?: 'default' | 'outline' | 'matched';
  className?: string;
}

export const SkillBadge: React.FC<SkillBadgeProps> = ({
  skillId,
  variant = 'default',
  className,
}) => {
  const { language } = useLanguage();
  const skill = skillOptions.find((s) => s.id === skillId);

  if (!skill) return null;

  return (
    <Badge
      variant={variant === 'matched' ? 'default' : variant}
      className={cn(
        'font-medium',
        variant === 'matched' && 'bg-success text-success-foreground',
        className
      )}
    >
      {skill.label[language]}
    </Badge>
  );
};
