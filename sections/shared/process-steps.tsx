const steps = [
  {
    id: "step-1",
    title: "Initial Consultation",
    description: "We understand your context, urgency, and objectives through a structured intake conversation.",
  },
  {
    id: "step-2",
    title: "Strategic Assessment",
    description: "Our attorneys evaluate risks, legal position, and available remedies across scenarios.",
  },
  {
    id: "step-3",
    title: "Execution",
    description: "We negotiate, draft, file, and represent with disciplined communication throughout.",
  },
  {
    id: "step-4",
    title: "Resolution & Follow-up",
    description: "We secure outcomes and provide practical guidance to protect your future position.",
  },
];

export function ProcessSteps() {
  return (
    <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {steps.map((step, index) => (
        <li key={step.id} className="rounded-sm border border-(--border) bg-(--surface-elevated) p-5">
          <p className="text-xs uppercase tracking-[0.18em] text-(--brand-gold)">Step {index + 1}</p>
          <h3 className="mt-2 font-heading text-xl text-(--text-strong)">{step.title}</h3>
          <p className="mt-2 text-sm leading-relaxed text-(--text-muted)">{step.description}</p>
        </li>
      ))}
    </ol>
  );
}
