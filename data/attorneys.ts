import { Attorney } from "@/types";

const attorneysSeed = [
  ["amelia-hart", "Amelia Hart", "Managing Partner"],
  ["daniel-okafor", "Daniel Okafor", "Head of Corporate"],
  ["isabella-khan", "Isabella Khan", "Senior Counsel"],
  ["liam-mbeki", "Liam Mbeki", "Litigation Partner"],
  ["sophia-voss", "Sophia Voss", "Family Law Partner"],
  ["ethan-ferreira", "Ethan Ferreira", "Property Law Partner"],
  ["nora-almeida", "Nora Almeida", "Employment Counsel"],
  ["jacob-ndlovu", "Jacob Ndlovu", "Criminal Defense Partner"],
  ["olivia-bennett", "Olivia Bennett", "Tax & Regulatory Counsel"],
  ["aaron-rasheed", "Aaron Rasheed", "Commercial Partner"],
  ["maya-sinclair", "Maya Sinclair", "Immigration Counsel"],
  ["lucas-van-zyl", "Lucas van Zyl", "IP & Innovation Partner"],
  ["zoe-ramirez", "Zoe Ramirez", "Labour Law Counsel"],
  ["noah-dlamini", "Noah Dlamini", "Consumer Protection Counsel"],
  ["elena-petrova", "Elena Petrova", "Estate Planning Partner"],
] as const;

const practiceMatrix = [
  ["Corporate Law", "Commercial Law", "Contract Law"],
  ["Civil Litigation", "Employment Law", "Labour Law"],
  ["Family Law", "Estate Planning", "Property Law"],
  ["Criminal Defense", "Personal Injury", "Consumer Protection"],
  ["Immigration Law", "Tax Law", "Intellectual Property"],
];

const attorneyPhotos: Record<(typeof attorneysSeed)[number][0], string> = {
  "amelia-hart": "/images/attorneys/amelia-hart.jpg",
  "daniel-okafor": "/images/attorneys/daniel-okafor.jpg",
  "isabella-khan": "/images/attorneys/isabella-khan.jpg",
  "liam-mbeki": "/images/attorneys/liam-mbeki.jpg",
  "sophia-voss": "/images/attorneys/sophia-voss.jpg",
  "ethan-ferreira": "/images/attorneys/ethan-ferreira.jpg",
  "nora-almeida": "/images/attorneys/nora-almeida.jpg",
  "jacob-ndlovu": "/images/attorneys/jacob-ndlovu.jpg",
  "olivia-bennett": "/images/attorneys/olivia-bennett.jpg",
  "aaron-rasheed": "/images/attorneys/aaron-rasheed.jpg",
  "maya-sinclair": "/images/attorneys/maya-sinclair.jpg",
  "lucas-van-zyl": "/images/attorneys/lucas-van-zyl.jpg",
  "zoe-ramirez": "/images/attorneys/zoe-ramirez.jpg",
  "noah-dlamini": "/images/attorneys/noah-dlamini.jpg",
  "elena-petrova": "/images/attorneys/elena-petrova.jpg",
};

export const attorneys: Attorney[] = attorneysSeed.map(([slug, name, title], index) => {
  const group = practiceMatrix[index % practiceMatrix.length];
  const yearsExperience = 8 + index;

  return {
    id: `attorney-${index + 1}`,
    slug,
    name,
    photo: attorneyPhotos[slug],
    title,
    practiceAreas: group,
    education: [
      "LLB, University of Cape Town",
      "LLM, University of Pretoria",
      "Advanced Trial Advocacy Certificate",
    ],
    experience: [
      `${yearsExperience} years of legal practice in high-complexity matters`,
      "Advised listed companies, private equity sponsors, and founder-led businesses",
      "Led multi-disciplinary teams in cross-border legal engagements",
    ],
    languages: ["English", "French", "Zulu"].slice(0, 2 + (index % 2)),
    awards: [
      "Legal 500 Recommended Lawyer",
      "Chambers Regional Recognition",
      "Top 40 Under 40 Legal Professionals",
    ],
    memberships: [
      "Law Society of South Africa",
      "International Bar Association",
      "Corporate Counsel Forum",
    ],
    biography:
      `${name} is known for strategic precision, client-first communication, and disciplined execution in time-sensitive legal matters. Their approach blends rigorous legal analysis with commercial awareness, helping clients make confident decisions under pressure.`,
    email: `${slug}@lexpartners.com`,
    phone: `+27 10 900 ${String(1100 + index).slice(-4)}`,
    linkedin: `https://www.linkedin.com/in/${slug}`,
    featured: index < 5,
    rating: 4.6 + (index % 4) * 0.1,
    yearsExperience,
    articles: [
      "board-governance-in-volatile-markets",
      "navigating-high-conflict-family-mediation",
      "ip-risk-in-ai-contracts",
    ],
  };
});

export const attorneyMap = new Map(attorneys.map((attorney) => [attorney.slug, attorney]));
