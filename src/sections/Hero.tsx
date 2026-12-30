import { motion, useReducedMotion } from "framer-motion";
import { Star, ShieldCheck } from "lucide-react";
import { business } from "../data/business";
import { PlaceholderImg, WhatsAppCTA } from "../components/ui";

/* Motion moment 1: hero stagger entrance (gated on reduced-motion) */
export function Hero() {
  const reduce = useReducedMotion();
  const item = (delay: number) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 24 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const, delay },
        };

  return (
    <section id="top" className="spotlight bg-ink-deep pt-24 pb-14 sm:pt-32 sm:pb-20">
      <div className="mx-auto max-w-6xl px-4 grid lg:grid-cols-[1.05fr_0.95fr] gap-10 lg:gap-14 items-center">
        <div>
          <motion.p {...item(0)} className="text-accent text-xs sm:text-sm font-bold tracking-[0.2em] uppercase">
            {business.hero.eyebrow}
          </motion.p>

          <motion.h1 {...item(0.08)} className="mt-5 text-4xl sm:text-5xl lg:text-[3.6rem] font-extrabold leading-[1.04] text-paper">
            {business.hero.h1}
          </motion.h1>

          <motion.p {...item(0.16)} className="mt-5 text-lg sm:text-xl leading-relaxed text-paper/75 max-w-xl">
            Learn with patient instructors, structured training and practical driving experience at Fullkit Driving School, Ogudu, Lagos.
          </motion.p>

          <motion.div {...item(0.24)} className="mt-8 flex flex-wrap gap-3">
            <WhatsAppCTA href={business.waHref(business.waMessages.hero)}>Enrol via WhatsApp</WhatsAppCTA>
            <a
              href="#training"
              className="cta-lift inline-flex items-center justify-center rounded-full border-2 border-paper/40 px-7 py-4 text-base font-semibold text-paper min-h-[52px] hover:border-accent hover:text-accent transition-colors"
            >
              Explore Our Training
            </a>
          </motion.div>

          <motion.p {...item(0.32)} className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-paper/70">
            <span className="inline-flex items-center gap-1.5">
              <Star className="h-4 w-4 text-accent fill-accent" aria-hidden="true" />
              <strong className="text-paper font-semibold">{business.rating.value}</strong>
              <span>{`Rated by ${business.rating.count} Google reviewers`}</span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="h-4 w-4 text-accent" aria-hidden="true" />
              FRSC-listed driving school
            </span>
          </motion.p>
        </div>

        <motion.div {...item(0.2)}>
          {business.hero.heroImage ? (
            <img
              src={business.hero.heroImage}
              alt={business.hero.heroImageAlt}
              width={1600}
              height={1000}
              fetchPriority="high"
              decoding="async"
              className="w-full rounded-3xl object-cover aspect-[16/10] ring-1 ring-paper/10"
            />
          ) : (
            <PlaceholderImg
              label={business.hero.heroImagePlaceholder.label}
              dims={business.hero.heroImagePlaceholder.dims}
              hint={business.hero.heroImagePlaceholder.hint}
              ratio="aspect-[16/10]"
              dark
            />
          )}
          <p className="mt-3 text-xs text-paper/50 text-center sm:text-left">
            Real Fullkit photography only — never stock presented as the school.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
