import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

/* ── Signature motion #2: section reveal (gated on reduced-motion) ── */
export function Reveal({
  children,
  delay = 0,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  const reduce = useReducedMotion();
  if (reduce) return <div className={className}>{children}</div>;
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1], delay }}
    >
      {children}
    </motion.div>
  );
}

/* ── Intentional photo slot — never fake Fullkit facilities ── */
export function PlaceholderImg({
  label,
  dims,
  hint,
  ratio = "aspect-[16/10]",
  dark = false,
}: {
  label: string;
  dims: string;
  hint: string;
  ratio?: string;
  dark?: boolean;
}) {
  return (
    <div
      className={`${ratio} w-full rounded-2xl border-2 border-dashed ${
        dark ? "border-accent/50 bg-ink-soft" : "border-accent-deep/60 bg-mist"
      } flex flex-col items-center justify-center gap-2 p-6 text-center`}
      role="img"
      aria-label={`${label} placeholder — awaiting photo from Fullkit Driving School`}
    >
      <svg
        width="34"
        height="34"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        className={dark ? "text-accent" : "text-accent-deep"}
        aria-hidden="true"
      >
        <rect x="3" y="4" width="18" height="16" rx="2" />
        <circle cx="9" cy="10" r="2" />
        <path d="M3 17l5-4 4 3 3-2 6 5" />
      </svg>
      <p className={`font-display font-bold text-sm ${dark ? "text-paper" : "text-ink"}`}>{label}</p>
      <p className={`text-xs font-medium ${dark ? "text-paper/70" : "text-body/80"}`}>{dims}</p>
      <p className={`text-[11px] max-w-[26ch] ${dark ? "text-paper/55" : "text-body/60"}`}>{hint}</p>
      <span className={`${dark ? "slot-dark" : "slot"} mt-1`}>Photo pending — owner supply</span>
    </div>
  );
}

/* ── Section heading kit (sequential, accessible) ── */
export function SectionHead({
  eyebrow,
  title,
  intro,
  dark = false,
  center = false,
}: {
  eyebrow: string;
  title: string;
  intro?: string;
  dark?: boolean;
  center?: boolean;
}) {
  return (
    <div className={`max-w-2xl ${center ? "mx-auto text-center" : ""}`}>
      <p className={`text-xs font-semibold tracking-[0.18em] uppercase ${dark ? "text-accent" : "text-accent-deep"}`}>{eyebrow}</p>
      <h2 className={`mt-3 text-3xl sm:text-4xl font-extrabold leading-[1.08] ${dark ? "text-paper" : "text-ink"}`}>{title}</h2>
      {intro && (
        <p className={`mt-4 text-base sm:text-lg leading-relaxed ${dark ? "text-paper/75" : "text-body"}`}>{intro}</p>
      )}
    </div>
  );
}

/* ── Primary CTA — WhatsApp deeplink (lift hover) ── */
export function WhatsAppCTA({
  href,
  children,
  size = "lg",
  variant = "accent",
  className = "",
}: {
  href: string;
  children: ReactNode;
  size?: "lg" | "sm";
  variant?: "accent" | "outline" | "ink";
  className?: string;
}) {
  const sizes = size === "lg" ? "px-7 py-4 text-base min-h-[52px]" : "px-5 py-3 text-sm min-h-[44px]";
  const variants = {
    accent: "bg-accent text-ink hover:bg-accent-deep",
    outline: "bg-transparent text-paper border-2 border-paper/40 hover:border-accent hover:text-accent",
    ink: "bg-ink text-paper hover:bg-ink-soft",
  }[variant];
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`cta-lift inline-flex items-center justify-center gap-2 rounded-full font-semibold ${sizes} ${variants} ${className}`}
    >
      <WhatsAppIcon />
      {children}
    </a>
  );
}

export function WhatsAppIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M17.47 14.38c-.3-.15-1.75-.86-2.02-.96-.27-.1-.47-.15-.67.15-.2.3-.77.96-.94 1.16-.17.2-.35.22-.64.07-.3-.15-1.25-.46-2.38-1.47-.88-.78-1.47-1.75-1.64-2.04-.17-.3-.02-.46.13-.6.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.6-.92-2.2-.24-.58-.49-.5-.67-.5h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.01-1.04 2.47s1.06 2.86 1.21 3.06c.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.7.63.71.23 1.36.2 1.87.12.57-.09 1.75-.72 2-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35zM12.05 21.5h-.01a9.44 9.44 0 01-4.8-1.32l-.35-.2-3.57.94.95-3.48-.22-.36a9.42 9.42 0 01-1.44-5.01c0-5.2 4.24-9.44 9.45-9.44 2.52 0 4.9.99 6.68 2.77a9.38 9.38 0 012.76 6.68c0 5.2-4.24 9.44-9.45 9.44zM20.46 3.6A11.35 11.35 0 0012.05.25C5.76.25.64 5.37.63 11.66c0 2.04.53 4.02 1.55 5.77L.54 23.25l5.96-1.56a11.38 11.38 0 005.54 1.41h.01c6.29 0 11.41-5.12 11.42-11.41 0-3.04-1.18-5.9-3.33-8.04z" />
    </svg>
  );
}
