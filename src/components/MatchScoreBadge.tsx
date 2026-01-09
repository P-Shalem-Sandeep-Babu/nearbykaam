import React from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { cn } from '@/lib/utils';
import { Sparkles } from 'lucide-react';

interface MatchScoreBadgeProps {
  score: number;
  showLabel?: boolean;
  size?: 'sm' | 'md' | 'lg';
}

export const MatchScoreBadge: React.FC<MatchScoreBadgeProps> = ({
  score,
  showLabel = true,
  size = 'md',
}) => {
  const { t } = useLanguage();

  const getScoreColor = () => {
    if (score >= 80) return 'bg-success text-success-foreground';
    if (score >= 60) return 'bg-primary text-primary-foreground';
    if (score >= 40) return 'bg-warning text-warning-foreground';
    return 'bg-muted text-muted-foreground';
  };

  const getLabel = () => {
    if (score >= 80) return t('match.excellent');
    if (score >= 60) return t('match.good');
    return t('match.score');
  };

  const sizeClasses = {
    sm: 'text-xs px-2 py-0.5',
    md: 'text-sm px-3 py-1',
    lg: 'text-base px-4 py-1.5',
  };

  return (
    <div
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full font-semibold',
        getScoreColor(),
        sizeClasses[size]
      )}
    >
      {score >= 80 && <Sparkles className="h-3 w-3" />}
      <span>{score}%</span>
      {showLabel && <span className="font-normal opacity-90">{getLabel()}</span>}
    </div>
  );
};
