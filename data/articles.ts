import { Article } from "@/types";

const articleSeed = [
  ["board-governance-in-volatile-markets", "Board Governance in Volatile Markets", "Corporate"],
  ["navigating-high-conflict-family-mediation", "Navigating High-Conflict Family Mediation", "Family Law"],
  ["property-due-diligence-for-portfolio-investors", "Property Due Diligence for Portfolio Investors", "Property"],
  ["employment-contract-clauses-that-prevent-disputes", "Employment Contract Clauses That Prevent Disputes", "Employment"],
  ["commercial-litigation-early-risk-assessment", "Commercial Litigation and Early Risk Assessment", "Litigation"],
  ["what-to-expect-after-an-arrest", "What to Expect After an Arrest", "Criminal Defense"],
  ["maximizing-personal-injury-claims", "Maximizing Personal Injury Claims", "Personal Injury"],
  ["estate-planning-for-blended-families", "Estate Planning for Blended Families", "Estate Planning"],
  ["immigration-compliance-for-scaling-startups", "Immigration Compliance for Scaling Startups", "Immigration"],
  ["managing-tax-risk-during-expansion", "Managing Tax Risk During Expansion", "Tax"],
  ["negotiating-better-commercial-terms", "Negotiating Better Commercial Terms", "Commercial"],
  ["contract-remedies-every-founder-should-know", "Contract Remedies Every Founder Should Know", "Contract Law"],
  ["ip-risk-in-ai-contracts", "IP Risk in AI Contracts", "Intellectual Property"],
  ["labour-relations-during-restructuring", "Labour Relations During Restructuring", "Labour Law"],
  ["consumer-protection-compliance-playbook", "Consumer Protection Compliance Playbook", "Consumer Protection"],
  ["cross-border-m-and-a-legal-checklist", "Cross-Border M&A Legal Checklist", "Corporate"],
  ["family-trusts-and-asset-protection", "Family Trusts and Asset Protection", "Family Law"],
  ["commercial-leasing-risk-mitigation", "Commercial Leasing Risk Mitigation", "Property"],
  ["workplace-investigations-best-practices", "Workplace Investigations Best Practices", "Employment"],
  ["arbitration-vs-litigation-for-companies", "Arbitration vs Litigation for Companies", "Litigation"],
  ["defending-regulatory-criminal-allegations", "Defending Regulatory Criminal Allegations", "Criminal Defense"],
  ["settlement-structures-in-injury-cases", "Settlement Structures in Injury Cases", "Personal Injury"],
  ["succession-planning-for-business-owners", "Succession Planning for Business Owners", "Estate Planning"],
  ["hiring-global-talent-legally", "Hiring Global Talent Legally", "Immigration"],
  ["tax-controversy-readiness-guide", "Tax Controversy Readiness Guide", "Tax"],
] as const;

export const articles: Article[] = articleSeed.map(([slug, title, category], index) => ({
  id: `article-${index + 1}`,
  slug,
  title,
  excerpt: `A practical legal perspective on ${title.toLowerCase()}, designed to help decision-makers reduce risk and act with confidence.`,
  content:
    "Legal strategy is most effective when clarity, timing, and execution are aligned. In this insight, we outline practical considerations, common pitfalls, and a framework for making informed legal decisions in complex environments.",
  category,
  author: index % 2 === 0 ? "Amelia Hart" : "Daniel Okafor",
  publishedAt: new Date(2024, (index % 12), 2 + (index % 27)).toISOString(),
  readTime: `${4 + (index % 7)} min read`,
  featured: index < 5,
}));

export const articleMap = new Map(articles.map((article) => [article.slug, article]));
