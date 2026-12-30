import { Heart, TrendingUp, CalendarClock } from "lucide-react";
import { business } from "../data/business";
import { PlaceholderImg, Reveal, SectionHead } from "../components/ui";

const PILLARS = [
  { icon: Heart, ...business.why.pillars[0] },
  { icon: TrendingUp, ...business.why.pillars[1] },
  { icon: CalendarClock, ...business.why.pillars[2] },
];

export function WhyFullkit() {
  return (
    <section id="why" className="bg-paper py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4">
        <Reveal>
          <SectionHead eyebrow="Why Fullkit" title={business.why.title} intro={business.why.intro} />
        </Reveal>

        <div className="mt-10 grid md:grid-cols-3 gap-5">
          {PILLARS.map(({ icon: Icon, title, body }, i) => (
            <Reveal key={title} delay={i * 0.08}>
              <div className="h-full rounded-3xl bg-mist border border-line p-7">
                <span className="grid h-12 w-12 place-items-center rounded-xl bg-ink text-accent" aria-hidden="true">
                  <Icon className="h-6 w-6" />
                </span>
                <h3 className="mt-5 text-xl font-extrabold">{title}</h3>
                <p className="mt-3 text-body leading-relaxed">{body}</p>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Instructors — intentional slots, zero invented qualifications */}
        <div id="instructors" className="mt-20">
          <Reveal>
            <SectionHead eyebrow="Your instructors" title={business.instructors.title} intro={business.instructors.intro} />
          </Reveal>
          <div className="mt-10 grid sm:grid-cols-2 gap-5 max-w-3xl">
            {business.instructors.slots.map((slot, i) => (
              <Reveal key={i} delay={i * 0.08}>
                <article className="rounded-3xl border border-line bg-white p-6">
                  <PlaceholderImg label={slot.photo.label} dims={slot.photo.dims} hint={slot.photo.hint} ratio="aspect-square" />
                  <h3 className="mt-5 text-lg font-extrabold text-ink">{slot.name}</h3>
                  <p className="mt-1.5 text-sm text-body">{slot.detail}</p>
                  <span className="slot mt-3">COLLECT FROM OWNER</span>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
