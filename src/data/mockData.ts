export const skillOptions = [
  { id: 'billing', label: { en: 'Billing', hi: 'बिलिंग', te: 'బిల్లింగ్' } },
  { id: 'driving', label: { en: 'Driving', hi: 'ड्राइविंग', te: 'డ్రైవింగ్' } },
  { id: 'excel', label: { en: 'Excel', hi: 'एक्सेल', te: 'ఎక్సెల్' } },
  { id: 'cooking', label: { en: 'Cooking', hi: 'खाना बनाना', te: 'వంట' } },
  { id: 'delivery', label: { en: 'Delivery', hi: 'डिलीवरी', te: 'డెలివరీ' } },
  { id: 'retail', label: { en: 'Retail Sales', hi: 'खुदरा बिक्री', te: 'రిటైల్ సేల్స్' } },
  { id: 'tailoring', label: { en: 'Tailoring', hi: 'सिलाई', te: 'టైలరింగ్' } },
  { id: 'electrical', label: { en: 'Electrical', hi: 'इलेक्ट्रिकल', te: 'ఎలక్ట్రికల్' } },
  { id: 'plumbing', label: { en: 'Plumbing', hi: 'प्लंबिंग', te: 'ప్లంబింగ్' } },
  { id: 'cleaning', label: { en: 'Cleaning', hi: 'सफाई', te: 'శుభ్రపరచడం' } },
  { id: 'security', label: { en: 'Security', hi: 'सुरक्षा', te: 'భద్రత' } },
  { id: 'packing', label: { en: 'Packing', hi: 'पैकिंग', te: 'ప్యాకింగ్' } },
  { id: 'customer_service', label: { en: 'Customer Service', hi: 'ग्राहक सेवा', te: 'కస్టమర్ సర్వీస్' } },
  { id: 'inventory', label: { en: 'Inventory', hi: 'इन्वेंटरी', te: 'ఇన్వెంటరీ' } },
  { id: 'accounting', label: { en: 'Accounting', hi: 'अकाउंटिंग', te: 'అకౌంటింగ్' } },
];

export const businessTypes = [
  { id: 'retail', label: { en: 'Retail Shop', hi: 'खुदरा दुकान', te: 'రిటైల్ షాప్' } },
  { id: 'restaurant', label: { en: 'Restaurant/Dhaba', hi: 'रेस्टोरेंट/ढाबा', te: 'రెస్టారెంట్/ధాబా' } },
  { id: 'grocery', label: { en: 'Grocery Store', hi: 'किराना स्टोर', te: 'కిరాణా స్టోర్' } },
  { id: 'manufacturing', label: { en: 'Manufacturing', hi: 'निर्माण', te: 'తయారీ' } },
  { id: 'service', label: { en: 'Service Center', hi: 'सर्विस सेंटर', te: 'సర్వీస్ సెంటర్' } },
  { id: 'logistics', label: { en: 'Logistics', hi: 'लॉजिस्टिक्स', te: 'లాజిస్టిక్స్' } },
  { id: 'healthcare', label: { en: 'Healthcare/Clinic', hi: 'हेल्थकेयर/क्लिनिक', te: 'హెల్త్‌కేర్/క్లినిక్' } },
  { id: 'salon', label: { en: 'Salon/Beauty', hi: 'सैलून/ब्यूटी', te: 'సెలూన్/బ్యూటీ' } },
];

export interface Job {
  id: string;
  employerId: string;
  employerName: string;
  businessName: string;
  businessType: string;
  title: string;
  description: string;
  salary: number;
  salaryType: 'monthly' | 'daily';
  jobType: 'fulltime' | 'parttime' | 'daily' | 'temporary';
  skills: string[];
  location: { lat: number; lng: number; address: string };
  radius: number;
  isUrgent: boolean;
  isVerified: boolean;
  postedAt: Date;
  status: 'active' | 'closed' | 'filled';
  applicants: Application[];
}

export interface Application {
  id: string;
  jobId: string;
  seekerId: string;
  seekerName: string;
  seekerPhone: string;
  skills: string[];
  availability: string;
  distance: number;
  matchScore: number;
  status: 'applied' | 'shortlisted' | 'hired' | 'rejected' | 'completed';
  appliedAt: Date;
  rating?: number;
}

export interface Seeker {
  id: string;
  name: string;
  phone: string;
  skills: string[];
  availability: string;
  location: { lat: number; lng: number; address: string };
  rating: number;
  jobsCompleted: number;
}

// Demo location (Hyderabad area)
const demoLocation = { lat: 17.3850, lng: 78.4867, address: 'Ameerpet, Hyderabad' };

// Generate mock applicants
const generateApplicants = (jobId: string, count: number): Application[] => {
  const names = [
    'Ravi Kumar', 'Sanjay Reddy', 'Lakshmi Devi', 'Venkat Rao', 'Padma Kumari',
    'Suresh Naidu', 'Kavitha Sharma', 'Mohan Das', 'Anjali Reddy', 'Krishna Murthy',
    'Deepa Rani', 'Ramana Rao', 'Sunitha Devi', 'Naresh Kumar', 'Swathi Reddy',
    'Vijay Kumar', 'Rekha Devi', 'Prasad Rao', 'Divya Kumari', 'Srinivas Reddy',
    'Bhavani Devi', 'Raju Naidu', 'Meena Kumari', 'Harish Rao', 'Jyothi Reddy'
  ];
  const skills = ['billing', 'driving', 'excel', 'cooking', 'delivery', 'retail', 'tailoring', 'electrical', 'plumbing', 'cleaning', 'security', 'packing', 'customer_service', 'inventory'];
  const availabilities = ['fulltime', 'parttime', 'daily'];
  
  return Array.from({ length: count }, (_, i) => ({
    id: `app_${jobId}_${i + 1}`,
    jobId,
    seekerId: `seeker_${jobId}_${i + 1}`,
    seekerName: names[i % names.length],
    seekerPhone: `98765${String(43210 + i).padStart(5, '0')}`,
    skills: [skills[Math.floor(Math.random() * skills.length)], skills[Math.floor(Math.random() * skills.length)]],
    availability: availabilities[Math.floor(Math.random() * availabilities.length)],
    distance: Math.round((Math.random() * 8 + 1) * 10) / 10,
    matchScore: Math.floor(Math.random() * 40 + 60),
    status: 'applied' as const,
    appliedAt: new Date(Date.now() - Math.floor(Math.random() * 5) * 24 * 60 * 60 * 1000),
  }));
};

export const mockJobs: Job[] = [
  {
    id: 'job1',
    employerId: 'emp1',
    employerName: 'Rajesh Kumar',
    businessName: 'Kumar Electronics',
    businessType: 'retail',
    title: 'Sales Assistant',
    description: 'Help customers, manage billing, maintain inventory. Experience in electronics sales preferred.',
    salary: 15000,
    salaryType: 'monthly',
    jobType: 'fulltime',
    skills: ['billing', 'retail', 'customer_service'],
    location: { lat: 17.4375, lng: 78.4483, address: 'Ameerpet, Hyderabad' },
    radius: 5,
    isUrgent: false,
    isVerified: true,
    postedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
    status: 'active',
    applicants: generateApplicants('job1', 12), // 12 applicants
  },
  {
    id: 'job2',
    employerId: 'emp2',
    employerName: 'Sunita Reddy',
    businessName: 'Reddy Sweets',
    businessType: 'restaurant',
    title: 'Delivery Boy',
    description: 'Deliver sweets and snacks. Must have own bike. Fuel allowance provided.',
    salary: 600,
    salaryType: 'daily',
    jobType: 'daily',
    skills: ['driving', 'delivery'],
    location: { lat: 17.4399, lng: 78.4983, address: 'Secunderabad, Hyderabad' },
    radius: 8,
    isUrgent: true,
    isVerified: true,
    postedAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
    status: 'active',
    applicants: generateApplicants('job2', 18), // 18 applicants
  },
  {
    id: 'job3',
    employerId: 'emp3',
    employerName: 'Amit Gupta',
    businessName: 'Gupta Garments',
    businessType: 'manufacturing',
    title: 'Tailor - Expert',
    description: 'Experienced tailor for ladies garments. Must know latest designs. Immediate joining.',
    salary: 18000,
    salaryType: 'monthly',
    jobType: 'fulltime',
    skills: ['tailoring'],
    location: { lat: 17.3616, lng: 78.4747, address: 'Charminar, Hyderabad' },
    radius: 10,
    isUrgent: true,
    isVerified: false,
    postedAt: new Date(Date.now() - 3 * 60 * 60 * 1000),
    status: 'active',
    applicants: [],
  },
  {
    id: 'job4',
    employerId: 'emp4',
    employerName: 'Priya Mehta',
    businessName: 'Fresh Mart',
    businessType: 'grocery',
    title: 'Store Helper',
    description: 'Arrange products, help customers, manage inventory. Part-time morning shift.',
    salary: 8000,
    salaryType: 'monthly',
    jobType: 'parttime',
    skills: ['inventory', 'packing', 'customer_service'],
    location: { lat: 17.4156, lng: 78.4347, address: 'Banjara Hills, Hyderabad' },
    radius: 3,
    isUrgent: false,
    isVerified: true,
    postedAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
    status: 'active',
    applicants: [],
  },
  {
    id: 'job5',
    employerId: 'emp5',
    employerName: 'Vikram Singh',
    businessName: 'Quick Fix Electricals',
    businessType: 'service',
    title: 'Electrician Helper',
    description: 'Assist senior electrician, learn on job. Good opportunity for freshers.',
    salary: 12000,
    salaryType: 'monthly',
    jobType: 'fulltime',
    skills: ['electrical'],
    location: { lat: 17.4504, lng: 78.3806, address: 'Kukatpally, Hyderabad' },
    radius: 7,
    isUrgent: false,
    isVerified: true,
    postedAt: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000),
    status: 'active',
    applicants: [],
  },
];

export const mockSeekers: Seeker[] = [
  {
    id: 'seeker1',
    name: 'Ramesh Yadav',
    phone: '9876543210',
    skills: ['driving', 'delivery', 'packing'],
    availability: 'fulltime',
    location: { lat: 17.4260, lng: 78.4490, address: 'SR Nagar, Hyderabad' },
    rating: 4.5,
    jobsCompleted: 12,
  },
  {
    id: 'seeker2',
    name: 'Priya Kumari',
    phone: '9876543211',
    skills: ['billing', 'excel', 'customer_service'],
    availability: 'fulltime',
    location: { lat: 17.4432, lng: 78.4982, address: 'Begumpet, Secunderabad' },
    rating: 4.8,
    jobsCompleted: 8,
  },
  {
    id: 'seeker3',
    name: 'Suresh Kumar',
    phone: '9876543212',
    skills: ['electrical', 'plumbing'],
    availability: 'daily',
    location: { lat: 17.3950, lng: 78.4800, address: 'Nampally, Hyderabad' },
    rating: 4.2,
    jobsCompleted: 25,
  },
  {
    id: 'seeker4',
    name: 'Anita Devi',
    phone: '9876543213',
    skills: ['tailoring', 'packing'],
    availability: 'parttime',
    location: { lat: 17.4100, lng: 78.4300, address: 'Punjagutta, Hyderabad' },
    rating: 4.6,
    jobsCompleted: 15,
  },
  {
    id: 'seeker5',
    name: 'Mohammad Farhan',
    phone: '9876543214',
    skills: ['cooking', 'cleaning'],
    availability: 'fulltime',
    location: { lat: 17.4550, lng: 78.5150, address: 'Malkajgiri, Secunderabad' },
    rating: 4.4,
    jobsCompleted: 18,
  },
];

export const calculateDistance = (
  lat1: number,
  lng1: number,
  lat2: number,
  lng2: number
): number => {
  const R = 6371; // Earth's radius in km
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLng = ((lng2 - lng1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLng / 2) *
      Math.sin(dLng / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return Math.round(R * c * 10) / 10;
};

export const calculateMatchScore = (
  seekerSkills: string[],
  jobSkills: string[],
  distance: number,
  maxRadius: number
): number => {
  // Skill match (50%)
  const matchedSkills = seekerSkills.filter((s) => jobSkills.includes(s)).length;
  const skillScore = jobSkills.length > 0 ? (matchedSkills / jobSkills.length) * 50 : 25;

  // Distance score (50%) - closer is better
  const distanceScore = distance <= maxRadius ? ((maxRadius - distance) / maxRadius) * 50 : 0;

  return Math.round(skillScore + distanceScore);
};
