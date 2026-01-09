import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useLanguage } from '@/contexts/LanguageContext';
import { Application, Seeker, skillOptions } from '@/data/mockData';
import { MatchScoreBadge } from './MatchScoreBadge';
import { SkillBadge } from './SkillBadge';
import {
  MapPin,
  Phone,
  MessageCircle,
  Star,
  Briefcase,
  UserCheck,
  CheckCircle2,
} from 'lucide-react';
import { cn } from '@/lib/utils';

interface ApplicantCardProps {
  applicant: Application;
  seeker?: Seeker;
  jobSkills?: string[];
  onShortlist?: () => void;
  onHire?: () => void;
  onCall?: () => void;
  onChat?: () => void;
}

export const ApplicantCard: React.FC<ApplicantCardProps> = ({
  applicant,
  seeker,
  jobSkills = [],
  onShortlist,
  onHire,
  onCall,
  onChat,
}) => {
  const { t, language } = useLanguage();

  const availabilityLabels: Record<string, Record<'en' | 'hi', string>> = {
    fulltime: { en: 'Full-time', hi: 'पूर्णकालिक' },
    parttime: { en: 'Part-time', hi: 'अंशकालिक' },
    daily: { en: 'Daily wage', hi: 'दैनिक' },
  };

  const statusColors: Record<string, string> = {
    applied: 'bg-muted text-muted-foreground',
    shortlisted: 'bg-warning/20 text-warning-foreground border-warning',
    hired: 'bg-success/20 text-success border-success',
    completed: 'bg-primary/20 text-primary border-primary',
  };

  return (
    <Card className="overflow-hidden animate-slide-up">
      <CardContent className="p-4">
        {/* Header */}
        <div className="flex items-start justify-between gap-3">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-1">
              <h3 className="font-semibold text-lg">{applicant.seekerName}</h3>
              {applicant.status !== 'applied' && (
                <Badge
                  variant="outline"
                  className={cn('text-xs', statusColors[applicant.status])}
                >
                  {applicant.status === 'shortlisted' && <UserCheck className="mr-1 h-3 w-3" />}
                  {applicant.status === 'hired' && <CheckCircle2 className="mr-1 h-3 w-3" />}
                  {t(`status.${applicant.status}`)}
                </Badge>
              )}
            </div>

            {/* Stats */}
            <div className="flex items-center gap-3 text-sm text-muted-foreground">
              {seeker && (
                <>
                  <div className="flex items-center gap-1">
                    <Star className="h-3.5 w-3.5 text-warning fill-warning" />
                    <span>{seeker.rating.toFixed(1)}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Briefcase className="h-3.5 w-3.5" />
                    <span>
                      {seeker.jobsCompleted} {language === 'en' ? 'jobs' : 'काम'}
                    </span>
                  </div>
                </>
              )}
            </div>
          </div>

          <MatchScoreBadge score={applicant.matchScore} size="sm" />
        </div>

        {/* Distance & Availability */}
        <div className="flex items-center gap-4 mt-3 text-sm">
          <div className="flex items-center gap-1.5 text-primary font-medium">
            <MapPin className="h-4 w-4" />
            <span>{applicant.distance} {t('common.km')}</span>
          </div>
          <Badge variant="secondary">
            {availabilityLabels[applicant.availability]?.[language] || applicant.availability}
          </Badge>
        </div>

        {/* Skills */}
        <div className="flex flex-wrap gap-1.5 mt-3">
          {applicant.skills.map((skill) => (
            <SkillBadge
              key={skill}
              skillId={skill}
              variant={jobSkills.includes(skill) ? 'matched' : 'outline'}
            />
          ))}
        </div>

        {/* Actions */}
        <div className="flex gap-2 mt-4">
          {applicant.status === 'applied' && onShortlist && (
            <Button
              variant="outline"
              size="sm"
              className="flex-1"
              onClick={onShortlist}
            >
              <UserCheck className="mr-1.5 h-4 w-4" />
              {t('action.shortlist')}
            </Button>
          )}

          {(applicant.status === 'applied' || applicant.status === 'shortlisted') && onHire && (
            <Button
              size="sm"
              className="flex-1 gradient-success hover:opacity-90"
              onClick={onHire}
            >
              <CheckCircle2 className="mr-1.5 h-4 w-4" />
              {t('action.hire')}
            </Button>
          )}

          {onCall && (
            <Button variant="outline" size="icon" onClick={onCall}>
              <Phone className="h-4 w-4" />
            </Button>
          )}

          {onChat && (
            <Button variant="outline" size="icon" onClick={onChat}>
              <MessageCircle className="h-4 w-4" />
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  );
};
