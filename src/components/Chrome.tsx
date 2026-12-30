import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Phone } from "lucide-react";
import { business } from "../data/business";
import { WhatsAppCTA, WhatsAppIcon } from "./ui";

const NAV = [
  { href: "#training", label: "Training" },
  { href: "#why", label: "Why Fullkit" },
  { href: "#reviews", label: "Reviews" },
  { href: "#faq", label: "FAQ" },
];

export function Header() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 bg-paper/92 backdrop-blur border-b border-line">
      <div className="mx-auto max-w-6xl px-4 h-16 flex items-center justify-between gap-4">
        <a href="#top" className="flex items-center gap-2.5 min-h-[44px]" aria-label={`${business.name} — home`}>
          <span className="grid h-9 w-9 place-items-center rounded-lg bg-ink text-accent font-display font-extrabold text-lg" aria-hidden="true">
            F
          </span>
          <span className="leading-none">
            <span className="block font-display font-extrabold text-ink text-lg tracking-tight">FULLKIT</span>
            <span className="block text-[11px] font-semibold tracking-[0.14em] uppercase text-accent-deep">Driving School</span>
          </span>
        </a>

        <nav aria-label="Primary" className="hidden md:flex items-center gap-1">
          {NAV.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="px-3 py-2 rounded-full text-sm font-semibold text-body hover:text-ink hover:bg-mist transition-colors min-h-[44px] flex items-center"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={`tel:+${business.phone.e164}`}
            className="hidden sm:grid h-11 w-11 place-items-center rounded-full border border-line text-ink hover:border-ink transition-colors"
            aria-label={`Call ${business.phone.label}`}
          >
            <Phone className="h-5 w-5" />
          </a>
          <WhatsAppCTA href={business.waHref(business.waMessages.hero)} size="sm" className="hidden sm:inline-flex">
            Enrol via WhatsApp
          </WhatsAppCTA>
          <a
            href={business.waHref(business.waMessages.hero)}
            target="_blank"
            rel="noopener noreferrer"
            className="sm:hidden grid h-11 w-11 place-items-center rounded-full bg-accent text-ink"
            aria-label="Enrol via WhatsApp"
          >
            <WhatsAppIcon />
          </a>
        </div>
      </div>
    </header>
  );
}

/* Motion moment 3: sticky mobile CTA slides up after the hero */
export function StickyBar() {
  const [show, setShow] = useState(false);
  const reduce = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 320);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="md:hidden fixed inset-x-0 bottom-0 z-50 border-t border-ink-soft/60 bg-ink/95 backdrop-blur px-3 pt-2.5"
          style={{ paddingBottom: "calc(0.625rem + env(safe-area-inset-bottom))" }}
          initial={reduce ? false : { y: 90 }}
          animate={{ y: 0 }}
          exit={reduce ? undefined : { y: 90 }}
          transition={{ type: "tween", duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          role="region"
          aria-label="Quick contact"
        >
          <div className="flex gap-2.5">
            <a
              href={`tel:+${business.phone.e164}`}
              className="cta-lift flex flex-col items-center justify-center min-h-[48px] w-[86px] rounded-full border-2 border-paper/30 text-paper text-xs font-semibold"
            >
              <Phone className="h-4 w-4 mb-0.5" />
              Call now
            </a>
            <a
              href={business.waHref(business.waMessages.hero)}
              target="_blank"
              rel="noopener noreferrer"
              className="cta-lift flex-1 flex items-center justify-center gap-2 min-h-[48px] rounded-full bg-accent text-ink text-sm font-bold"
            >
              <WhatsAppIcon className="h-5 w-5" />
              Enrol via WhatsApp
            </a>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
