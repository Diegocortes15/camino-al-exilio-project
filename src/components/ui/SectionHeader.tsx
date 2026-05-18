import { Reveal } from './Reveal';

interface SectionHeaderProps {
  number: string;
  label: string;
  heading: string;
  subhead?: string;
}

export function SectionHeader({ number, label, heading, subhead }: SectionHeaderProps) {
  return (
    <div className="grid md:grid-cols-12 gap-6 mb-12 md:mb-16">
      <Reveal className="md:col-span-3 flex items-start gap-3">
        <span className="font-mono text-xs hairline accent-text mt-1.5">{number}</span>
        <span className="font-mono text-xs hairline text-dust mt-1.5">{label}</span>
      </Reveal>
      <Reveal delay={100} className="md:col-span-9">
        <h2 className="font-display text-5xl md:text-7xl lg:text-8xl leading-[0.9] text-bone max-w-4xl">
          {heading}
        </h2>
        {subhead && <p className="mt-4 text-dust max-w-2xl">{subhead}</p>}
      </Reveal>
    </div>
  );
}
