import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useLanguage } from '@/contexts/LanguageContext';
import { Job, calculateDistance, calculateMatchScore } from '@/data/mockData';
import { SkillBadge } from './SkillBadge';
import { MatchScoreBadge } from './MatchScoreBadge';
import {
  MapPin,
  Clock,
  BadgeCheck,
  Zap,
  IndianRupee,
  Building2,
} from 'lucide-react';
import { cn } from '@/lib/utils';

interface JobCardProps {
  job: Job;
  userLocation?: { lat: number; lng: number };
  userSkills?: string[];
  onApply?: (job: Job) => void;
  applied?: boolean;
}

export const JobCard: React.FC<JobCardProps> = ({
  job,
  userLocation,
  userSkills = [],
  onApply,
  applied = false,
}) => {
  const { t, language } = useLanguage();

  const distance = userLocation
    ? calculateDistance(
        userLocation.lat,
        userLocation.lng,
        job.location.lat,
        job.location.lng
      )
    : null;

  const matchScore =
    userSkills.length > 0 && distance !== null
      ? calculateMatchScore(userSkills, job.skills, distance, job.radius)
      : null;

  const jobTypeLabels: Record<string, Record<'en' | 'hi', string>> = {
    fulltime: { en: 'Full-time', hi: 'पूर्णकालिक' },
    parttime: { en: 'Part-time', hi: 'अंशकालिक' },
    daily: { en: 'Daily Wage', hi: 'दैनिक मजदूरी' },
    temporary: { en: 'Temporary', hi: 'अस्थायी' },
  };

  const formatSalary = () => {
    const amount = job.salary.toLocaleString('en-IN');
    const suffix = job.salaryType === 'monthly' ? t('common.perMonth') : t('common.perDay');
    return `₹${amount}${suffix}`;
  };

  const postedAgo = () => {
    const diff = Date.now() - new Date(job.postedAt).getTime();
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const days = Math.floor(hours / 24);
    if (days > 0) return language === 'en' ? `${days}d ago` : `${days} दिन पहले`;
    if (hours > 0) return language === 'en' ? `${hours}h ago` : `${hours} घंटे पहले`;
    return language === 'en' ? 'Just now' : 'अभी';
  };

  return (
    <Card
      className={cn(
        'overflow-hidden transition-all duration-200 hover:shadow-lg animate-slide-up',
        job.isUrgent && 'ring-2 ring-accent shadow-urgent'
      )}
    >
      <CardContent className="p-4">
        {/* Header */}
        <div className="flex items-start justify-between gap-3">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 flex-wrap mb-1">
              {job.isUrgent && (
                <Badge className="bg-accent text-accent-foreground animate-pulse-urgent">
                  <Zap className="mr-1 h-3 w-3" />
                  {t('job.urgent')}
                </Badge>
              )}
              {job.isVerified && (
                <Badge variant="outline" className="text-success border-success">
                  <BadgeCheck className="mr-1 h-3 w-3" />
                  {language === 'en' ? 'Verified' : 'सत्यापित'}
                </Badge>
              )}
            </div>
            <h3 className="font-semibold text-lg text-foreground truncate">
              {job.title}
            </h3>
            <div className="flex items-center gap-1.5 text-muted-foreground mt-0.5">
              <Building2 className="h-3.5 w-3.5" />
              <span className="text-sm truncate">{job.businessName}</span>
            </div>
          </div>
          {matchScore !== null && <MatchScoreBadge score={matchScore} showLabel={false} size="sm" />}
        </div>

        {/* Location & Salary */}
        <div className="flex items-center gap-4 mt-3 text-sm">
          <div className="flex items-center gap-1.5 text-muted-foreground">
            <MapPin className="h-4 w-4 text-primary" />
            <span>
              {distance !== null ? `${distance} ${t('common.km')}` : job.location.address}
            </span>
          </div>
          <div className="flex items-center gap-1 font-semibold text-foreground">
            <IndianRupee className="h-4 w-4" />
            <span>{formatSalary()}</span>
          </div>
        </div>

        {/* Job Type & Posted */}
        <div className="flex items-center gap-2 mt-2">
          <Badge variant="secondary">
            <Clock className="mr-1 h-3 w-3" />
            {jobTypeLabels[job.jobType]?.[language] || job.jobType}
          </Badge>
          <span className="text-xs text-muted-foreground">{postedAgo()}</span>
        </div>

        {/* Skills */}
        <div className="flex flex-wrap gap-1.5 mt-3">
          {job.skills.map((skill) => (
            <SkillBadge
              key={skill}
              skillId={skill}
              variant={userSkills.includes(skill) ? 'matched' : 'outline'}
            />
          ))}
        </div>

        {/* Description */}
        <p className="text-sm text-muted-foreground mt-3 line-clamp-2">
          {job.description}
        </p>

        {/* Apply Button */}
        {onApply && (
          <Button
            className={cn(
              'w-full mt-4 font-semibold',
              applied
                ? 'bg-success hover:bg-success/90'
                : 'gradient-primary hover:opacity-90'
            )}
            disabled={applied}
            onClick={() => !applied && onApply(job)}
          >
            {applied ? t('common.applied') : t('common.apply')}
          </Button>
        )}
      </CardContent>
    </Card>
  );
};
