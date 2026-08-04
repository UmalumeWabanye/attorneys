import { CaseStudy } from "@/types";

const caseSeed = [
  ["Urgent Lease Cancellation and Eviction Process", "Civil Litigation", "Private Client"],
  ["Commercial Contract Breach Dispute", "Commercial Law", "SME"],
  ["Residential Property Transfer Matter", "Conveyancing", "Property"],
  ["Criminal Court Representation", "Criminal Law", "Private Client"],
  ["Workplace Dismissal and Labour Dispute", "Labour Law", "Employment"],
  ["Contract Enforcement and Recovery", "Contracts", "Commercial"],
  ["Court-Led Litigation Planning", "Litigation", "General"],
  ["Multi-Discipline Advisory Support", "Additional Legal Services", "General"],
] as const;

export const caseStudies: CaseStudy[] = caseSeed.map(([title, practiceArea, industry], index) => ({
  id: `case-${index + 1}`,
  title,
  industry,
  summary: `Representative ${practiceArea.toLowerCase()} matter handled with structured legal guidance and clear client communication.`,
  challenge:
    "The matter required urgent legal analysis, careful document review, and clear procedural direction.",
  solution:
    "Our team applied a phased strategy: case assessment, legal positioning, and focused representation based on the matter's priorities.",
  outcome:
    "Provided practical legal resolution pathways and next-step recommendations tailored to the client context.",
  practiceArea,
  year: 2023 + index,
  featured: index < 6,
}));
