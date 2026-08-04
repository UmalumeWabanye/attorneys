export type NavLink = {
  label: string;
  href: string;
};

export type PracticeArea = {
  id: string;
  slug: string;
  name: string;
  shortDescription: string;
  description: string;
  icon: string;
  featured: boolean;
  whoItsFor: string[];
  commonIssues: string[];
  process: string[];
  faqs: {
    question: string;
    answer: string;
  }[];
  relatedSlugs: string[];
};

export type Attorney = {
  id: string;
  slug: string;
  name: string;
  photo: string;
  title: string;
  practiceAreas: string[];
  education: string[];
  experience: string[];
  languages: string[];
  awards: string[];
  memberships: string[];
  biography: string;
  email: string;
  phone: string;
  linkedin: string;
  featured: boolean;
  rating: number;
  yearsExperience: number;
  articles: string[];
};

export type CaseStudy = {
  id: string;
  title: string;
  industry: string;
  summary: string;
  challenge: string;
  solution: string;
  outcome: string;
  practiceArea: string;
  year: number;
  featured: boolean;
};

export type Testimonial = {
  id: string;
  name: string;
  company?: string;
  quote: string;
  practiceArea: string;
  rating: number;
};

export type Article = {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  category: string;
  author: string;
  publishedAt: string;
  readTime: string;
  featured: boolean;
};

export type FirmStat = {
  id: string;
  label: string;
  value: string;
  detail: string;
};

export type OfficeLocation = {
  id: string;
  city: string;
  address: string;
  phone: string;
  afterHoursPhone?: string;
  email: string;
  hours: string;
  mapEmbedUrl?: string;
};

export type FaqItem = {
  id: string;
  question: string;
  answer: string;
};
