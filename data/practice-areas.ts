import { PracticeArea } from "@/types";

const practiceAreaSeed = [
  {
    slug: "corporate-law",
    name: "Corporate Law",
    shortDescription: "Advisory support for governance, transactions, and compliance.",
    icon: "Briefcase",
  },
  {
    slug: "family-law",
    name: "Family Law",
    shortDescription: "Sensitive representation in family and relationship matters.",
    icon: "HeartHandshake",
  },
  {
    slug: "property-law",
    name: "Property Law",
    shortDescription: "Comprehensive legal guidance for property transfers and disputes.",
    icon: "Building2",
  },
  {
    slug: "employment-law",
    name: "Employment Law",
    shortDescription: "Workplace advice for employers and executives.",
    icon: "Users",
  },
  {
    slug: "civil-litigation",
    name: "Civil Litigation",
    shortDescription: "Strategic dispute resolution in courts and arbitration.",
    icon: "Scale",
  },
  {
    slug: "criminal-defense",
    name: "Criminal Defense",
    shortDescription: "Robust defense in investigations, hearings, and trials.",
    icon: "Shield",
  },
  {
    slug: "personal-injury",
    name: "Personal Injury",
    shortDescription: "Compensation claims for serious injuries and negligence.",
    icon: "Siren",
  },
  {
    slug: "estate-planning",
    name: "Estate Planning",
    shortDescription: "Future-proof wills, trusts, and succession plans.",
    icon: "ScrollText",
  },
  {
    slug: "immigration-law",
    name: "Immigration Law",
    shortDescription: "Visa, residency, and immigration compliance services.",
    icon: "Plane",
  },
  {
    slug: "tax-law",
    name: "Tax Law",
    shortDescription: "Tax strategy and dispute management for individuals and entities.",
    icon: "Landmark",
  },
  {
    slug: "commercial-law",
    name: "Commercial Law",
    shortDescription: "Contracts, trade, and commercial risk management.",
    icon: "Handshake",
  },
  {
    slug: "contract-law",
    name: "Contract Law",
    shortDescription: "Drafting, negotiation, and enforcement of key agreements.",
    icon: "FileSignature",
  },
  {
    slug: "intellectual-property",
    name: "Intellectual Property",
    shortDescription: "Protection of brands, inventions, and creative assets.",
    icon: "Lightbulb",
  },
  {
    slug: "labour-law",
    name: "Labour Law",
    shortDescription: "Collective bargaining, union, and labor tribunal counsel.",
    icon: "Gavel",
  },
  {
    slug: "consumer-protection",
    name: "Consumer Protection",
    shortDescription: "Product liability, unfair practices, and regulatory claims.",
    icon: "BadgeCheck",
  },
] as const;

export const practiceAreas: PracticeArea[] = practiceAreaSeed.map((item, index) => {
  const related = practiceAreaSeed
    .filter((x) => x.slug !== item.slug)
    .slice(index % 5, (index % 5) + 3)
    .map((x) => x.slug);

  return {
    id: `practice-${index + 1}`,
    slug: item.slug,
    name: item.name,
    shortDescription: item.shortDescription,
    description: `${item.name} at Lex & Partners combines precise legal analysis with practical commercial judgment. We advise private clients, founders, and institutions on high-value, time-sensitive matters with a strong emphasis on outcomes and long-term risk management.`,
    icon: item.icon,
    featured: index < 6,
    whoItsFor: [
      "Individuals seeking clear legal direction",
      "Businesses facing regulatory or contractual pressure",
      "Investors and decision-makers managing legal risk",
    ],
    commonIssues: [
      `Urgent advisory and representation needs in ${item.name.toLowerCase()}`,
      "Disputes involving complex documentation and multiple stakeholders",
      "Cross-border or multi-jurisdiction legal implications",
      "Negotiation deadlocks requiring strategic intervention",
    ],
    process: [
      "Confidential case review and strategy alignment",
      "Evidence and document assessment",
      "Negotiation, filing, and representation planning",
      "Execution with regular client reporting",
      "Outcome review and future risk recommendations",
    ],
    faqs: [
      {
        question: `How quickly can your team assist with ${item.name.toLowerCase()}?`,
        answer:
          "We can usually schedule a same-week consultation and provide a strategic action plan immediately after initial document review.",
      },
      {
        question: "Do you work with both individuals and businesses?",
        answer:
          "Yes. Our practice teams are structured to support private clients, entrepreneurs, and large organizations.",
      },
      {
        question: "What should I prepare before my consultation?",
        answer:
          "Bring any relevant contracts, correspondence, timelines, and prior legal notices so we can advise with precision from day one.",
      },
    ],
    relatedSlugs: related,
  };
});

export const practiceAreaMap = new Map(practiceAreas.map((area) => [area.slug, area]));
