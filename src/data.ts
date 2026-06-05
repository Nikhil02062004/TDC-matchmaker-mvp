export type Gender = 'Male' | 'Female';
export type MaritalStatus = 'Never Married' | 'Divorced' | 'Widowed';
export type YesNoMaybe = 'Yes' | 'No' | 'Maybe';

export type Customer = {
  id: string;
  assignedTo: string;
  firstName: string;
  lastName: string;
  gender: Gender;
  dob: string;
  age: number;
  country: string;
  city: string;
  heightCm: number;
  email: string;
  phone: string;
  undergraduateCollege: string;
  degree: string;
  incomeLpa: number;
  currentCompany: string;
  designation: string;
  maritalStatus: MaritalStatus;
  languagesKnown: string[];
  siblings: number;
  caste: string;
  religion: string;
  community: string;
  wantKids: YesNoMaybe;
  openToRelocate: YesNoMaybe;
  openToPets: YesNoMaybe;
  professionPreference: string;
  familyType: 'Nuclear' | 'Joint' | 'Either';
  statusTag: 'New' | 'Profile Ready' | 'Searching' | 'Shortlisted' | 'Intro Sent' | 'Call Scheduled';
  notes: string[];
};

export type MatchProfile = {
  id: string;
  firstName: string;
  lastName: string;
  gender: Gender;
  age: number;
  city: string;
  heightCm: number;
  incomeLpa: number;
  currentCompany: string;
  designation: string;
  maritalStatus: MaritalStatus;
  languagesKnown: string[];
  wantKids: YesNoMaybe;
  openToRelocate: YesNoMaybe;
  openToPets: YesNoMaybe;
  religion: string;
  caste: string;
  community: string;
  professionPreference: string;
  matchScore?: number;
  scoreLabel?: string;
  scoreReasons?: string[];
};

export const loginCreds = {
  username: 'matchmaker@tdc',
  password: 'TDC@1234',
};

export const customers: Customer[] = [
  {
    id: 'cust-001',
    assignedTo: 'Ananya',
    firstName: 'Aarav',
    lastName: 'Sharma',
    gender: 'Male',
    dob: '1995-04-18',
    age: 30,
    country: 'India',
    city: 'Mumbai',
    heightCm: 178,
    email: 'aarav.sharma@example.com',
    phone: '+91 98765 12001',
    undergraduateCollege: 'BITS Pilani',
    degree: 'B.Tech, Computer Science',
    incomeLpa: 28,
    currentCompany: 'Product Studio',
    designation: 'Senior Product Engineer',
    maritalStatus: 'Never Married',
    languagesKnown: ['Hindi', 'English'],
    siblings: 1,
    caste: 'Rajput',
    religion: 'Hindu',
    community: 'North Indian',
    wantKids: 'Yes',
    openToRelocate: 'Maybe',
    openToPets: 'Yes',
    professionPreference: 'Working professional, preferably tech / consulting',
    familyType: 'Nuclear',
    statusTag: 'Searching',
    notes: ['Prefers Mumbai or Bengaluru', 'Open to intro via email'],
  },
  {
    id: 'cust-002',
    assignedTo: 'Ananya',
    firstName: 'Ishita',
    lastName: 'Verma',
    gender: 'Female',
    dob: '1996-09-02',
    age: 29,
    country: 'India',
    city: 'Delhi',
    heightCm: 165,
    email: 'ishita.verma@example.com',
    phone: '+91 98765 12002',
    undergraduateCollege: 'Delhi University',
    degree: 'MBA',
    incomeLpa: 18,
    currentCompany: 'FinEdge',
    designation: 'Brand Strategy Manager',
    maritalStatus: 'Never Married',
    languagesKnown: ['Hindi', 'English', 'Punjabi'],
    siblings: 2,
    caste: 'Khatri',
    religion: 'Hindu',
    community: 'North Indian',
    wantKids: 'Maybe',
    openToRelocate: 'Yes',
    openToPets: 'Maybe',
    professionPreference: 'Growth-oriented, stable career, thoughtful communication',
    familyType: 'Either',
    statusTag: 'Profile Ready',
    notes: ['Values compatibility and family alignment', 'Open to relocation'],
  },
  {
    id: 'cust-003',
    assignedTo: 'Ananya',
    firstName: 'Rohan',
    lastName: 'Gupta',
    gender: 'Male',
    dob: '1993-01-12',
    age: 32,
    country: 'India',
    city: 'Bengaluru',
    heightCm: 173,
    email: 'rohan.gupta@example.com',
    phone: '+91 98765 12003',
    undergraduateCollege: 'IIT Roorkee',
    degree: 'B.Tech, Mechanical Engineering',
    incomeLpa: 34,
    currentCompany: 'CloudNine',
    designation: 'Engineering Lead',
    maritalStatus: 'Never Married',
    languagesKnown: ['Hindi', 'English', 'Kannada'],
    siblings: 0,
    caste: 'Brahmin',
    religion: 'Hindu',
    community: 'South Indian',
    wantKids: 'Yes',
    openToRelocate: 'No',
    openToPets: 'Yes',
    professionPreference: 'Similar education background, preferably professional',
    familyType: 'Nuclear',
    statusTag: 'Shortlisted',
    notes: ['Prefers Bengaluru-based matches', 'Strong preference for pets'],
  },
  {
    id: 'cust-004',
    assignedTo: 'Ananya',
    firstName: 'Meera',
    lastName: 'Nair',
    gender: 'Female',
    dob: '1994-11-21',
    age: 31,
    country: 'India',
    city: 'Pune',
    heightCm: 160,
    email: 'meera.nair@example.com',
    phone: '+91 98765 12004',
    undergraduateCollege: 'St. Xavier\'s College',
    degree: 'B.Com',
    incomeLpa: 22,
    currentCompany: 'HealthLoop',
    designation: 'Operations Manager',
    maritalStatus: 'Never Married',
    languagesKnown: ['English', 'Hindi', 'Malayalam'],
    siblings: 1,
    caste: 'Nair',
    religion: 'Hindu',
    community: 'South Indian',
    wantKids: 'No',
    openToRelocate: 'Maybe',
    openToPets: 'No',
    professionPreference: 'Confident, respectful, and family-oriented',
    familyType: 'Either',
    statusTag: 'Searching',
    notes: ['No preference on city if profile fits well', 'Avoids pet households'],
  },
];

const maleFirstNames = ['Arjun', 'Kabir', 'Vivaan', 'Aditya', 'Siddharth', 'Naman', 'Aman', 'Krishna', 'Kunal', 'Rahul', 'Varun', 'Yash', 'Tarun', 'Ritesh', 'Mihir'];
const femaleFirstNames = ['Aanya', 'Diya', 'Saanvi', 'Ira', 'Anika', 'Priya', 'Riya', 'Meghana', 'Nidhi', 'Tanya', 'Kriti', 'Sana', 'Naina', 'Pooja', 'Khushi'];
const lastNames = ['Shah', 'Mehta', 'Bansal', 'Chopra', 'Iyer', 'Menon', 'Kapoor', 'Jain', 'Patel', 'Agarwal', 'Malhotra', 'Sinha', 'Reddy', 'Das', 'Saxena'];
const cities = ['Mumbai', 'Delhi', 'Bengaluru', 'Pune', 'Hyderabad', 'Chennai', 'Ahmedabad', 'Jaipur', 'Gurugram', 'Noida'];
const companies = ['Dukaan', 'Tata Digital', 'Zomato', 'Razorpay', 'Flipkart', 'Meesho', 'Google', 'Microsoft', 'Amazon', 'Freshworks', 'Infosys', 'Wipro', 'Adobe', 'PhonePe'];
const designations = ['Software Engineer', 'Product Manager', 'Analyst', 'Consultant', 'Design Lead', 'Architect', 'Manager', 'Researcher', 'Founder', 'Senior Associate'];
const colleges = ['IIT Bombay', 'IIT Delhi', 'BITS Pilani', 'NIT Trichy', 'Delhi University', 'IIM Ahmedabad', 'SRCC', 'PES University', 'VIT Vellore', 'NMIMS'];
const degrees = ['B.Tech', 'M.Tech', 'MBA', 'B.Com', 'BBA', 'MCA', 'B.Sc', 'M.Sc', 'BA'];
const religions = ['Hindu', 'Muslim', 'Sikh', 'Jain', 'Christian'];
const castes = ['Brahmin', 'Rajput', 'Khatri', 'Agarwal', 'Jain', 'Patel', 'Reddy', 'Nair', 'Marwari', 'Sindhi'];
const communities = ['North Indian', 'South Indian', 'Gujarati', 'Punjabi', 'Maharashtrian', 'Bengali', 'Rajasthani'];
const languages = ['Hindi', 'English', 'Marathi', 'Tamil', 'Telugu', 'Kannada', 'Gujarati', 'Punjabi', 'Malayalam', 'Bengali'];
const professions = [
  'Working professional, values stability',
  'Career-focused, communicative, family-oriented',
  'Entrepreneurial mindset, independent and respectful',
  'Prefer someone with a similar education background',
  'Looking for compatibility in values and relocation',
];

function seededPick<T>(items: T[], index: number): T {
  return items[index % items.length];
}

function makeProfiles(gender: Gender, count: number): MatchProfile[] {
  const profiles: MatchProfile[] = [];
  const isFemale = gender === 'Female';
  for (let i = 0; i < count; i += 1) {
    const firstName = seededPick(isFemale ? femaleFirstNames : maleFirstNames, i + 2);
    const lastName = seededPick(lastNames, i * 3);
    const city = seededPick(cities, i);
    const age = 24 + (i % 11);
    const height = (isFemale ? 154 : 168) + ((i * 2) % 12);
    const income = isFemale ? 8 + (i % 14) : 14 + (i % 22);
    const wantKids = seededPick(['Yes', 'No', 'Maybe'] as YesNoMaybe[], i + (isFemale ? 1 : 0));
    const openToRelocate = seededPick(['Yes', 'No', 'Maybe'] as YesNoMaybe[], i + 2);
    const openToPets = seededPick(['Yes', 'No', 'Maybe'] as YesNoMaybe[], i + 3);
    const religion = seededPick(religions, i + 1);
    const caste = seededPick(castes, i + 4);
    const community = seededPick(communities, i + 5);
    const professionPreference = seededPick(professions, i + 2);
    const scoreLabel = 'Pending';
    profiles.push({
      id: `${gender.toLowerCase()}-${String(i + 1).padStart(3, '0')}`,
      firstName,
      lastName,
      gender,
      age,
      city,
      heightCm: height,
      incomeLpa: income,
      currentCompany: seededPick(companies, i),
      designation: seededPick(designations, i + 1),
      maritalStatus: 'Never Married',
      languagesKnown: [seededPick(languages, i), 'English', seededPick(languages, i + 3)],
      wantKids,
      openToRelocate,
      openToPets,
      religion,
      caste,
      community,
      professionPreference,
      scoreLabel,
    });
  }
  return profiles;
}

export const matchPool = {
  Male: makeProfiles('Male', 60),
  Female: makeProfiles('Female', 60),
};
