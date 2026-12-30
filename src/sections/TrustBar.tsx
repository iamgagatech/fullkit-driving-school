import { Star, ShieldCheck, BookOpen, Users } from "lucide-react";
import { business } from "../data/business";
import { Reveal } from "../components/ui";

const ITEMS = [
  {
    icon: Star,
    text: (
      <>
        <strong className="text-ink font-bold">{business.rating.value}</strong> — {`Rated by ${business.rating.count} Google reviewers`}
      </>
    ),
  },
  { icon: ShieldCheck, text: <>FRSC-listed driving school</> },
  { icon: BookOpen, text: <>Theory · Simulator · Practical · Road lessons</> },
  { icon: Users, text: <>Patient, beginner-first instruction</> },
];

export function TrustBar() {
  return (
    <section aria-label="Trust markers" className="bg-mist border-b border-line">
      <div className="mx-auto max-w-6xl px-4 py-5 grid grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-4">
        {ITEMS.map(({ icon: Icon, text }, i) => (
          <Reveal key={i} delay={i * 0.05}>
            <div className="flex items-center gap-2.5 text-sm text-body">
              <Icon className="h-5 w-5 shrink-0 text-accent-deep" aria-hidden="true" />
              <span className="leading-snug">{text}</span>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
