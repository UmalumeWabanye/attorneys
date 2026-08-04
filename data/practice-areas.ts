import { PracticeArea } from "@/types";

const practiceAreaSeed = [
  {
    slug: "civil-litigation",
    name: "Civil Litigation",
    shortDescription: "Representation in civil disputes involving persons, property, and legal obligations.",
    icon: "Scale",
  },
  {
    slug: "commercial-law",
    name: "Commercial Law",
    shortDescription: "Commercial legal support for businesses, transactions, and operational risk.",
    icon: "Briefcase",
  },
  {
    slug: "conveyancing",
    name: "Conveyancing",
    shortDescription: "Property transfer support and conveyancing process management.",
    icon: "Building2",
  },
  {
    slug: "criminal-law",
    name: "Criminal Law",
    shortDescription: "Criminal defence and legal support in investigations, charges, and trial matters.",
    icon: "Shield",
  },
  {
    slug: "contract-law",
    name: "Contracts",
    shortDescription: "Drafting, negotiation, and enforcement of key agreements.",
    icon: "FileSignature",
  },
  {
    slug: "labour-law",
    name: "Labour Law",
    shortDescription: "Support in employer-employee rights, disputes, and workplace compliance.",
    icon: "Gavel",
  },
  {
    slug: "litigation",
    name: "Litigation",
    shortDescription: "Court-focused dispute resolution and strategic litigation planning.",
    icon: "Landmark",
  },
  {
    slug: "additional-legal-services",
    name: "Additional Legal Services",
    shortDescription: "Broader legal support for matters spanning multiple legal categories.",
    icon: "Lightbulb",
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
    description: `${item.name} at WA Opperman Attorneys combines practical legal analysis with professional service standards. We assist private and commercial clients with clear guidance, disciplined execution, and a focus on legally sound outcomes.`,
    icon: item.icon,
    featured: index < 6,
    whoItsFor: [
      "Individuals requiring legal guidance and representation",
      "Businesses navigating contractual or compliance obligations",
      "Clients who need strategic support in time-sensitive legal matters",
    ],
    commonIssues: [
      `Urgent advisory and representation needs in ${item.name.toLowerCase()}`,
      "Disputes involving contractual, procedural, or evidentiary complexity",
      "Matters that may span more than one area of law",
      "Negotiation deadlocks requiring legal intervention",
    ],
    process: [
      "Confidential case review and strategy alignment",
      "Evidence and document assessment",
      "Negotiation, filing, and representation planning",
      "Execution with regular client reporting",
      "Outcome review and practical next-step guidance",
    ],
    faqs: [
      {
        question: `How quickly can your team assist with ${item.name.toLowerCase()}?`,
        answer:
          "We prioritise urgent matters and can typically provide an early consultation after reviewing your core documents.",
      },
      {
        question: "Do you work with both individuals and businesses?",
        answer:
          "Yes. We support both private individuals and business clients across our general-practice service areas.",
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
