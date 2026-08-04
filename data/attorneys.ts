import { Attorney } from "@/types";
import { firm } from "@/data/firm";

export const attorneys: Attorney[] = [
  {
    id: "attorney-1",
    slug: "alexander-opperman",
    name: "Alexander Opperman",
    photo: "https://waoppermanattorneys.co.za/wp-content/uploads/2025/02/Alexander-980x1307.jpg",
    title: "Attorney | Conveyancer",
    practiceAreas: ["Civil Litigation", "Commercial Law", "Conveyancing", "Contracts"],
    education: ["LLB, University of Johannesburg (2012)"],
    experience: [
      "Founded WA Opperman Attorneys in July 2017",
      "Leads the firm's general-practice legal strategy",
      "Has assisted clients locally and internationally",
    ],
    languages: ["English"],
    awards: [],
    memberships: [],
    biography:
      "Willem Alexander Opperman, known as Alexander Opperman, founded WA Opperman Attorneys in 2017. He holds an LLB from the University of Johannesburg and leads the firm with a client-first, professional approach across contentious and advisory matters.",
    email: firm.primaryEmail,
    phone: firm.officeHoursPhone,
    linkedin: firm.social.linkedin,
    featured: true,
    rating: 0,
    yearsExperience: 14,
    articles: [
      "what-is-a-deceased-estate",
      "understanding-evictions",
      "unfair-dismissals",
    ],
  },
  {
    id: "attorney-2",
    slug: "werner-blenkers",
    name: "Werner Blenkers",
    photo: "https://waoppermanattorneys.co.za/wp-content/uploads/2026/05/Werner-Blenkers-WA-Opperman-Attorneys.jpeg",
    title: "Attorney",
    practiceAreas: ["Civil Litigation", "Criminal Law", "Labour Law"],
    education: ["Public qualification details available on request"],
    experience: [
      "Part of the WA Opperman Attorneys legal team",
      "Supports litigation and advisory mandates",
      "Client-facing representation in general-practice matters",
    ],
    languages: ["English"],
    awards: [],
    memberships: [],
    biography:
      "Werner Blenkers serves as an attorney at WA Opperman Attorneys, supporting clients across core practice areas with practical legal guidance and professional representation.",
    email: firm.primaryEmail,
    phone: firm.officeHoursPhone,
    linkedin: firm.social.linkedin,
    featured: true,
    rating: 0,
    yearsExperience: 0,
    articles: ["rights-and-obligations-when-stopped-by-a-traffic-officer", "unfair-dismissals"],
  },
  {
    id: "attorney-3",
    slug: "claudia-lowe",
    name: "Claudia Lowe",
    photo: "https://waoppermanattorneys.co.za/wp-content/uploads/2025/02/Claudia-1-980x1307.jpg",
    title: "Candidate Attorney",
    practiceAreas: ["Conveyancing", "Commercial Law", "Civil Litigation"],
    education: ["Public qualification details available on request"],
    experience: [
      "Part of the WA Opperman Attorneys legal team",
      "Supports legal drafting, research, and client matter preparation",
      "Assists across commercial and private client matters",
    ],
    languages: ["English"],
    awards: [],
    memberships: [],
    biography:
      "Claudia Lowe is a candidate attorney at WA Opperman Attorneys and contributes to matter preparation, legal research, and day-to-day support across the firm's practice areas.",
    email: firm.primaryEmail,
    phone: firm.officeHoursPhone,
    linkedin: firm.social.linkedin,
    featured: true,
    rating: 0,
    yearsExperience: 0,
    articles: ["what-is-a-deceased-estate"],
  },
];

export const attorneyMap = new Map(attorneys.map((attorney) => [attorney.slug, attorney]));
