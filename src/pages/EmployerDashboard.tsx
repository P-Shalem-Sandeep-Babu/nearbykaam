import React, { useState, useEffect } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { useAuth } from '@/contexts/AuthContext';
import { Header } from '@/components/Header';
import { BottomNav } from '@/components/BottomNav';
import { ApplicantCard } from '@/components/ApplicantCard';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Slider } from '@/components/ui/slider';
import {
  mockJobs,
  mockSeekers,
  skillOptions,
  businessTypes,
  Job,
  Application,
  calculateDistance,
  calculateMatchScore,
} from '@/data/mockData';
import {
  Zap,
  Briefcase,
  Users,
  CheckCircle2,
  Clock,
  BadgeCheck,
  MapPin,
  IndianRupee,
  Mic,
} from 'lucide-react';
import { toast } from 'sonner';
import { cn } from '@/lib/utils';

export const EmployerDashboard: React.FC = () => {
  const { t, language } = useLanguage();
  const { user, updateProfile } = useAuth();
  const [activeTab, setActiveTab] = useState('jobs');
  // Initialize with 2 demo posted jobs that have applicants
  const [myJobs, setMyJobs] = useState<Job[]>(() => {
    return mockJobs.filter(job => job.applicants.length > 0).slice(0, 2);
  });
  const [selectedJobId, setSelectedJobId] = useState<string | null>(null);
  const [userLocation, setUserLocation] = useState<{ lat: number; lng: number }>({
    lat: 17.3850,
    lng: 78.4867,
  });

  // Job posting form
  const [jobTitle, setJobTitle] = useState('');
  const [jobDescription, setJobDescription] = useState('');
  const [salary, setSalary] = useState('');
  const [salaryType, setSalaryType] = useState<'monthly' | 'daily'>('monthly');
  const [jobType, setJobType] = useState<'fulltime' | 'parttime' | 'daily' | 'temporary'>('fulltime');
  const [selectedSkills, setSelectedSkills] = useState<string[]>([]);
  const [hiringRadius, setHiringRadius] = useState([5]);
  const [isUrgent, setIsUrgent] = useState(false);

  // Profile state - must be at component level to avoid hooks error
  const [profileBusinessName, setProfileBusinessName] = useState(user?.businessName || '');
  const [profileBusinessType, setProfileBusinessType] = useState(user?.businessType || 'retail');
  const [profileLocation, setProfileLocation] = useState<'hyderabad' | 'secunderabad'>('hyderabad');

  // Get location on mount
  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => setUserLocation({ lat: pos.coords.latitude, lng: pos.coords.longitude }),
        () => {}
      );
    }
  }, []);

  // Generate mock applicants for a job
  const generateApplicants = (job: Job): Application[] => {
    return mockSeekers.map((seeker) => {
      const distance = calculateDistance(
        job.location.lat,
        job.location.lng,
        seeker.location.lat,
        seeker.location.lng
      );
      const matchScore = calculateMatchScore(seeker.skills, job.skills, distance, job.radius);

      return {
        id: `app_${seeker.id}_${job.id}`,
        jobId: job.id,
        seekerId: seeker.id,
        seekerName: seeker.name,
        seekerPhone: seeker.phone,
        skills: seeker.skills,
        availability: seeker.availability,
        distance,
        matchScore,
        status: 'applied' as const,
        appliedAt: new Date(Date.now() - Math.random() * 24 * 60 * 60 * 1000),
      };
    }).filter(app => app.distance <= job.radius + 5)
      .sort((a, b) => b.matchScore - a.matchScore);
  };

  const handlePostJob = () => {
    if (!jobTitle || !jobDescription || !salary) {
      toast.error(language === 'en' ? 'Please fill all fields' : 'सभी फ़ील्ड भरें');
      return;
    }

    const newJob: Job = {
      id: `job_${Date.now()}`,
      employerId: user?.id || '',
      employerName: user?.name || '',
      businessName: user?.businessName || 'My Business',
      businessType: user?.businessType || 'retail',
      title: jobTitle,
      description: jobDescription,
      salary: parseInt(salary),
      salaryType,
      jobType,
      skills: selectedSkills,
      location: { ...userLocation, address: 'Your Location' },
      radius: hiringRadius[0],
      isUrgent,
      isVerified: true,
      postedAt: new Date(),
      status: 'active',
      applicants: [],
    };

    // Add mock applicants
    newJob.applicants = generateApplicants(newJob);

    setMyJobs((prev) => [newJob, ...prev]);
    toast.success(language === 'en' ? 'Job posted successfully!' : 'नौकरी सफलतापूर्वक पोस्ट हुई!');

    // Reset form
    setJobTitle('');
    setJobDescription('');
    setSalary('');
    setSelectedSkills([]);
    setIsUrgent(false);
    setActiveTab('jobs');
  };

  const handleEmergencyHire = () => {
    setIsUrgent(true);
    toast.info(
      language === 'en'
        ? 'Emergency mode activated! Your job will be highlighted.'
        : 'इमरजेंसी मोड चालू! आपकी नौकरी हाइलाइट होगी।'
    );
  };

  const handleApplicantAction = (
    jobId: string,
    applicantId: string,
    action: 'shortlist' | 'hire'
  ) => {
    setMyJobs((prev) =>
      prev.map((job) => {
        if (job.id !== jobId) return job;
        return {
          ...job,
          applicants: job.applicants.map((app) => {
            if (app.id !== applicantId) return app;
            return { ...app, status: action === 'hire' ? 'hired' : 'shortlisted' };
          }),
        };
      })
    );

    const actionText = action === 'hire' 
      ? (language === 'en' ? 'Worker hired!' : 'कर्मचारी नियुक्त!')
      : (language === 'en' ? 'Worker shortlisted!' : 'कर्मचारी शॉर्टलिस्ट!');
    
    toast.success(actionText);
  };

  const renderJobsTab = () => (
    <div className="space-y-4 pb-20">
      <div className="flex items-center justify-between">
        <h2 className="font-semibold text-lg">{t('employer.myJobs')}</h2>
        <Badge variant="secondary">{myJobs.length} {language === 'en' ? 'active' : 'सक्रिय'}</Badge>
      </div>

      {myJobs.length > 0 ? (
        myJobs.map((job) => (
          <Card
            key={job.id}
            className={cn(
              'cursor-pointer transition-all hover:shadow-md',
              job.isUrgent && 'ring-2 ring-accent'
            )}
            onClick={() => {
              setSelectedJobId(job.id);
              setActiveTab('applicants');
            }}
          >
            <CardContent className="p-4">
              <div className="flex items-start justify-between">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    {job.isUrgent && (
                      <Badge className="bg-accent text-accent-foreground">
                        <Zap className="mr-1 h-3 w-3" />
                        {t('job.urgent')}
                      </Badge>
                    )}
                    <h3 className="font-semibold">{job.title}</h3>
                  </div>
                  <div className="flex items-center gap-3 text-sm text-muted-foreground">
                    <span>₹{job.salary.toLocaleString()}{job.salaryType === 'monthly' ? '/mo' : '/day'}</span>
                    <span className="flex items-center gap-1">
                      <MapPin className="h-3 w-3" />
                      {job.radius} km
                    </span>
                  </div>
                </div>
                <div className="text-right">
                  <div className="flex items-center gap-1 text-primary font-semibold">
                    <Users className="h-4 w-4" />
                    {job.applicants.length}
                  </div>
                  <span className="text-xs text-muted-foreground">
                    {language === 'en' ? 'applicants' : 'आवेदक'}
                  </span>
                </div>
              </div>
            </CardContent>
          </Card>
        ))
      ) : (
        <Card>
          <CardContent className="py-8 text-center">
            <Briefcase className="h-12 w-12 mx-auto text-muted-foreground mb-3" />
            <p className="text-muted-foreground">
              {language === 'en' ? 'No jobs posted yet' : 'अभी तक कोई नौकरी पोस्ट नहीं'}
            </p>
            <Button className="mt-4" onClick={() => setActiveTab('post')}>
              {t('employer.postJob')}
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  );

  const renderPostTab = () => (
    <div className="space-y-4 pb-20">
      <div className="flex items-center justify-between">
        <h2 className="font-semibold text-lg">{t('employer.postJob')}</h2>
        <Button
          variant={isUrgent ? 'default' : 'outline'}
          size="sm"
          className={cn(isUrgent && 'bg-accent hover:bg-accent/90')}
          onClick={handleEmergencyHire}
        >
          <Zap className="mr-1 h-4 w-4" />
          {t('job.emergency')}
        </Button>
      </div>

      {isUrgent && (
        <Card className="border-accent bg-accent/10">
          <CardContent className="p-3 flex items-center gap-2 text-sm">
            <Zap className="h-4 w-4 text-accent" />
            <span>{t('job.emergencyDesc')}</span>
          </CardContent>
        </Card>
      )}

      {/* Voice Input Concept */}
      <Card className="border-dashed">
        <CardContent className="p-4 text-center">
          <Button variant="outline" className="gap-2">
            <Mic className="h-4 w-4" />
            {language === 'en' ? 'Speak to post job' : 'बोलकर नौकरी पोस्ट करें'}
          </Button>
          <p className="text-xs text-muted-foreground mt-2">
            {language === 'en' ? '(Demo feature)' : '(डेमो फीचर)'}
          </p>
        </CardContent>
      </Card>

      {/* Job Title */}
      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-base">{t('job.title')}</CardTitle>
        </CardHeader>
        <CardContent>
          <Input
            value={jobTitle}
            onChange={(e) => setJobTitle(e.target.value)}
            placeholder={language === 'en' ? 'e.g., Sales Assistant' : 'जैसे, सेल्स असिस्टेंट'}
          />
        </CardContent>
      </Card>

      {/* Description */}
      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-base">{t('job.description')}</CardTitle>
        </CardHeader>
        <CardContent>
          <Textarea
            value={jobDescription}
            onChange={(e) => setJobDescription(e.target.value)}
            placeholder={language === 'en' ? 'Describe the job...' : 'नौकरी का विवरण...'}
            rows={3}
          />
        </CardContent>
      </Card>

      {/* Salary */}
      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-base">{t('job.salary')}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="flex gap-2">
            <div className="relative flex-1">
              <IndianRupee className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                type="number"
                value={salary}
                onChange={(e) => setSalary(e.target.value)}
                placeholder="15000"
                className="pl-9"
              />
            </div>
            <div className="flex rounded-lg border">
              <button
                className={cn(
                  'px-3 py-2 text-sm',
                  salaryType === 'monthly' ? 'bg-primary text-primary-foreground rounded-l-lg' : ''
                )}
                onClick={() => setSalaryType('monthly')}
              >
                /mo
              </button>
              <button
                className={cn(
                  'px-3 py-2 text-sm',
                  salaryType === 'daily' ? 'bg-primary text-primary-foreground rounded-r-lg' : ''
                )}
                onClick={() => setSalaryType('daily')}
              >
                /day
              </button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Job Type */}
      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-base">{t('job.type')}</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 gap-2">
            {(['fulltime', 'parttime', 'daily', 'temporary'] as const).map((type) => (
              <button
                key={type}
                onClick={() => setJobType(type)}
                className={cn(
                  'py-2 rounded-lg text-sm font-medium transition-all',
                  jobType === type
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

      {/* Skills */}
      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-base">{t('job.skills')}</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-2">
            {skillOptions.slice(0, 10).map((skill) => (
              <button
                key={skill.id}
                onClick={() =>
                  setSelectedSkills((prev) =>
                    prev.includes(skill.id)
                      ? prev.filter((s) => s !== skill.id)
                      : [...prev, skill.id]
                  )
                }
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
                {skill.label[language]}
              </button>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Hiring Radius */}
      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-base flex items-center justify-between">
            {t('job.radius')}
            <Badge variant="secondary">{hiringRadius[0]} km</Badge>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Slider
            value={hiringRadius}
            onValueChange={setHiringRadius}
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

      <Button className="w-full gradient-primary text-lg h-12" onClick={handlePostJob}>
        {t('employer.postJob')}
      </Button>
    </div>
  );

  const renderApplicantsTab = () => {
    const job = myJobs.find((j) => j.id === selectedJobId) || myJobs[0];

    if (!job) {
      return (
        <div className="pb-20">
          <Card>
            <CardContent className="py-8 text-center text-muted-foreground">
              {language === 'en' ? 'Post a job first to see applicants' : 'आवेदक देखने के लिए पहले नौकरी पोस्ट करें'}
            </CardContent>
          </Card>
        </div>
      );
    }

    const applicants = job.applicants;
    const hired = applicants.filter((a) => a.status === 'hired');
    const shortlisted = applicants.filter((a) => a.status === 'shortlisted');
    const pending = applicants.filter((a) => a.status === 'applied');

    return (
      <div className="space-y-4 pb-20">
        <div className="flex items-center justify-between">
          <h2 className="font-semibold text-lg">{job.title}</h2>
          <Badge variant="outline">{applicants.length} {t('employer.applicants')}</Badge>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-2">
          <Card className="bg-success/10 border-success/30">
            <CardContent className="p-3 text-center">
              <div className="text-xl font-bold text-success">{hired.length}</div>
              <div className="text-xs text-success">{t('employer.hired')}</div>
            </CardContent>
          </Card>
          <Card className="bg-warning/10 border-warning/30">
            <CardContent className="p-3 text-center">
              <div className="text-xl font-bold text-warning">{shortlisted.length}</div>
              <div className="text-xs text-warning">{t('employer.shortlisted')}</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-3 text-center">
              <div className="text-xl font-bold">{pending.length}</div>
              <div className="text-xs text-muted-foreground">{language === 'en' ? 'Pending' : 'पेंडिंग'}</div>
            </CardContent>
          </Card>
        </div>

        {/* Applicant List */}
        <div className="space-y-3">
          {applicants.map((applicant) => {
            const seeker = mockSeekers.find((s) => s.id === applicant.seekerId);

            return (
              <ApplicantCard
                key={applicant.id}
                applicant={applicant}
                seeker={seeker}
                jobSkills={job.skills}
                onShortlist={() => handleApplicantAction(job.id, applicant.id, 'shortlist')}
                onHire={() => handleApplicantAction(job.id, applicant.id, 'hire')}
                onCall={() => toast.info(`Calling ${applicant.seekerPhone}`)}
                onChat={() => toast.info('Chat feature coming soon!')}
              />
            );
          })}
        </div>
      </div>
    );
  };

  const renderProfileTab = () => {
    const handleSave = () => {
      updateProfile({ businessName: profileBusinessName, businessType: profileBusinessType });
      toast.success(language === 'en' ? 'Profile updated!' : language === 'hi' ? 'प्रोफाइल अपडेट हुई!' : 'ప్రొఫైల్ అప్‌డేట్ అయింది!');
    };

    return (
      <div className="space-y-4 pb-20">
        <h2 className="font-semibold text-lg">{t('employer.profile')}</h2>

        {/* Verified Badge */}
        <Card className="border-success bg-success/5">
          <CardContent className="p-4 flex items-center gap-3">
            <BadgeCheck className="h-8 w-8 text-success" />
            <div>
              <div className="font-semibold text-success">{t('employer.verified')}</div>
              <div className="text-xs text-muted-foreground">
                {language === 'en' ? 'Your business is verified' : language === 'hi' ? 'आपका व्यापार सत्यापित है' : 'మీ వ్యాపారం ధృవీకరించబడింది'}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Stats */}
        <div className="grid grid-cols-2 gap-3">
          <Card>
            <CardContent className="p-4 text-center">
              <Briefcase className="h-6 w-6 mx-auto text-primary mb-1" />
              <div className="text-2xl font-bold">{myJobs.length}</div>
              <div className="text-xs text-muted-foreground">
                {language === 'en' ? 'Jobs Posted' : language === 'hi' ? 'नौकरियां पोस्ट' : 'పోస్ట్ చేసిన ఉద్యోగాలు'}
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 text-center">
              <Users className="h-6 w-6 mx-auto text-success mb-1" />
              <div className="text-2xl font-bold">
                {myJobs.reduce((acc, job) => acc + job.applicants.filter((a) => a.status === 'hired').length, 0)}
              </div>
              <div className="text-xs text-muted-foreground">
                {language === 'en' ? 'Hired' : language === 'hi' ? 'नियुक्त' : 'నియమించబడినవి'}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Phone Number - Read Only */}
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-base">{language === 'en' ? 'Phone Number' : language === 'hi' ? 'फोन नंबर' : 'ఫోన్ నంబర్'}</CardTitle>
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
            <CardTitle className="text-base">{language === 'en' ? 'Role' : language === 'hi' ? 'भूमिका' : 'పాత్ర'}</CardTitle>
          </CardHeader>
          <CardContent>
            <Badge className="bg-primary/10 text-primary hover:bg-primary/20">
              {language === 'en' ? 'Employer' : language === 'hi' ? 'नियोक्ता' : 'యజమాని'}
            </Badge>
          </CardContent>
        </Card>

        {/* Business Name */}
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-base">{t('employer.businessName')}</CardTitle>
          </CardHeader>
          <CardContent>
            <Input
              value={profileBusinessName}
              onChange={(e) => setProfileBusinessName(e.target.value)}
              placeholder={language === 'en' ? 'Your business name' : language === 'hi' ? 'आपके व्यापार का नाम' : 'మీ వ్యాపార పేరు'}
            />
          </CardContent>
        </Card>

        {/* Business Type */}
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-base">{t('employer.businessType')}</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-2">
              {businessTypes.slice(0, 6).map((type) => (
                <button
                  key={type.id}
                  onClick={() => setProfileBusinessType(type.id)}
                  className={cn(
                    'py-2 px-3 rounded-lg text-sm font-medium transition-all text-left',
                    profileBusinessType === type.id
                      ? 'bg-primary text-primary-foreground'
                      : 'bg-secondary text-secondary-foreground hover:bg-secondary/80'
                  )}
                >
                  {type.label[language as keyof typeof type.label] || type.label.en}
                </button>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Business Location */}
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-base">{language === 'en' ? 'Business Location' : language === 'hi' ? 'व्यापार का स्थान' : 'వ్యాపార స్థానం'}</CardTitle>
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
                {language === 'en' ? 'Hyderabad' : language === 'hi' ? 'हैदराबाद' : 'హైదరాబాద్'}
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
                {language === 'en' ? 'Secunderabad' : language === 'hi' ? 'सिकंदराबाद' : 'సికింద్రాబాద్'}
              </button>
            </div>
          </CardContent>
        </Card>

        <Button className="w-full gradient-primary" onClick={handleSave}>
          {language === 'en' ? 'Update Profile' : language === 'hi' ? 'प्रोफाइल अपडेट करें' : 'ప్రొఫైల్ అప్‌డేట్ చేయండి'}
        </Button>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container py-4">
        {activeTab === 'jobs' && renderJobsTab()}
        {activeTab === 'post' && renderPostTab()}
        {activeTab === 'applicants' && renderApplicantsTab()}
        {activeTab === 'profile' && renderProfileTab()}
      </main>
      <BottomNav activeTab={activeTab} onTabChange={setActiveTab} />
    </div>
  );
};
