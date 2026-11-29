/* Everything the drawing set says, in one place. Edit copy here. */

export const links = {
  resume: "/resume.pdf",
  github: "https://github.com/dridleys",
  linkedin: "https://linkedin.com/in/DorianRidley-Smith",
};

export const sheets = [
  { id: "g-001", no: "G-001", nav: "Cover" },
  { id: "e-101", no: "E-101", nav: "Experience" },
  { id: "a-201", no: "A-201", nav: "Client work" },
  { id: "m-301", no: "M-301", nav: "Sighthounds" },
  { id: "s-401", no: "S-401", nav: "Schedules" },
  { id: "q-501", no: "Q-501", nav: "Contact" },
] as const;

export const generalNotes = [
  "Everything on these sheets was built, not rendered. Links go to the live thing.",
  "Seven years in the field first: control panels, winery chillers, solar and battery storage.",
  "Software since 2025. Six client sites in production and a multiplayer game in beta.",
  "Drawings are as-built. Red is my own markup. Yellow means checked.",
];

export const revisions = [
  {
    rev: "A",
    date: "2018",
    note: "Issued for field. Electrical and controls technician.",
  },
  {
    rev: "B",
    date: "2022",
    note: "Promoted to foreman. Solar, HVAC, battery storage.",
  },
  {
    rev: "C",
    date: "2025",
    note: "Reissued as software. Freelance full-stack.",
  },
  {
    rev: "D",
    date: "2026",
    note: "Sighthounds enters beta. Agent harness in daily use.",
  },
];

/* ---------- E-101 ---------- */

export type Rung = {
  no: string;
  contacts: { label: string; ref?: string }[];
  coil: { label: string; ref: string };
  role: string;
  where: string;
  when: string;
  points: string[];
};

export const rungs: Rung[] = [
  {
    no: "100",
    contacts: [
      { label: "Panel build" },
      { label: "Fault-find" },
      { label: "Ladder dwgs" },
    ],
    coil: { label: "Tech", ref: "101" },
    role: "Electrical & controls technician",
    where:
      "Refrigeration Technology Inc. · IDD Process & Packaging · A Compressor · Duncan Electric · CPR",
    when: "2018 to 2022",
    points: [
      "Built, diagnosed and repaired control panels and electrical systems on winery chillers, HEBS brewhouses, hydraulic and pneumatic equipment and custom homes.",
      "Read and drafted line (ladder) diagrams with engineers, on the manufacturing floor and in the field. This sheet is drawn the same way.",
      "Consumer electronics repair on the side.",
    ],
  },
  {
    no: "101",
    contacts: [
      { label: "Tech", ref: "100" },
      { label: "Powerwall 3 cert" },
      { label: "8-person crew" },
    ],
    coil: { label: "Foreman", ref: "102" },
    role: "Foreman: electrical, HVAC, solar & battery storage",
    where: "Harmony Air Inc. · Kelseyville, CA",
    when: "Jan 2022 to Oct 2025",
    points: [
      "Ran 8-person crews across 500+ projects worth an estimated $40M+ in total contract value, on schedule.",
      "Primary point of contact for Tesla contractors. Powerwall 3 certified and accountable for compliant installs.",
      "Coordinated clients, permits and engineers, and trained 12 apprentices into certified installers.",
    ],
  },
  {
    no: "102",
    contacts: [
      { label: "Foreman", ref: "101" },
      { label: "TypeScript" },
      { label: "6 clients" },
    ],
    coil: { label: "Dev", ref: "103" },
    role: "Freelance full-stack developer",
    where: "DOGG · own web studio · Northern California",
    when: "Nov 2025 to present",
    points: [
      "Six sites designed, built and kept running for real businesses: a tattoo studio, a law firm, a contractor, an acupuncturist, a 3D-capture photographer and the studio itself.",
      "Same job as running a crew: find out what the client actually needs, scope it, build it, be the one who answers the phone afterwards.",
      "Details on sheet A-201.",
    ],
  },
  {
    no: "103",
    contacts: [
      { label: "Dev", ref: "102" },
      { label: "UE5 C++" },
      { label: "Agent harness" },
    ],
    coil: { label: "Beta", ref: "M-301" },
    role: "Solo developer, Sighthounds",
    where: "Unreal Engine 5 multiplayer mech shooter",
    when: "Jul 2026 to present",
    points: [
      "A 12-player flying-mech combat game in C++, with dedicated servers and Epic Online Services matchmaking.",
      "Built alongside the Claude Code phase-loop harness that keeps long agent sessions honest. 2,200+ commits in five months.",
      "Details on sheet M-301.",
    ],
  },
];

/* ---------- A-201 ---------- */

export type Detail = {
  n: string;
  sheet: string;
  title: string;
  kind: string;
  what: string;
  notes: string[];
  stack: string;
  url?: string;
  urlLabel?: string;
  img?: { src: string; alt: string; w: number; h: number };
  redline?: string;
};

export const clientWork: Detail[] = [
  {
    n: "1",
    sheet: "A-201",
    title: "Starlet Tattoos",
    kind: "Booking funnel and private admin portal",
    what: "A tattoo studio's whole front desk: gallery, a multi-step booking intake with photo ID upload and e-signature, and an admin portal the owner runs herself.",
    notes: [
      "Consent form generated server-side as a PDF with the client's captured signature and initials, then emailed to the studio.",
      "Intake is rate-limited per IP before the body is parsed. Every upload is re-encoded with sharp and stored in a private bucket behind one-hour signed URLs.",
      "iPhone .mov clips rendered black in Chrome, so uploads are remuxed to MP4 by rewriting the ftyp box in place at the same byte length. No re-encode.",
      "Marking a booking complete schedules a healing check-in email 14 days out, with no cron job. It cancels itself if the status changes.",
    ],
    stack: "Next.js 16 · Supabase · next-auth · Resend · pdf-lib · sharp",
    url: "https://starlettattoos.ink",
    urlLabel: "starlettattoos.ink",
    img: {
      src: "/work/starlet.webp",
      alt: "Starlet Tattoos honeycomb gallery of finished work",
      w: 1600,
      h: 1000,
    },
  },
  {
    n: "2",
    sheet: "A-201",
    title: "eCapture Studios",
    kind: "Walkable 3D hub for Matterport tours",
    what: "A first-person space station in the browser. Walk the rotunda, pick one of five doors, and it opens into a real Matterport tour the client shot.",
    notes: [
      "Hand-rolled collision. Ground, spiral ramp and balcony are analytic functions of polar angle, not a physics engine.",
      "The nebula sky, debris field and station hum are all procedural. No skybox files, no audio files.",
      "Selective HDR bloom so only emissive door strips glow. The frame loop allocates nothing.",
      "Dual virtual joysticks on phones, and a booking funnel that hands off to Cal.com.",
    ],
    stack: "Vite · React Three Fiber · three.js · zustand · Cal.com",
    url: "https://ecapture.online",
    urlLabel: "ecapture.online",
    img: {
      src: "/work/ecapture.webp",
      alt: "eCapture 3D space-station rotunda with glowing doors and a planet beyond the balcony",
      w: 1600,
      h: 1000,
    },
  },
  {
    n: "3",
    sheet: "A-201",
    title: "Carter Law",
    kind: "Criminal-defense firm site",
    what: "A mother-and-daughter defense firm in Lakeport, designed as a court file: caption headings, docket stamps, and a redaction bar that wipes away to reveal the word expunged.",
    notes: [
      "Switches to a dark night docket from 7pm to 7am by the visitor's clock, with no flash on load. A manual choice always wins.",
      "Wrote a chroma-key script to cut the attorneys out of a green-screen shoot: brightness-independent matte, spill suppression, feathered edge.",
      "Google reviews pulled live and revalidated daily, with a fallback so a dead API never breaks the build.",
      "Callback intake with a honeypot field that tells bots they succeeded.",
    ],
    stack: "Next.js 16 · hand-written CSS · EmailJS · sharp",
    url: "https://carterattorneys.com",
    urlLabel: "carterattorneys.com",
    img: {
      src: "/work/carter.webp",
      alt: "Carter Law home page in its night docket theme",
      w: 1600,
      h: 1000,
    },
  },
  {
    n: "4",
    sheet: "A-201",
    title: "Check Me Out Construction",
    kind: "Contractor site with owner-run gallery",
    what: "A family general contractor in Santa Clarita. The owner signs in and manages his own project photos, before-and-afters and social links without calling me.",
    notes: [
      "Hero is a 64-frame sequence scrubbed on a canvas by scroll. Frames load through a small pool so a phone never opens 64 connections at once.",
      "Admin is gated twice: a Clerk sign-in and an email allowlist. Auth only runs on admin routes, so the public site pays nothing for it.",
      "Supabase row-level security is public-read only. Every write goes through a server action.",
    ],
    stack: "Next.js 16 · Supabase · Clerk · Tailwind",
    url: "https://checkmeoutconstruction.com",
    urlLabel: "checkmeoutconstruction.com",
    img: {
      src: "/work/cmoc.webp",
      alt: "Check Me Out Construction home page with the scroll-driven walking hero",
      w: 1600,
      h: 1000,
    },
  },
  {
    n: "5",
    sheet: "A-201",
    title: "Ruth Richards, L.Ac.",
    kind: "One-page practice site",
    what: "A Chinese-medicine practitioner in Lower Lake. One calm page, three dependencies, and an ink-brush ensō that draws itself in.",
    notes: [
      "Phone and email sit behind a small human check, which keeps scrapers and casual bots off a solo practitioner's line.",
      "The ensō is an SVG mask animated with SMIL, chosen over CSS so first paint behaves the same in every browser.",
    ],
    stack: "Next.js 16 · Tailwind",
    url: "https://ruthrichards-acupuncture.com",
    urlLabel: "ruthrichards-acupuncture.com",
    img: {
      src: "/work/ruth.webp",
      alt: "Ruth Richards practice site with ink-brush ensō",
      w: 1600,
      h: 1000,
    },
  },
  {
    n: "6",
    sheet: "A-201",
    title: "DOGG",
    kind: "My own web studio",
    what: "Dedicated Operations Governance Group. Flat monthly site plans for small businesses in Northern California, with a free audit booked through Cal.com.",
    notes: [
      "Three published tiers, $99 to $799 a month. No quotes, no hourly surprises.",
      "Pointer-lit grid hero done with two CSS variables and a mask, so the lighting runs on the GPU.",
    ],
    stack: "Next.js 16 · Motion · Cal.com",
    url: "https://doggmgmt.com",
    urlLabel: "doggmgmt.com",
  },
];

/* ---------- M-301 ---------- */

export const sighthounds = {
  what: "A 12-player flying-mech combat game, built solo in Unreal Engine 5 and C++. Full 3D flight over a city, pilots who can eject, and objectives down at street level.",
  readout: [
    { v: "12", l: "players per match" },
    { v: "22", l: "playtests run" },
    { v: "2,200+", l: "commits in five months" },
  ],
  notes: [
    "Flight is a custom, network-predicted movement component, so a mech at boost speed feels the same on a client as it does on the server.",
    "Dedicated headless servers with Epic Online Services matchmaking, validated across 22 playtests with real players.",
    "CI/CD pipeline with feature flags, so unfinished systems ship dark and playtest builds stay stable.",
    "Renamed from its working title when the name turned out to be taken on Steam. The codebase still answers to the old one.",
  ],
  stack:
    "Unreal Engine 5 · C++ · Gameplay Ability System · Epic Online Services",
};

export const harness = {
  what: "Long agent sessions forget things and declare victory early. This is the rig I built so they can't: a phase board the agent has to keep true, and project memory that survives context compaction.",
  notes: [
    "One state file holds the phase board. A stop hook parses it, so a session can't end with a phase half-claimed.",
    "Compaction is gated. It doesn't proceed until the preservation notes contain what the next context needs.",
    "Every gate was tested in the failing direction first. A check that has never failed hasn't been checked.",
    "Build and lint run through wrappers that print one unambiguous RESULT line. The same harness runs on the client sites.",
  ],
  stack: "Claude Code · hooks · PowerShell · multi-agent audits",
};

export const dorianDesigns = {
  what: "Twelve-plus years of 3D modeling, FDM printing and electronics prototyping, from custom gaming hardware to radio devices and functional car parts. Recent designs go on sale in December 2026, with CAD offered as a service.",
  stack: "Autodesk Fusion · SolidWorks · FreeCAD · FDM",
  url: "https://doriandesigns.shop",
  urlLabel: "doriandesigns.shop",
};

/* ---------- S-401 ---------- */

export const equipment: {
  group: string;
  rows: { tag: string; item: string; spec: string }[];
}[] = [
  {
    group: "Software",
    rows: [
      {
        tag: "SW-01",
        item: "TypeScript / JavaScript",
        spec: "React, Next.js, Node.js, Tailwind",
      },
      {
        tag: "SW-02",
        item: "C++",
        spec: "Unreal Engine 5, replication, Epic Online Services",
      },
      {
        tag: "SW-03",
        item: "Python",
        spec: "Flask, scripting, editor automation",
      },
      {
        tag: "SW-04",
        item: "SQL",
        spec: "Supabase (PostgreSQL), Firebase, REST APIs",
      },
      {
        tag: "SW-05",
        item: "Motion and 3D",
        spec: "Three.js, GSAP, Framer Motion",
      },
    ],
  },
  {
    group: "CAD and hardware",
    rows: [
      {
        tag: "MD-01",
        item: "Autodesk Fusion",
        spec: "Parametric modeling for print and machining",
      },
      {
        tag: "MD-02",
        item: "SolidWorks / FreeCAD",
        spec: "Part and assembly design",
      },
      {
        tag: "MD-03",
        item: "FDM 3D printing",
        spec: "Design for print, functional parts",
      },
      {
        tag: "MD-04",
        item: "Electronics",
        spec: "Prototyping, control panels, repair",
      },
    ],
  },
  {
    group: "Tooling",
    rows: [
      {
        tag: "TL-01",
        item: "Git / GitHub, CI/CD",
        spec: "Feature flags, Docker, Vercel, Netlify",
      },
      { tag: "TL-02", item: "Testing", spec: "Jest, Postman" },
      {
        tag: "TL-03",
        item: "Claude Code",
        spec: "Custom agent harnesses, multi-agent code audits",
      },
    ],
  },
  {
    group: "Site leadership",
    rows: [
      {
        tag: "LD-01",
        item: "Crew leadership",
        spec: "8-person crews, 12 apprentices trained",
      },
      {
        tag: "LD-02",
        item: "Coordination",
        spec: "Clients, permits, engineers, Tesla contractors",
      },
      {
        tag: "LD-03",
        item: "Documentation",
        spec: "Ladder diagrams, as-builts, technical writing",
      },
    ],
  },
];

export const approvals = [
  { by: "Tesla", what: "Powerwall 3 installer certification" },
  {
    by: "EFI University",
    what: "Certified electronic fuel injection engine tuner",
  },
  {
    by: "Frontend Simplified",
    what: "Frontend development: JavaScript, TypeScript, Next.js",
  },
  { by: "Zero to Mastery", what: "Complete Python Developer" },
  {
    by: "System X",
    what: "Certified ceramic installation professional, authorized distributor",
  },
  {
    by: "State of California",
    what: "High School Equivalency Certificate (HiSET)",
  },
];
