// ─────────────────────────────────────────────────────────────
// Fullkit Driving School — CONTENT SWAP FILE
// Every editable string on the site lives in this one file.
// Look for ⚠️ CONTENT: markers — confirm those with the owner
// before the site goes live. Nothing here is invented; slots
// marked [COLLECT FROM OWNER] are designed to look intentional.
// ─────────────────────────────────────────────────────────────

export const business = {
  // ⚠️ CONTENT: business name (as registered / on Google)
  name: "Fullkit Driving School",
  shortName: "Fullkit",
  // ⚠️ CONTENT: locality line shown in hero eyebrow + footer
  locality: "Ogudu, Lagos",

  // ── Contact (⚠️ VERIFY both numbers with owner before launch) ──
  phone: {
    label: "0802 105 6648", // ⚠️ CONTENT: Google listing number — confirm
    e164: "2348021056648",
    source: "Google listing",
    verified: false, // ⚠️ VERIFY: set true once owner confirms
  },
  phoneAlt: {
    label: "0806 840 5618", // ⚠️ CONTENT: FRSC directory number — confirm
    e164: "2348068405618",
    source: "FRSC directory",
    verified: false,
  },
  // ⚠️ VERIFY: WhatsApp deeplink uses `phone` — confirm before connecting WhatsApp
  whatsappNumber: "2348021056648", // ⚠️ CONTENT: [WHATSAPP_NUMBER_CONFIRMATION]
  email: "fullkitds@gmail.com", // ⚠️ CONTENT: confirmed from dossier
  address: {
    street: "58 Ogudu Road, God's Grace Plaza, Kosofe",
    area: "Ojota/Ogudu",
    city: "Lagos",
    country: "Nigeria",
    // ⚠️ VERIFY: Google Maps embed query — confirm exact pin with owner
    mapsQuery: "58 Ogudu Road, Ogudu, Lagos, Nigeria",
  },
  instagram: "https://www.instagram.com/fullkit_drivingschool/",
  facebook: "https://www.facebook.com/profile.php?id=61563196884437",
  // Real Google search link — used for "read our reviews" (no invented review URL)
  googleSearchUrl: "https://www.google.com/search?q=Fullkit+Driving+School+Ogudu+Lagos",

  // ── Reputation (real, verifiable phrasing only) ──
  rating: {
    value: "5.0",
    count: 49, // ⚠️ VERIFY: snapshot showed 48, later lookup 49 — re-check at launch
  },
  frscListed: true, // FRSC directory listing: Yes
  // ⚠️ CONTENT: [550_PLUS_STUDENTS_VERIFICATION] — NOT used anywhere as a claim.
  // Only add a student count to this site once the owner verifies it.

  // ── WhatsApp deeplink helper ──
  waHref(message: string) {
    return `https://wa.me/${business.whatsappNumber}?text=${encodeURIComponent(message)}`;
  },

  // ⚠️ CONTENT: pre-filled WhatsApp messages (edit tone freely)
  waMessages: {
    hero: `Hello Fullkit Driving School! I'd like to enrol. I saw your website — please send me course details, fees and the training schedule.`,
    programmes: `Hello Fullkit Driving School! I'm interested in your training programmes. Please send me details, fees and available start dates.`,
    general: `Hello Fullkit Driving School! I have a question about learning to drive.`,
    fromForm: (name: string, phone: string, programme: string, note: string) =>
      `Hello Fullkit Driving School! My name is ${name} (${phone}). I'd like to enrol${programme ? ` — ${programme}` : ""}.${note ? ` Note: ${note}` : ""}`,
  },

  // ── Hero ──
  hero: {
    eyebrow: "FULLKIT DRIVING SCHOOL · OGUDU, LAGOS", // recognition in <5s
    h1: "From nervous beginner to confident driver.",
    // ⚠️ CONTENT: hero photo — real Fullkit photo only, never stock as "Fullkit"
    heroImage: null as string | null, // set to "/hero.jpg" when owner supplies photo
    heroImageAlt: "Learner driver training with Fullkit Driving School in Ogudu, Lagos",
    heroImagePlaceholder: {
      label: "Hero photo",
      dims: "1600 × 1000 px",
      hint: "Owner-supplied training photo — or their IG grid, first 6 posts",
    },
  },

  // ── Training programmes (owner-evidenced components only) ──
  programmesIntro:
    "Every Fullkit student follows the same structured path — classroom theory, simulator time, then real road practice with patient instructors.",
  programmes: [
    {
      id: "theory",
      title: "Theory & Road Rules",
      body: "Classroom fundamentals: road signs, rules of the road and safe-driving judgement — the confidence that starts before you turn the key.",
      durationSlot: "[COURSE_DURATION]", // ⚠️ CONTENT: owner to confirm
      feeSlot: "[COURSE_PRICE]", // ⚠️ CONTENT: owner to confirm — never invent pricing
      icon: "book" as const,
    },
    {
      id: "simulator",
      title: "Simulator Practice",
      body: "Build muscle memory in a risk-free environment first — junctions, hazards and reactions — so your first real drive feels familiar.",
      durationSlot: "[COURSE_DURATION]",
      feeSlot: "[COURSE_PRICE]",
      icon: "sim" as const,
    },
    {
      id: "practical",
      title: "Practical & Road Lessons",
      body: "In-car training on real Lagos roads with an instructor beside you — steady, correction-free progress at your pace.",
      durationSlot: "[COURSE_DURATION]",
      feeSlot: "[COURSE_PRICE]",
      icon: "car" as const,
    },
  ],
  transmissionSlot: "[MANUAL_OR_AUTOMATIC]", // ⚠️ CONTENT: owner to confirm
  scheduleSlot: "[TRAINING_SCHEDULE]", // ⚠️ CONTENT: owner to confirm

  // ── Learning experience (Theory → Simulator → Practical) ──
  learning: {
    title: "Your learning experience",
    intro: "Three stages, one steady progression — designed so nervous beginners never feel rushed.",
    steps: [
      {
        stage: "01",
        title: "Theory",
        body: "Learn the rules, signs and judgement behind every safe decision.",
        photoSlot: { label: "Theory class photo", dims: "1200 × 800 px", hint: "Their IG grid, first 6 posts" },
      },
      {
        stage: "02",
        title: "Simulator",
        body: "Practise hazards and control with zero risk before hitting the road.",
        photoSlot: { label: "Simulator photo", dims: "1200 × 800 px", hint: "[SIMULATOR_PHOTOS] — owner's simulator setup" },
      },
      {
        stage: "03",
        title: "Practical",
        body: "Drive real roads with your instructor — calm, corrected, confident.",
        photoSlot: { label: "In-car lesson photo", dims: "1200 × 800 px", hint: "Owner's training vehicle — [TRAINING_VEHICLE_PHOTOS]" },
      },
    ],
  },

  // ── Why choose Fullkit ──
  why: {
    title: "Why learners choose Fullkit",
    intro: "Patience, confidence, flexibility — the three things our students say mattered most.",
    pillars: [
      {
        title: "Patience",
        body: "Nervous beginners are welcome here. Instructors explain, correct and encourage — never rush or shout.",
      },
      {
        title: "Confidence",
        body: "Structured training — theory, simulator, then practical — so every skill is built, not guessed.",
      },
      {
        title: "Flexibility",
        body: "Training built around real schedules. Ask about available slots when you message us.",
      },
    ],
  },

  // ── Instructors ──
  instructors: {
    title: "Meet your instructors",
    intro: "Patient, FRSC-aware professionals who teach for life, not just for the test.",
    slots: [
      {
        photo: { label: "Instructor 1", dims: "800 × 800 px", hint: "[INSTRUCTOR_PHOTOS] — owner's team photos, not stock" },
        name: "[INSTRUCTOR NAME]", // ⚠️ CONTENT: [COLLECT FROM OWNER]
        detail: "[Role, years teaching & certifications — COLLECT FROM OWNER]",
      },
      {
        photo: { label: "Instructor 2", dims: "800 × 800 px", hint: "[INSTRUCTOR_PHOTOS] — owner's team photos, not stock" },
        name: "[INSTRUCTOR NAME]", // ⚠️ CONTENT: [COLLECT FROM OWNER]
        detail: "[Role, years teaching & certifications — COLLECT FROM OWNER]",
      },
    ],
  },

  // ── Testimonials (NO invented quotes — genuine excerpts only) ──
  testimonials: {
    title: "Rated 5.0 by Google reviewers",
    intro: `Real words from real students. Rated ${"5.0"} by ${"49"} Google reviewers — full reviews on our Google listing.`,
    // ⚠️ CONTENT: pull 2–3 genuine excerpts from the 49 Google reviews (with permission)
    slots: [
      { quote: "[Genuine review excerpt — COLLECT FROM OWNER: pull verbatim from Google reviews]", author: "Google reviewer" },
      { quote: "[Genuine review excerpt — COLLECT FROM OWNER: pull verbatim from Google reviews]", author: "Google reviewer" },
      { quote: "[Genuine review excerpt — COLLECT FROM OWNER: pull verbatim from Google reviews]", author: "Google reviewer" },
    ],
  },

  // ── Enrollment process ──
  process: {
    title: "How enrolment works",
    intro: "Four simple steps from first message to first lesson.",
    steps: [
      { n: "1", title: "Message us", body: "Tap any WhatsApp button and tell us you want to learn." },
      { n: "2", title: "We confirm the details", body: "Course options, current fees, duration and schedule — answered directly by the school." },
      { n: "3", title: "Pick your start date", body: "Choose the training slot that fits your week." },
      { n: "4", title: "Start training", body: "Theory → simulator → practical. You're on your way." },
    ],
  },

  // ── FAQ (answers use only dossier facts; unknowns defer to WhatsApp) ──
  faqs: [
    {
      q: "I'm a nervous beginner — is Fullkit right for me?",
      a: "Yes. Patient, confidence-building instruction is exactly what our students talk about. You'll start with theory and simulator practice before any real-road driving, so nothing feels rushed.",
    },
    {
      q: "What training do you offer?",
      a: "Theory, simulator practice, practical in-car lessons and road lessons — a structured path from classroom to confident driving.",
    },
    {
      q: "How much are the courses and how long do they take?",
      a: `Fees and duration are confirmed directly by the school so you always get the current figures — message us on WhatsApp for today's rates. Training schedule: ${"[TRAINING_SCHEDULE]"}.`,
    },
    {
      q: "Manual or automatic?",
      a: "Message us on WhatsApp and tell us your preference — the school confirms what's available: [MANUAL_OR_AUTOMATIC].",
    },
    {
      q: "Where are you located?",
      a: "58 Ogudu Road, God's Grace Plaza, Kosofe, Ojota/Ogudu, Lagos. Tap 'Get directions' in the contact section for the map.",
    },
    {
      q: "Are you a recognised driving school?",
      a: "Fullkit Driving School is listed in the FRSC directory and rated 5.0 by Google reviewers.",
    },
    {
      q: "How do I start?",
      a: "Tap any WhatsApp button on this page, send us a message, and we'll walk you through courses, fees and the next available start date.",
    },
  ],

  // ── Final CTA ──
  finalCta: {
    title: "Ready to become a confident driver?",
    body: "Send us one message — we'll answer your questions on courses, fees and schedule. No pressure, no obligation.",
  },

  // ── Commercial tokens (PITCH KIT ONLY — not shown on the site) ──
  buildPrice: "[BUILD_PRICE]", // ⚠️ CONTENT
  monthlyPrice: "[MONTHLY_PRICE]", // ⚠️ CONTENT
} as const;

export type Business = typeof business;
