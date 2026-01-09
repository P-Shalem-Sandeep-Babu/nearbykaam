import React, { useState, useEffect } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { useAuth } from '@/contexts/AuthContext';
import { Header } from '@/components/Header';
import { BottomNav } from '@/components/BottomNav';
import { JobCard } from '@/components/JobCard';
import { SkillBadge } from '@/components/SkillBadge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import {
  mockJobs,
  skillOptions,
  Job,
  calculateDistance,
} from '@/data/mockData';
import {
  MapPin,
  Search,
  Sliders,
  CheckCircle2,
  Clock,
  Star,
  Briefcase,
  Phone,
  User,
  Navigation,
} from 'lucide-react';
import { toast } from 'sonner';
import { cn } from '@/lib/utils';
import { Slider } from '@/components/ui/slider';

export const SeekerDashboard: React.FC = () => {
  const { t, language } = useLanguage();
  const { user, updateProfile } = useAuth();
  const [activeTab, setActiveTab] = useState('jobs');
  const [searchQuery, setSearchQuery] = useState('');
  const [appliedJobs, setAppliedJobs] = useState<string[]>([]);
  const [userLocation, setUserLocation] = useState<{ lat: number; lng: number } | null>(null);

  // Profile state - must be at component level to avoid hooks error
  const [profileName, setProfileName] = useState(user?.name || '');
  const [selectedSkills, setSelectedSkills] = useState<string[]>(user?.skills || []);
  const [availability, setAvailability] = useState(user?.availability || 'fulltime');
  const [workRadius, setWorkRadius] = useState([5]);
  const [jobPreferences, setJobPreferences] = useState('');
  const [profileLocation, setProfileLocation] = useState<'hyderabad' | 'secunderabad'>('hyderabad');

  // Get user location on mount
  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          setUserLocation({ lat: pos.coords.latitude, lng: pos.coords.longitude });
          updateProfile({
            location: {
              lat: pos.coords.latitude,
              lng: pos.coords.longitude,
              address: 'Hyderabad',
            },
          });
        },
        () => {
          // Fallback to demo location (Hyderabad)
          setUserLocation({ lat: 17.3850, lng: 78.4867 });
        }
      );
    }
  }, []);

  const handleApply = (job: Job) => {
    setAppliedJobs((prev) => [...prev, job.id]);
    toast.success(
      language === 'en'
        ? `Applied to ${job.title} at ${job.businessName}`
        : `${job.businessName} में ${job.title} के लिए आवेदन किया`
    );
  };

  // Filter and sort jobs
  const filteredJobs = mockJobs
    .filter((job) => {
      if (!searchQuery) return true;
      const query = searchQuery.toLowerCase();
      return (
        job.title.toLowerCase().includes(query) ||
        job.businessName.toLowerCase().includes(query) ||
        job.skills.some((s) => s.includes(query))
      );
    })
    .map((job) => ({
      ...job,
      distance: userLocation
        ? calculateDistance(userLocation.lat, userLocation.lng, job.location.lat, job.location.lng)
        : 999,
    }))
    .sort((a, b) => {
      // Urgent first, then by distance
      if (a.isUrgent && !b.isUrgent) return -1;
      if (!a.isUrgent && b.isUrgent) return 1;
      return a.distance - b.distance;
    });

  const renderJobsTab = () => (
    <div className="space-y-4">
      {/* Search */}
      <div className="flex gap-2">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder={t('search.placeholder')}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && e.currentTarget.blur()}
            className="pl-10"
          />
        </div>
        <Button variant="outline" size="icon">
          <Sliders className="h-4 w-4" />
        </Button>
      </div>

      {/* Location Status */}
      <div className="flex items-center gap-2 text-sm text-muted-foreground">
        <MapPin className="h-4 w-4 text-primary" />
        <span>
          {userLocation
            ? t('location.showingNearby')
            : t('location.gettingLocation')}
        </span>
      </div>

      {/* Job List */}
      <div className="space-y-3 pb-20">
        {filteredJobs.length > 0 ? (
          filteredJobs.map((job) => (
            <JobCard
              key={job.id}
              job={job}
              userLocation={userLocation || undefined}
              userSkills={user?.skills || []}
              onApply={handleApply}
              applied={appliedJobs.includes(job.id)}
            />
          ))
        ) : (
          <Card>
            <CardContent className="py-8 text-center text-muted-foreground">
              {t('seeker.noJobs')}
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );

  const renderHistoryTab = () => (
    <div className="space-y-4 pb-20">
      <h2 className="font-semibold text-lg">{t('seeker.jobHistory')}</h2>

      {appliedJobs.length > 0 ? (
        appliedJobs.map((jobId) => {
          const job = mockJobs.find((j) => j.id === jobId);
          if (!job) return null;

          return (
            <Card key={jobId}>
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-medium">{job.title}</h3>
                    <p className="text-sm text-muted-foreground">{job.businessName}</p>
                  </div>
                  <Badge variant="secondary">
                    <Clock className="mr-1 h-3 w-3" />
                    {t('status.reviewing')}
                  </Badge>
                </div>
              </CardContent>
            </Card>
          );
        })
      ) : (
        <Card>
          <CardContent className="py-8 text-center text-muted-foreground">
            {t('location.noApplications')}
          </CardContent>
        </Card>
      )}
    </div>
  );

  const renderProfileTab = () => {
    const toggleSkill = (skillId: string) => {
      setSelectedSkills((prev) =>
        prev.includes(skillId) ? prev.filter((s) => s !== skillId) : [...prev, skillId]
      );
    };

    const handleSave = () => {
      updateProfile({ name: profileName, skills: selectedSkills, availability });
      toast.success(t('profile.updated'));
    };

    return (
      <div className="space-y-4 pb-20">
        <h2 className="font-semibold text-lg">{t('seeker.profile')}</h2>

        {/* Stats */}
        <div className="grid grid-cols-2 gap-3">
          <Card>
            <CardContent className="p-4 text-center">
              <Star className="h-6 w-6 mx-auto text-warning mb-1" />
              <div className="text-2xl font-bold">4.5</div>
              <div className="text-xs text-muted-foreground">
                {t('profile.rating')}
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 text-center">
              <Briefcase className="h-6 w-6 mx-auto text-primary mb-1" />
              <div className="text-2xl font-bold">{appliedJobs.length}</div>
              <div className="text-xs text-muted-foreground">
                {t('profile.applied')}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Phone Number - Read Only */}
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-base flex items-center gap-2">
              <Phone className="h-4 w-4" />
              {t('profile.phone')}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-2 text-muted-foreground bg-secondary/50 rounded-lg px-3 py-2">
              <span>{user?.phone || '+91 98765 43210'}</span>
              <Badge variant="outline" className="ml-auto text-xs">
                {language === 'en' ? 'Verified' : language === 'hi' ? 'सत्यापित' : 'ధృవీకరించబడింది'}
              </Badge>
            </div>
          </CardContent>
        </Card>

        {/* Role - Read Only */}
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-base flex items-center gap-2">
              <User className="h-4 w-4" />
              {t('profile.role')}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <Badge className="bg-primary/10 text-primary hover:bg-primary/20">
              {t('profile.jobSeeker')}
            </Badge>
          </CardContent>
        </Card>

        {/* Name */}
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-base">{t('seeker.name')}</CardTitle>
          </CardHeader>
          <CardContent>
            <Input
              value={profileName}
              onChange={(e) => setProfileName(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSave()}
              placeholder={t('profile.enterName')}
            />
          </CardContent>
        </Card>

        {/* Current Location */}
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-base flex items-center gap-2">
              <MapPin className="h-4 w-4" />
              {t('profile.location')}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex gap-2">
              <button
                onClick={() => setProfileLocation('hyderabad')}
                className={cn(
                  'flex-1 py-2 rounded-lg text-sm font-medium transition-all',
                  profileLocation === 'hyderabad'
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-secondary text-secondary-foreground hover:bg-secondary/80'
                )}
              >
                {t('profile.hyderabad')}
              </button>
              <button
                onClick={() => setProfileLocation('secunderabad')}
                className={cn(
                  'flex-1 py-2 rounded-lg text-sm font-medium transition-all',
                  profileLocation === 'secunderabad'
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-secondary text-secondary-foreground hover:bg-secondary/80'
                )}
              >
                {t('profile.secunderabad')}
              </button>
            </div>
          </CardContent>
        </Card>

        {/* Preferred Work Radius */}
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-base flex items-center justify-between">
              <span className="flex items-center gap-2">
                <Navigation className="h-4 w-4" />
                {t('profile.workRadius')}
              </span>
              <Badge variant="secondary">{workRadius[0]} km</Badge>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <Slider
              value={workRadius}
              onValueChange={setWorkRadius}
              max={20}
              min={1}
              step={1}
            />
            <div className="flex justify-between text-xs text-muted-foreground mt-2">
              <span>1 km</span>
              <span>20 km</span>
            </div>
          </CardContent>
        </Card>

        {/* Skills */}
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-base">{t('seeker.skills')}</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-2">
              {skillOptions.map((skill) => (
                <button
                  key={skill.id}
                  onClick={() => toggleSkill(skill.id)}
                  className={cn(
                    'px-3 py-1.5 rounded-full text-sm font-medium transition-all',
                    selectedSkills.includes(skill.id)
                      ? 'bg-primary text-primary-foreground'
                      : 'bg-secondary text-secondary-foreground hover:bg-secondary/80'
                  )}
                >
                  {selectedSkills.includes(skill.id) && (
                    <CheckCircle2 className="inline mr-1 h-3 w-3" />
                  )}
                  {skill.label[language as keyof typeof skill.label] || skill.label.en}
                </button>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Availability */}
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-base">{t('seeker.availability')}</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex gap-2">
              {['fulltime', 'parttime', 'daily'].map((type) => (
                <button
                  key={type}
                  onClick={() => setAvailability(type)}
                  className={cn(
                    'flex-1 py-2 rounded-lg text-sm font-medium transition-all',
                    availability === type
                      ? 'bg-primary text-primary-foreground'
                      : 'bg-secondary text-secondary-foreground hover:bg-secondary/80'
                  )}
                >
                  {t(`seeker.${type === 'daily' ? 'dailyWage' : type}`)}
                </button>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Job Preferences (Optional) */}
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-base">{t('profile.jobPreferences')}</CardTitle>
          </CardHeader>
          <CardContent>
            <Input
              value={jobPreferences}
              onChange={(e) => setJobPreferences(e.target.value)}
              placeholder={language === 'en' ? 'e.g., Day shift only, near bus stop...' : language === 'hi' ? 'जैसे, दिन की शिफ्ट, बस स्टॉप के पास...' : 'ఉదా., రోజు షిఫ్ట్ మాత్రమే, బస్ స్టాప్ దగ్గర...'}
            />
          </CardContent>
        </Card>

        <Button className="w-full gradient-primary" onClick={handleSave}>
          {t('profile.update')}
        </Button>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container py-4">
        {activeTab === 'jobs' && renderJobsTab()}
        {activeTab === 'history' && renderHistoryTab()}
        {activeTab === 'profile' && renderProfileTab()}
      </main>
      <BottomNav activeTab={activeTab} onTabChange={setActiveTab} />
    </div>
  );
};
