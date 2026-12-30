import { BookOpen, Monitor, Car, ArrowRight } from "lucide-react";
import { business } from "../data/business";
import { PlaceholderImg, Reveal, SectionHead, WhatsAppCTA } from "../components/ui";

const ICONS = { book: BookOpen, sim: Monitor, car: Car } as const;

export function Programmes() {
  return (
    <section id="training" className="bg-paper py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4">
        <Reveal>
          <SectionHead
            eyebrow="Training programmes"
            title="Structured training. Real confidence."
            intro={business.programmesIntro}
          />
        </Reveal>

        <div className="mt-10 grid md:grid-cols-3 gap-5">
          {business.programmes.map((p, i) => {
            const Icon = ICONS[p.icon];
            return (
              <Reveal key={p.id} delay={i * 0.08}>
                <article className="h-full flex flex-col rounded-3xl border border-line bg-white p-7 hover:border-accent-deep transition-colors">
                  <span className="grid h-12 w-12 place-items-center rounded-xl bg-accent/15 text-accent-deep" aria-hidden="true">
                    <Icon className="h-6 w-6" />
                  </span>
                  <h3 className="mt-5 text-xl font-extrabold">{p.title}</h3>
                  <p className="mt-3 text-body leading-relaxed flex-1">{p.body}</p>

                  <div className="mt-5 pt-5 border-t border-line flex flex-wrap gap-2">
                    <span className="slot" title="Duration confirmed by the school">
                      Duration: {p.durationSlot}
                    </span>
                    <span className="slot" title="Fee confirmed by the school">
                      Fee: {p.feeSlot}
                    </span>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={0.1}>
          <div className="mt-6 flex flex-wrap items-center gap-3 rounded-2xl bg-mist border border-line px-5 py-4 text-sm">
            <span className="font-bold text-ink uppercase tracking-wider text-xs">Owner-confirmed details</span>
            <span className="slot">Transmission: {business.transmissionSlot}</span>
            <span className="slot">Schedule: {business.scheduleSlot}</span>
            <span className="text-body/80">— filled in once the school confirms; never guessed.</span>
          </div>
        </Reveal>

        <Reveal delay={0.15}>
          <div className="mt-9">
            <WhatsAppCTA href={business.waHref(business.waMessages.programmes)}>
              Ask about courses & fees
            </WhatsAppCTA>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function Learning() {
  return (
    <section id="experience" className="bg-mist py-20 sm:py-24 border-y border-line">
      <div className="mx-auto max-w-6xl px-4">
        <Reveal>
          <SectionHead eyebrow="Learning experience" title={business.learning.title} intro={business.learning.intro} center />
        </Reveal>

        <ol className="mt-12 grid md:grid-cols-3 gap-6 list-none">
          {business.learning.steps.map((step, i) => (
            <Reveal key={step.stage} delay={i * 0.08}>
              <li className="relative">
                <div className="flex items-center gap-3">
                  <span className="grid h-11 w-11 place-items-center rounded-full bg-ink text-accent font-display font-extrabold" aria-hidden="true">
                    {step.stage}
                  </span>
                  {i < business.learning.steps.length - 1 && (
                    <span className="hidden md:flex flex-1 items-center" aria-hidden="true">
                      <span className="h-px flex-1 bg-line" />
                      <ArrowRight className="h-4 w-4 text-accent-deep -mr-1" />
                    </span>
                  )}
                </div>
                <h3 className="mt-4 text-2xl font-extrabold">{step.title}</h3>
                <p className="mt-2 text-body leading-relaxed">{step.body}</p>
                <div className="mt-4">
                  <PlaceholderImg
                    label={step.photoSlot.label}
                    dims={step.photoSlot.dims}
                    hint={step.photoSlot.hint}
                    ratio="aspect-[3/2]"
                  />
                </div>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
