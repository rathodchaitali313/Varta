import { FileText, Languages, Wand2 } from 'lucide-react';

const STEPS = [
  {
    icon: FileText,
    title: 'Paste the notice',
    description: 'Copy any public notice — circular, announcement, or official letter.',
  },
  {
    icon: Languages,
    title: 'Pick your language',
    description: 'Choose English, Hindi, or Marathi — whichever you read best.',
  },
  {
    icon: Wand2,
    title: 'Get a clear explanation',
    description: 'Varta breaks the notice into plain, everyday language.',
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="scroll-mt-20">
      <h2 className="text-center text-base font-semibold text-ink">How Varta works</h2>
      <div className="mt-6 grid gap-3 sm:grid-cols-3">
        {STEPS.map((step) => (
          <div key={step.title} className="card p-5">
            <span className="mb-3 flex h-8 w-8 items-center justify-center rounded-lg bg-brand-light text-brand">
              <step.icon className="h-4 w-4" aria-hidden="true" />
            </span>
            <h3 className="text-sm font-semibold text-ink">{step.title}</h3>
            <p className="mt-1 text-[13px] leading-relaxed text-ink-muted">{step.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
