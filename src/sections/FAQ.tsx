import { ChevronDown } from "lucide-react";
import { business } from "../data/business";
import { Reveal, SectionHead } from "../components/ui";

export function FAQ() {
  return (
    <section id="faq" className="bg-mist py-20 sm:py-24 border-y border-line">
      <div className="mx-auto max-w-3xl px-4">
        <Reveal>
          <SectionHead eyebrow="FAQ" title="Questions, answered honestly" intro="Everything you need to know before you enrol." center />
        </Reveal>

        <div className="mt-10 space-y-3">
          {business.faqs.map((f, i) => (
            <Reveal key={i} delay={i * 0.04}>
              <details className="group rounded-2xl border border-line bg-white open:border-accent-deep/70 transition-colors">
                <summary className="flex items-center justify-between gap-4 cursor-pointer list-none px-5 py-4 min-h-[56px] text-ink font-semibold [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <ChevronDown className="h-5 w-5 shrink-0 text-accent-deep transition-transform group-open:rotate-180" aria-hidden="true" />
                </summary>
                <p className="px-5 pb-5 text-body leading-relaxed">{f.a}</p>
              </details>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
