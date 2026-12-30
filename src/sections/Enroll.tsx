import { useState } from "react";
import { Phone, Mail, MapPin, Instagram, Facebook, Send, Navigation } from "lucide-react";
import { business } from "../data/business";
import { Reveal, SectionHead, WhatsAppCTA, WhatsAppIcon } from "../components/ui";

const PROGRAMME_OPTIONS = [
  "Theory & Road Rules",
  "Simulator Practice",
  "Practical & Road Lessons",
  "Not sure yet — advise me",
];

type Errors = Partial<Record<"name" | "phone" | "programme", string>>;

function validate(name: string, phone: string, programme: string): Errors {
  const errors: Errors = {};
  if (name.trim().length < 2) errors.name = "Please enter your full name.";
  const cleaned = phone.replace(/[\s()-]/g, "");
  if (!/^(?:\+?234|0)\d{10}$/.test(cleaned))
    errors.phone = "Enter a valid Nigerian number, e.g. 0802 105 6648.";
  if (!programme) errors.programme = "Choose a programme (or 'Not sure yet').";
  return errors;
}

export function Enroll() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [programme, setProgramme] = useState("");
  const [note, setNote] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const found = validate(name, phone, programme);
    setErrors(found);
    if (Object.keys(found).length > 0) return;
    setSubmitted(true);
    const msg = business.waMessages.fromForm(name.trim(), phone.trim(), programme, note.trim());
    window.open(business.waHref(msg), "_blank", "noopener,noreferrer");
  }

  const fieldClass = (bad?: string) =>
    `w-full rounded-xl border px-4 py-3.5 min-h-[48px] bg-paper text-ink placeholder:text-body/50 focus:outline-none focus:border-accent-deep focus:ring-2 focus:ring-accent/40 ${
      bad ? "border-red-600" : "border-line"
    }`;

  return (
    <section id="contact" className="spotlight bg-ink-deep pt-20 sm:pt-24 pb-12">
      <div className="mx-auto max-w-6xl px-4">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-14">
          {/* Final CTA + contact details */}
          <div>
            <Reveal>
              <SectionHead eyebrow="Enrol today" title={business.finalCta.title} intro={business.finalCta.body} dark />
            </Reveal>

            <Reveal delay={0.08}>
              <div className="mt-8 flex flex-wrap gap-3">
                <WhatsAppCTA href={business.waHref(business.waMessages.hero)}>Enrol via WhatsApp</WhatsAppCTA>
                <a
                  href={`tel:+${business.phone.e164}`}
                  className="cta-lift inline-flex items-center gap-2 rounded-full border-2 border-paper/40 px-7 py-4 text-base font-semibold text-paper min-h-[52px] hover:border-accent hover:text-accent transition-colors"
                >
                  <Phone className="h-5 w-5" aria-hidden="true" />
                  {business.phone.label}
                </a>
              </div>
            </Reveal>

            <Reveal delay={0.14}>
              <address className="mt-10 not-italic space-y-4 text-paper/80">
                <p className="flex items-start gap-3">
                  <MapPin className="h-5 w-5 mt-0.5 text-accent shrink-0" aria-hidden="true" />
                  <span>
                    {business.address.street},<br />
                    {business.address.area}, {business.address.city}
                  </span>
                </p>
                <p className="flex items-center gap-3">
                  <Phone className="h-5 w-5 text-accent shrink-0" aria-hidden="true" />
                  <a href={`tel:+${business.phone.e164}`} className="hover:text-accent transition-colors min-h-[44px] inline-flex items-center">
                    {business.phone.label}
                    <span className="ml-2 text-xs text-paper/50">({business.phone.source})</span>
                  </a>
                </p>
                <p className="flex items-center gap-3">
                  <Phone className="h-5 w-5 text-accent shrink-0" aria-hidden="true" />
                  <a href={`tel:+${business.phoneAlt.e164}`} className="hover:text-accent transition-colors min-h-[44px] inline-flex items-center">
                    {business.phoneAlt.label}
                    <span className="ml-2 text-xs text-paper/50">({business.phoneAlt.source})</span>
                  </a>
                </p>
                <p className="flex items-center gap-3">
                  <Mail className="h-5 w-5 text-accent shrink-0" aria-hidden="true" />
                  <a href={`mailto:${business.email}`} className="hover:text-accent transition-colors break-all min-h-[44px] inline-flex items-center">
                    {business.email}
                  </a>
                </p>
                <div className="flex gap-3 pt-1">
                  <a
                    href={business.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="grid h-11 w-11 place-items-center rounded-full border border-paper/30 hover:border-accent hover:text-accent transition-colors"
                    aria-label="Fullkit on Instagram"
                  >
                    <Instagram className="h-5 w-5" />
                  </a>
                  <a
                    href={business.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="grid h-11 w-11 place-items-center rounded-full border border-paper/30 hover:border-accent hover:text-accent transition-colors"
                    aria-label="Fullkit on Facebook"
                  >
                    <Facebook className="h-5 w-5" />
                  </a>
                </div>
              </address>
            </Reveal>
          </div>

          {/* Enrollment form — validated, then hands off to WhatsApp */}
          <Reveal delay={0.1}>
            <div className="rounded-3xl bg-paper p-6 sm:p-8 border border-line">
              <h3 className="text-xl font-extrabold">Request a call back</h3>
              <p className="mt-1.5 text-sm text-body">
                Fill this in — it opens WhatsApp with your details pre-filled. Nothing is stored on this site.
              </p>

              <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
                <div>
                  <label htmlFor="enq-name" className="block text-sm font-semibold text-ink mb-1.5">
                    Full name <span className="text-accent-deep" aria-hidden="true">*</span>
                  </label>
                  <input
                    id="enq-name"
                    type="text"
                    autoComplete="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    aria-invalid={!!errors.name}
                    aria-describedby={errors.name ? "err-name" : undefined}
                    className={fieldClass(errors.name)}
                    placeholder="e.g. Adaeze Okafor"
                  />
                  {errors.name && (
                    <p id="err-name" role="alert" className="mt-1.5 text-sm font-medium text-red-700">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="enq-phone" className="block text-sm font-semibold text-ink mb-1.5">
                    Phone number <span className="text-accent-deep" aria-hidden="true">*</span>
                  </label>
                  <input
                    id="enq-phone"
                    type="tel"
                    inputMode="tel"
                    autoComplete="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    aria-invalid={!!errors.phone}
                    aria-describedby={errors.phone ? "err-phone" : undefined}
                    className={fieldClass(errors.phone)}
                    placeholder="0802 105 6648"
                  />
                  {errors.phone && (
                    <p id="err-phone" role="alert" className="mt-1.5 text-sm font-medium text-red-700">
                      {errors.phone}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="enq-programme" className="block text-sm font-semibold text-ink mb-1.5">
                    Programme of interest <span className="text-accent-deep" aria-hidden="true">*</span>
                  </label>
                  <select
                    id="enq-programme"
                    value={programme}
                    onChange={(e) => setProgramme(e.target.value)}
                    aria-invalid={!!errors.programme}
                    aria-describedby={errors.programme ? "err-programme" : undefined}
                    className={fieldClass(errors.programme)}
                  >
                    <option value="">Choose an option…</option>
                    {PROGRAMME_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                  {errors.programme && (
                    <p id="err-programme" role="alert" className="mt-1.5 text-sm font-medium text-red-700">
                      {errors.programme}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="enq-note" className="block text-sm font-semibold text-ink mb-1.5">
                    Anything we should know? <span className="font-normal text-body/70">(optional)</span>
                  </label>
                  <textarea
                    id="enq-note"
                    rows={3}
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    className={fieldClass()}
                    placeholder="Preferred days, experience level, questions…"
                  />
                </div>

                <button
                  type="submit"
                  className="cta-lift w-full inline-flex items-center justify-center gap-2 rounded-full bg-accent text-ink px-6 py-4 min-h-[52px] font-bold hover:bg-accent-deep transition-colors"
                >
                  <WhatsAppIcon className="h-5 w-5" />
                  Send enrolment request
                </button>

                <p aria-live="polite" className="text-xs text-body/80 text-center">
                  {submitted
                    ? "WhatsApp should have opened with your message. If it didn't, tap any WhatsApp button instead."
                    : "Opens WhatsApp with your details pre-filled — you review before sending."}
                </p>
              </form>
            </div>
          </Reveal>
        </div>

        {/* Google Maps — lazy, titled, real address query */}
        <Reveal delay={0.1}>
          <div className="mt-14 rounded-3xl overflow-hidden border border-paper/15">
            <iframe
              title="Map to Fullkit Driving School, Ogudu Road, Lagos"
              src={`https://www.google.com/maps?q=${encodeURIComponent(business.address.mapsQuery)}&output=embed`}
              width="100%"
              height="340"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full block"
            />
          </div>
          <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
            <p className="text-sm text-paper/60">
              {business.name} — {business.address.street}, {business.address.area}.
            </p>
            <a
              href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(business.address.mapsQuery)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="cta-lift inline-flex items-center gap-2 rounded-full bg-paper text-ink px-6 py-3.5 text-sm font-bold min-h-[48px]"
            >
              <Navigation className="h-4 w-4" aria-hidden="true" />
              Get directions
            </a>
          </div>
        </Reveal>
      </div>

      <Footer />
    </section>
  );
}

function Footer() {
  return (
    <footer className="mt-16 border-t border-paper/10">
      <div className="mx-auto max-w-6xl px-4 py-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-paper/60">
        <div className="flex items-center gap-2.5">
          <span className="grid h-8 w-8 place-items-center rounded-lg bg-accent text-ink font-display font-extrabold" aria-hidden="true">
            F
          </span>
          <span className="font-semibold text-paper/85">
            {business.name} · {business.locality}
          </span>
        </div>
        <p>© {new Date().getFullYear()} {business.name}. All rights reserved.</p>
        <div className="flex items-center gap-2">
          <a href={`mailto:${business.email}`} className="hover:text-accent transition-colors min-h-[44px] inline-flex items-center">
            Email
          </a>
          <span aria-hidden="true">·</span>
          <a href={business.waHref(business.waMessages.general)} target="_blank" rel="noopener noreferrer" className="hover:text-accent transition-colors inline-flex items-center gap-1.5 min-h-[44px]">
            <Send className="h-4 w-4" aria-hidden="true" /> WhatsApp
          </a>
        </div>
      </div>
    </footer>
  );
}
