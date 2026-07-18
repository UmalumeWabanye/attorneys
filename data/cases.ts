import { CaseStudy } from "@/types";

const caseSeed = [
  ["Cross-Border Merger Closing", "Corporate Law", "Finance"],
  ["High-Net-Worth Divorce Settlement", "Family Law", "Private Client"],
  ["Commercial Lease Arbitration Win", "Property Law", "Real Estate"],
  ["Executive Unfair Dismissal Claim", "Employment Law", "Technology"],
  ["Shareholder Dispute Resolution", "Civil Litigation", "Industrial"],
  ["Serious Assault Acquittal", "Criminal Defense", "Private Client"],
  ["Multi-Vehicle Injury Compensation", "Personal Injury", "Insurance"],
  ["Multi-Generation Estate Structuring", "Estate Planning", "Family Office"],
  ["Global Talent Visa Program", "Immigration Law", "Technology"],
  ["Tax Audit Penalty Reduction", "Tax Law", "Energy"],
  ["Distribution Agreement Recovery", "Commercial Law", "Retail"],
  ["Software License Dispute", "Contract Law", "SaaS"],
  ["Trademark Infringement Injunction", "Intellectual Property", "Consumer Goods"],
  ["Union Negotiation Framework", "Labour Law", "Manufacturing"],
  ["Product Liability Claim Defense", "Consumer Protection", "Healthcare"],
] as const;

export const caseStudies: CaseStudy[] = caseSeed.map(([title, practiceArea, industry], index) => ({
  id: `case-${index + 1}`,
  title,
  industry,
  summary: `Advised client on a high-impact ${practiceArea.toLowerCase()} matter with strict timelines and reputational risk considerations.`,
  challenge:
    "The matter involved conflicting stakeholder interests, incomplete records, and a compressed legal timetable requiring immediate strategic coordination.",
  solution:
    "Our team implemented a phased legal strategy combining targeted negotiations, evidence-led filings, and executive-level reporting throughout the process.",
  outcome:
    "Delivered a favorable legal outcome, reduced exposure, and established a durable framework to prevent future disputes.",
  practiceArea,
  year: 2011 + index,
  featured: index < 6,
}));
