export type LegalService = {
  id: string;
  title: string;
  summary: string;
  practiceArea: string;
};

export const legalServices: LegalService[] = [
  { id: "service-1", title: "Civil Dispute Resolution", summary: "Support in private legal disputes involving obligations, persons, and property.", practiceArea: "Civil Litigation" },
  { id: "service-2", title: "Court Representation", summary: "Representation in hearings, pleadings, and court-driven civil processes.", practiceArea: "Civil Litigation" },
  { id: "service-3", title: "Commercial Agreements", summary: "Drafting and review of business contracts and commercial arrangements.", practiceArea: "Commercial Law" },
  { id: "service-4", title: "Business Legal Advisory", summary: "General legal guidance for commercial operations and transactions.", practiceArea: "Commercial Law" },
  { id: "service-5", title: "Property Transfers", summary: "Conveyancing support for transfer of immovable property ownership.", practiceArea: "Conveyancing" },
  { id: "service-6", title: "Conveyancing Process Support", summary: "End-to-end assistance through legal transfer documentation and compliance.", practiceArea: "Conveyancing" },
  { id: "service-7", title: "Criminal Defence Support", summary: "Legal support from arrest stage through court proceedings.", practiceArea: "Criminal Law" },
  { id: "service-8", title: "Criminal Court Representation", summary: "Representation in criminal matters involving charging, trial, and sentencing.", practiceArea: "Criminal Law" },
  { id: "service-9", title: "Workplace Dispute Support", summary: "Legal support in employer-employee disputes and disciplinary processes.", practiceArea: "Labour Law" },
  { id: "service-10", title: "Labour Compliance Advice", summary: "Guidance on rights and obligations in employment relationships.", practiceArea: "Labour Law" },
  { id: "service-11", title: "Contract Drafting", summary: "Preparation of contracts with clear obligations and enforceability focus.", practiceArea: "Contracts" },
  { id: "service-12", title: "Contract Enforcement", summary: "Support when contractual obligations are disputed or breached.", practiceArea: "Contracts" },
  { id: "service-13", title: "Litigation Strategy", summary: "Strategic planning before and during active litigation.", practiceArea: "Litigation" },
  { id: "service-14", title: "Evidence and Pleading Preparation", summary: "Document and evidence preparation for court-driven disputes.", practiceArea: "Litigation" },
  { id: "service-15", title: "Multi-Area Legal Support", summary: "Assistance where legal matters overlap across multiple disciplines.", practiceArea: "Additional Legal Services" },
  { id: "service-16", title: "General Legal Advisory", summary: "Additional legal support tailored to unique client requirements.", practiceArea: "Additional Legal Services" },
];
