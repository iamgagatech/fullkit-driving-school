import { Star, Quote, ExternalLink } from "lucide-react";
import { business } from "../data/business";
import { Reveal, SectionHead, WhatsAppCTA } from "../components/ui";

export function Reviews() {
  return (
    <section id="reviews" className="spotlight bg-ink-deep py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <Reveal>
            <SectionHead
              eyebrow="Proof"
              title={business.testimonials.title}
              intro={business.testimonials.intro}
              dark
            />
          </Reveal>
          <Reveal delay={0.1}>
            <div className="flex items-center gap-3 rounded-2xl border border-paper/15 px-5 py-4">
              <span className="font-display text-5xl font-extrabold text-paper leading-none">{business.rating.value}</span>
              <span>
                <span className="flex gap-0.5" aria-hidden="true">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 text-accent fill-accent" />
                  ))}
                </span>
                <span className="mt-1 block text-sm text-paper/70">{`Rated by ${business.rating.count} Google reviewers`}</span>
              </span>
            </div>
          </Reveal>
        </div>

        {/* Genuine excerpts only — designed slots until the owner supplies verbatim quotes */}
        <div className="mt-10 grid md:grid-cols-3 gap-5">
          {business.testimonials.slots.map((t, i) => (
            <Reveal key={i} delay={i * 0.08}>
              <figure className="h-full flex flex-col rounded-3xl border-2 border-dashed border-accent/50 bg-ink-soft p-6">
                <Quote className="h-6 w-6 text-accent" aria-hidden="true" />
                <blockquote className="mt-4 text-paper/85 leading-relaxed flex-1 text-[15px]">{t.quote}</blockquote>
                <figcaption className="mt-5 pt-4 border-t border-paper/10 flex items-center justify-between gap-2">
                  <span className="text-sm font-semibold text-paper">{t.author}</span>
                  <span className="slot-dark">Verbatim only</span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.12}>
          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href={business.googleSearchUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="cta-lift inline-flex items-center gap-2 rounded-full border-2 border-paper/40 px-6 py-3.5 text-sm font-semibold text-paper min-h-[48px] hover:border-accent hover:text-accent transition-colors"
            >
              Read our reviews on Google
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
            </a>
            <WhatsAppCTA href={business.waHref(business.waMessages.general)} size="sm">
              Ask a question
            </WhatsAppCTA>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function Process() {
  return (
    <section id="enrol-process" className="bg-paper py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4">
        <Reveal>
          <SectionHead eyebrow="Enrolment" title={business.process.title} intro={business.process.intro} />
        </Reveal>

        <ol className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-5 list-none">
          {business.process.steps.map((s, i) => (
            <Reveal key={s.n} delay={i * 0.07}>
              <li className="relative h-full rounded-3xl border border-line bg-white p-6">
                <span className="grid h-10 w-10 place-items-center rounded-full bg-accent text-ink font-display font-extrabold" aria-hidden="true">
                  {s.n}
                </span>
                <h3 className="mt-4 text-lg font-extrabold">{s.title}</h3>
                <p className="mt-2 text-sm text-body leading-relaxed">{s.body}</p>
              </li>
            </Reveal>
          ))}
        </ol>

        <Reveal delay={0.15}>
          <div className="mt-10">
            <WhatsAppCTA href={business.waHref(business.waMessages.hero)}>Start step 1 — message us</WhatsAppCTA>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
