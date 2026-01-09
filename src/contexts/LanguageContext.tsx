import React, { createContext, useContext, useState, ReactNode } from 'react';

type Language = 'en' | 'hi' | 'te';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const translations: Record<string, Record<Language, string>> = {
  // Common
  'app.name': { en: 'NearbyKaam', hi: 'नियरबाईकाम', te: 'నియర్‌బైకామ్' },
  'app.tagline': { en: 'Find local work. Hire local talent.', hi: 'स्थानीय काम खोजें। स्थानीय प्रतिभा नियुक्त करें।', te: 'స్థానిక పని కనుగొనండి. స్థానిక ప్రతిభను నియమించుకోండి.' },
  'common.continue': { en: 'Continue', hi: 'जारी रखें', te: 'కొనసాగించు' },
  'common.save': { en: 'Save', hi: 'सेव करें', te: 'సేవ్ చేయండి' },
  'common.cancel': { en: 'Cancel', hi: 'रद्द करें', te: 'రద్దు చేయండి' },
  'common.search': { en: 'Search', hi: 'खोजें', te: 'వెతకండి' },
  'common.apply': { en: 'Apply Now', hi: 'अभी आवेदन करें', te: 'ఇప్పుడే దరఖాస్తు చేయండి' },
  'common.applied': { en: 'Applied', hi: 'आवेदन किया', te: 'దరఖాస్తు చేసారు' },
  'common.loading': { en: 'Loading...', hi: 'लोड हो रहा है...', te: 'లోడ్ అవుతోంది...' },
  'common.logout': { en: 'Logout', hi: 'लॉग आउट', te: 'లాగ్ అవుట్' },
  'common.km': { en: 'km away', hi: 'किमी दूर', te: 'కి.మీ దూరంలో' },
  'common.perMonth': { en: '/month', hi: '/महीना', te: '/నెల' },
  'common.perDay': { en: '/day', hi: '/दिन', te: '/రోజు' },

  // Auth
  'auth.title': { en: 'Login to NearbyKaam', hi: 'NearbyKaam में लॉगिन करें', te: 'NearbyKaam లో లాగిన్ అవ్వండి' },
  'auth.phone': { en: 'Phone Number', hi: 'फोन नंबर', te: 'ఫోన్ నంబర్' },
  'auth.sendOtp': { en: 'Send OTP', hi: 'OTP भेजें', te: 'OTP పంపండి' },
  'auth.enterOtp': { en: 'Enter OTP', hi: 'OTP दर्ज करें', te: 'OTP నమోదు చేయండి' },
  'auth.verifyOtp': { en: 'Verify OTP', hi: 'OTP सत्यापित करें', te: 'OTP ధృవీకరించండి' },
  'auth.otpSent': { en: 'OTP sent to', hi: 'OTP भेजा गया', te: 'OTP పంపబడింది' },
  'auth.demoOtp': { en: 'Demo OTP: 1234', hi: 'डेमो OTP: 1234', te: 'డెమో OTP: 1234' },
  'auth.changeNumber': { en: 'Change number', hi: 'नंबर बदलें', te: 'నంబర్ మార్చండి' },

  // Role Selection
  'role.title': { en: 'I am looking to...', hi: 'मैं चाहता/चाहती हूं...', te: 'నేను చూస్తున్నాను...' },
  'role.findWork': { en: 'Find Work', hi: 'काम खोजना', te: 'పని కనుగొనడం' },
  'role.findWorkDesc': { en: 'Browse local jobs near you', hi: 'अपने पास नौकरियां खोजें', te: 'మీ సమీపంలో ఉద్యోగాలు చూడండి' },
  'role.hireWorkers': { en: 'Hire Workers', hi: 'कर्मचारी नियुक्त करना', te: 'కార్మికులను నియమించుకోండి' },
  'role.hireWorkersDesc': { en: 'Post jobs and find local talent', hi: 'नौकरी पोस्ट करें और स్थानిक प्रतिभा खोजें', te: 'ఉద్యోగాలు పోస్ట్ చేసి స్థానిక ప్రతిభను కనుగొనండి' },

  // Job Seeker
  'seeker.profile': { en: 'My Profile', hi: 'मेरी प्रोफाइल', te: 'నా ప్రొఫైల్' },
  'seeker.name': { en: 'Full Name', hi: 'पूरा नाम', te: 'పూర్తి పేరు' },
  'seeker.skills': { en: 'Your Skills', hi: 'आपके कौशल', te: 'మీ నైపుణ్యాలు' },
  'seeker.availability': { en: 'Availability', hi: 'उपलब्धता', te: 'అందుబాటు' },
  'seeker.fullTime': { en: 'Full-time', hi: 'पूर्णकालिक', te: 'పూర్తి సమయం' },
  'seeker.partTime': { en: 'Part-time', hi: 'अंशकालिक', te: 'పార్ట్ టైమ్' },
  'seeker.dailyWage': { en: 'Daily wage', hi: 'दैनिक मजदूरी', te: 'రోజువారీ వేతనం' },
  'seeker.nearbyJobs': { en: 'Jobs Near You', hi: 'आपके पास नौकरियां', te: 'మీ సమీపంలో ఉద్యోగాలు' },
  'seeker.jobHistory': { en: 'Job History', hi: 'कार्य इतिहास', te: 'ఉద్యోగ చరిత్ర' },
  'seeker.noJobs': { en: 'No jobs found nearby', hi: 'आस-पास कोई नौकरी नहीं मिली', te: 'సమీపంలో ఉద్యోగాలు కనుగొనబడలేదు' },
  'seeker.temporary': { en: 'Temporary', hi: 'अस्थायी', te: 'తాత్కాలిక' },
  'seeker.fulltime': { en: 'Full-time', hi: 'पूर्णकालिक', te: 'పూర్తి సమయం' },
  'seeker.parttime': { en: 'Part-time', hi: 'अंशकालिक', te: 'పార్ట్ టైమ్' },

  // Employer
  'employer.profile': { en: 'Business Profile', hi: 'व्यापार प्रोफाइल', te: 'వ్యాపార ప్రొఫైల్' },
  'employer.businessName': { en: 'Business Name', hi: 'व्यापार का नाम', te: 'వ్యాపార పేరు' },
  'employer.businessType': { en: 'Business Type', hi: 'व्यापार का प्रकार', te: 'వ్యాపార రకం' },
  'employer.postJob': { en: 'Post a Job', hi: 'नौकरी पोस్ट करें', te: 'ఉద్యోగం పోస్ట్ చేయండి' },
  'employer.myJobs': { en: 'My Job Posts', hi: 'मेरी నौకరी పోస్ట్', te: 'నా ఉద్యోగ పోస్ట్‌లు' },
  'employer.applicants': { en: 'Applicants', hi: 'आवेदक', te: 'దరఖాస్తుదారులు' },
  'employer.shortlisted': { en: 'Shortlisted', hi: 'शॉర्टలిస్ట్‌డ్', te: 'షార్ట్‌లిస్ట్ చేయబడింది' },
  'employer.hired': { en: 'Hired', hi: 'నియుక్త', te: 'నియమించబడింది' },
  'employer.verified': { en: 'Verified Employer', hi: 'సत్యాపిత నియోక్త', te: 'ధృవీకరించబడిన యజమాని' },

  // Job Posting
  'job.title': { en: 'Job Title', hi: 'నౌకరी కా శీర్షక', te: 'ఉద్యోగ శీర్షిక' },
  'job.description': { en: 'Job Description', hi: 'నౌకరी వివరణ', te: 'ఉద్యోగ వివరణ' },
  'job.salary': { en: 'Salary', hi: 'వేతనం', te: 'జీతం' },
  'job.type': { en: 'Job Type', hi: 'నౌకరీ కా ప్రకార్', te: 'ఉద్యోగ రకం' },
  'job.skills': { en: 'Required Skills', hi: 'ఆవశ్యక కౌశల్', te: 'అవసరమైన నైపుణ్యాలు' },
  'job.radius': { en: 'Hiring Radius', hi: 'నియుక్తి దాయరా', te: 'నియామక పరిధి' },
  'job.posted': { en: 'Posted', hi: 'పోస్ట్ కియా గయా', te: 'పోస్ట్ చేయబడింది' },
  'job.urgent': { en: 'URGENT', hi: 'తురంత్', te: 'అత్యవసరం' },
  'job.emergency': { en: 'Emergency Hiring', hi: 'ఆపాత్కాలిన నియుక్తి', te: 'అత్యవసర నియామకం' },
  'job.emergencyDesc': { en: 'Need someone immediately?', hi: 'తురంత్ కిసీ కీ జరూరత్ హై?', te: 'వెంటనే ఎవరైనా కావాలా?' },

  // Matching
  'match.score': { en: 'Match Score', hi: 'మ్యాచ్ స్కోర్', te: 'మ్యాచ్ స్కోర్' },
  'match.distance': { en: 'Distance', hi: 'దూరీ', te: 'దూరం' },
  'match.skills': { en: 'Skills Match', hi: 'కౌశల్ మ్యాచ్', te: 'నైపుణ్యాల మ్యాచ్' },
  'match.excellent': { en: 'Excellent Match', hi: 'ఉత్కృష్ట మ్యాచ్', te: 'అద్భుతమైన మ్యాచ్' },
  'match.good': { en: 'Good Match', hi: 'అచ్ఛా మ్యాచ్', te: 'మంచి మ్యాచ్' },

  // Actions
  'action.call': { en: 'Call', hi: 'కాల్ కరేం', te: 'కాల్ చేయండి' },
  'action.chat': { en: 'Chat', hi: 'చాట్ కరేం', te: 'చాట్ చేయండి' },
  'action.shortlist': { en: 'Shortlist', hi: 'షార్ట్‌లిస్ట్', te: 'షార్ట్‌లిస్ట్' },
  'action.hire': { en: 'Hire', hi: 'నియుక్త కరేం', te: 'నియమించుకోండి' },
  'action.rate': { en: 'Rate Worker', hi: 'కర్మచారీ కో రేట్ కరేం', te: 'కార్మికుడిని రేట్ చేయండి' },
  'action.rehire': { en: 'Re-hire', hi: 'ఫిర్ సే నియుక్త కరేం', te: 'మళ్ళీ నియమించుకోండి' },

  // Status
  'status.posted': { en: 'Posted', hi: 'పోస్ట్ కియా', te: 'పోస్ట్ చేయబడింది' },
  'status.reviewing': { en: 'Reviewing', hi: 'సమీక్షా మేం', te: 'సమీక్షలో' },
  'status.shortlisted': { en: 'Shortlisted', hi: 'షార్ట్‌లిస్ట్‌డ్', te: 'షార్ట్‌లిస్ట్ చేయబడింది' },
  'status.hired': { en: 'Hired', hi: 'నియుక్త', te: 'నియమించబడింది' },
  'status.working': { en: 'Working', hi: 'కామ్ పర్', te: 'పని చేస్తోంది' },
  'status.completed': { en: 'Completed', hi: 'పూర్ణ', te: 'పూర్తయింది' },

  // Location
  'location.showingNearby': { en: 'Showing jobs near you', hi: 'ఆప్‌కే పాస్ కీ నౌకరియాం దిఖా రహే హైం', te: 'మీ సమీపంలో ఉద్యోగాలు చూపిస్తోంది' },
  'location.gettingLocation': { en: 'Getting your location...', hi: 'ఆప్‌కీ లొకేషన్ లే రహే హైం...', te: 'మీ స్థానాన్ని పొందుతోంది...' },
  'location.noApplications': { en: 'No applications yet', hi: 'అభీ తక్ కోయీ ఆవేదన్ నహీం', te: 'ఇంకా దరఖాస్తులు లేవు' },

  // Employer Dashboard
  'employer.active': { en: 'active', hi: 'సక్రియ', te: 'సక్రియం' },
  'employer.noJobsPosted': { en: 'No jobs posted yet', hi: 'అభీ తక్ కోయీ నౌకరీ పోస్ట్ నహీం', te: 'ఇంకా ఉద్యోగాలు పోస్ట్ చేయలేదు' },
  'employer.postFirstJob': { en: 'Post a job first to see applicants', hi: 'ఆవేదక్ దేఖ్‌నే కే లియే పహ్‌లే నౌకరీ పోస్ట్ కరేం', te: 'దరఖాస్తుదారులను చూడటానికి ముందుగా ఉద్యోగం పోస్ట్ చేయండి' },
  'employer.pending': { en: 'Pending', hi: 'పెండింగ్', te: 'పెండింగ్' },

  // Profile
  'profile.rating': { en: 'Rating', hi: 'रेटिंग', te: 'రేటింగ్' },
  'profile.applied': { en: 'Applied', hi: 'आवेदन', te: 'దరఖాస్తు చేసారు' },
  'profile.enterName': { en: 'Enter your name', hi: 'अपना नाम दर्ज करें', te: 'మీ పేరు నమోదు చేయండి' },
  'profile.updated': { en: 'Profile updated!', hi: 'प्रोफाइल अपडेट हुई!', te: 'ప్రొఫైల్ అప్‌డేట్ అయింది!' },
  'profile.phone': { en: 'Phone Number', hi: 'फोन नंबर', te: 'ఫోన్ నంబర్' },
  'profile.role': { en: 'Role', hi: 'भूमिका', te: 'పాత్ర' },
  'profile.jobSeeker': { en: 'Job Seeker', hi: 'नौकरी खोजने वाला', te: 'ఉద్యోగ కోరుకునేవారు' },
  'profile.employer': { en: 'Employer', hi: 'नियोक्ता', te: 'యజమాని' },
  'profile.location': { en: 'Current Location', hi: 'वर्तमान स्थान', te: 'ప్రస్తుత స్థానం' },
  'profile.workRadius': { en: 'Preferred Work Radius', hi: 'पसंदीदा कार्य दायरा', te: 'ఇష్టమైన పని పరిధి' },
  'profile.jobPreferences': { en: 'Job Preferences (Optional)', hi: 'नौकरी प्राथमिकताएं (वैकल्पिक)', te: 'ఉద్యోగ ప్రాధాన్యతలు (ఐచ్ఛికం)' },
  'profile.businessLocation': { en: 'Business Location', hi: 'व्यापार का स्थान', te: 'వ్యాపార స్థానం' },
  'profile.update': { en: 'Update Profile', hi: 'प्रोफाइल अपडेट करें', te: 'ప్రొఫైల్ అప్‌డేట్ చేయండి' },
  'profile.hyderabad': { en: 'Hyderabad', hi: 'हैदराबाद', te: 'హైదరాబాద్' },
  'profile.secunderabad': { en: 'Secunderabad', hi: 'सिकंदराबाद', te: 'సికింద్రాబాద్' },

  // Search
  'search.placeholder': { en: 'Search jobs, skills...', hi: 'नौकरी, कौशल खोजें...', te: 'ఉద్యోగాలు, నైపుణ్యాలు వెతకండి...' },

  // Job posting
  'job.placeholder.title': { en: 'e.g., Sales Assistant', hi: 'जैसे, सेल्स असिस्टेंट', te: 'ఉదా., సేల్స్ అసిస్టెంట్' },
  'job.placeholder.description': { en: 'Describe the job...', hi: 'नौकरी का विवरण...', te: 'ఉద్యోగాన్ని వివరించండి...' },
  'job.speakToPost': { en: 'Speak to post job', hi: 'बोलकर नौकरी पोस्ट करें', te: 'ఉద్యోగం పోస్ట్ చేయడానికి మాట్లాడండి' },
  'job.demoFeature': { en: '(Demo feature)', hi: '(डेमो फीचर)', te: '(డెమో ఫీచర్)' },
  'job.postSuccess': { en: 'Job posted successfully!', hi: 'नौकरी सफलतापूर्वक पोस्ट हुई!', te: 'ఉద్యోగం విజయవంతంగా పోస్ట్ చేయబడింది!' },
  'job.fillAllFields': { en: 'Please fill all fields', hi: 'सभी फ़ील्ड भरें', te: 'దయచేసి అన్ని ఫీల్డ్‌లు నింపండి' },
  'job.emergencyActivated': { en: 'Emergency mode activated! Your job will be highlighted.', hi: 'इमरजेंसी मोड चालू! आपकी नौकरी हाइलाइट होगी.', te: 'అత్యవసర మోడ్ యాక్టివేట్ అయింది! మీ ఉద్యోగం హైలైట్ అవుతుంది.' },

  // Applicant actions
  'applicant.hired': { en: 'Worker hired!', hi: 'कर्मचारी नियुक्त!', te: 'కార్మికుడు నియమించబడ్డారు!' },
  'applicant.shortlisted': { en: 'Worker shortlisted!', hi: 'कर्मचारी शॉर्टलिस్ట!', te: 'కార్మికుడు షార్ట్‌లిస్ట్ చేయబడ్డారు!' },

  // Applied messages
  'applied.success': { en: 'Applied to', hi: 'आवेदन किया', te: 'దరఖాస్తు చేసారు' },
  'applied.at': { en: 'at', hi: 'में', te: 'లో' },

  // Validation
  'validation.invalidPhone': { en: 'Enter valid 10-digit number', hi: '10 अंकों का नंबर दर्ज करें', te: '10 అంకెల నంబర్ నమోదు చేయండి' },
  'validation.invalidOtp': { en: 'Invalid OTP. Use 1234 for demo', hi: 'गलत OTP. डेमो के लिए 1234 का उपयोग करें', te: 'చెల్లని OTP. డెమో కోసం 1234 ఉపయోగించండి' },
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<Language>('en');

  const t = (key: string): string => {
    return translations[key]?.[language] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
