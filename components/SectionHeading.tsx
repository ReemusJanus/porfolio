import Reveal from "./Reveal";

export default function SectionHeading({
  index,
  eyebrow,
  title,
  intro,
}: {
  index: string;
  eyebrow: string;
  title: React.ReactNode;
  intro?: string;
}) {
  return (
    <Reveal className="mb-14 grid gap-6 border-t border-line pt-8 lg:mb-20 lg:grid-cols-[220px_1fr] lg:gap-10">
      <div className="flex items-baseline gap-4">
        <span className="font-serif text-2xl italic text-gold">{index}</span>
        <span className="eyebrow">{eyebrow}</span>
      </div>
      <div>
        <h2 className="section-title max-w-4xl">{title}</h2>
        {intro && <p className="mt-6 max-w-2xl text-[17px] font-light leading-relaxed text-muted">{intro}</p>}
      </div>
    </Reveal>
  );
}
