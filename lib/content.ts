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
  { id: "m-301", no: "M-301", nav: "Personal" },
  { id: "s-401", no: "S-401", nav: "Skills" },
  { id: "q-501", no: "Q-501", nav: "Contact" },
] as const;

export const greeting =
  "Hey there boss, here's that as-built you asked for. I have plenty of copies of it, so feel free to draw all over it if there's anything you want to make note of on there.";

export const generalNotes = [
  "My dad started me on electronics and engineering concepts early.",
  "Seven years in the field first: control panels, winery chillers, custom homes, solar and battery storage.",
  "Software professionally since 2025. Five client sites in production and a multiplayer game in alpha.",
  "Drawings are as-built.",
];

export const revisions = [
  {
    rev: "A",
    date: "2018",
    note: "Electrical, electronics, and controls technician.",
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
    note: "Sighthounds enters alpha. Custom agent harness in daily use.",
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
    contacts: [{ label: "Trenching" }, { label: "Underground utilities" }],
    coil: { label: "Site", ref: "101" },
    role: "Laborer",
    where: "Chernoh Excavating · Lower Lake, CA",
    when: "2016 to 2019",
    points: [
      "Underground utility work on commercial and municipal job sites.",
      "Ran a Ditch Witch to trench and expose utility lines, and helped replace pipe beneath large intersections.",
    ],
  },
  {
    no: "101",
    contacts: [
      { label: "Site", ref: "100" },
      { label: "SMD rework" },
      { label: "Data recovery" },
    ],
    coil: { label: "Bench", ref: "102" },
    role: "Consumer electronics technician",
    where: "CPR Cell Phone Repair · Simi Valley, CA",
    when: "2020",
    points: [
      "Phone, tablet and computer repair, down to surface-mount component replacement.",
      "Front counter as well as bench: diagnosis, repair options and data recovery.",
    ],
  },
  {
    no: "102",
    contacts: [
      { label: "Bench", ref: "101" },
      { label: "Pneumatics" },
      { label: "Hydraulics" },
    ],
    coil: { label: "Service", ref: "103" },
    role: "Field service technician & sales rep",
    where: "A Compressor · Simi Valley, CA",
    when: "2020 to 2021",
    points: [
      "Ran service calls alone as a full technician at 17, and trained the new techs.",
      "Industrial pneumatics and hydraulics for airports, hospitals, dental and plastic surgery offices, body shops, Porsche, Mercedes and BMW restoration shops, California Acetylene, Culligan Water, and Richard Carpenter's car collection.",
      "Commission sales on top of service. Outsold every rep the company had had.",
    ],
  },
  {
    no: "103",
    contacts: [
      { label: "Service", ref: "102" },
      { label: "PLC panels" },
      { label: "Ladder dwgs" },
    ],
    coil: { label: "Panels", ref: "104" },
    role: "Manufacturing electrician",
    where: "IDD Process & Packaging · Moorpark, CA",
    when: "2021 to 2022",
    points: [
      "Built HEBS brewhouses and other brewing equipment.",
      "Built the control panels and wired the pumps, sensors and systems they run, on PLC and contactor control.",
      "Read and drafted line (ladder) diagrams with engineers on the manufacturing floor.",
    ],
  },
  {
    no: "104",
    contacts: [
      { label: "Panels", ref: "103" },
      { label: "Relay logic" },
      { label: "3-phase" },
    ],
    coil: { label: "Field", ref: "105" },
    role: "Manufacturing electrician & HVACR service technician",
    where: "Refrigeration Technology Inc. · Middletown, CA",
    when: "2022",
    points: [
      "Built and wired three-phase refrigeration equipment and controls for wineries. Mostly relay logic, where A Compressor and IDD had been contactor circuits and PLCs.",
      "Service contracts and emergency calls for wineries across Northern California and up into Oregon, at times with tens of millions of dollars of wine in the tanks.",
    ],
  },
  {
    no: "105",
    contacts: [
      { label: "Field", ref: "104" },
      { label: "Rough-in" },
      { label: "Trim-out" },
    ],
    coil: { label: "Wiring", ref: "106" },
    role: "Electrician, custom homes",
    where: "Duncan Electric · Lakeport, CA",
    when: "",
    points: [
      "All of the electrical, from bare studs to trim-out, on custom homes in Sea Ranch and Healdsburg.",
      "These were some of the most expensive custom builds in Northern California.",
    ],
  },
  {
    no: "106",
    contacts: [
      { label: "Wiring", ref: "105" },
      { label: "Powerwall 3 cert" },
      { label: "8-person crew" },
    ],
    coil: { label: "Foreman", ref: "107" },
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
    no: "107",
    contacts: [
      { label: "Foreman", ref: "106" },
      { label: "TypeScript" },
      { label: "5 clients" },
    ],
    coil: { label: "Dev", ref: "108" },
    role: "Freelance full-stack developer",
    where: "DOGG · own web studio · Northern California",
    when: "Nov 2025 to present",
    points: [
      "Five client sites designed, built and kept running: a tattoo studio, a law firm, a contractor, an acupuncturist, and a 3D-capture photographer.",
      "Scoping, design, build, hosting and support.",
      "Details on sheet A-201.",
    ],
  },
  {
    no: "108",
    contacts: [
      { label: "Dev", ref: "107" },
      { label: "UE5 C++" },
      { label: "Agent harness" },
    ],
    coil: { label: "Alpha", ref: "M-301" },
    role: "Solo developer, Sighthounds",
    where: "Unreal Engine 5 multiplayer mech shooter",
    when: "Jul 2026 to present",
    points: [
      "A 12-player flying-mech combat game in C++, with dedicated servers and Epic Online Services matchmaking.",
      "Built a custom agent phase-loop harness that keeps long autonomous sessions from a slow descent into madness. 2,200+ commits in five months.",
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
    what: "Gallery, a multi-step booking intake with photo ID upload and e-signature, and an admin portal the owner runs herself.",
    notes: [
      "Consent form generated server-side as a PDF with the client's captured signature and initials, then emailed to the studio.",
      "Intake is rate-limited per IP before the body is parsed. Every upload is re-encoded with sharp and stored in a private bucket behind one-hour signed URLs.",
      "iPhone .mov clips rendered black in Chrome, so uploads are remuxed to MP4 without re-encoding, by rewriting the ftyp box in place.",
      "Marking a booking complete schedules a healing check-in email 14 days out, with no cron job, and cancels it if the status changes.",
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
    what: "A first-person space station in the browser. Walk the rotunda, pick one of five doors, and it opens a Matterport tour the client shot.",
    notes: [
      "Hand-rolled collision: ground, spiral ramp and balcony are analytic functions of polar angle, with no physics engine.",
      "Nebula sky, debris field and station hum are generated procedurally, with no skybox or audio files.",
      "Selective HDR bloom so only the emissive door strips glow, and a render loop with no per-frame allocation.",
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
      "Switches to a dark night docket from 7pm to 7am by the visitor's clock, with no flash on load.",
      "Wrote a chroma-key script to cut the attorneys out of a green-screen shoot: brightness-independent matte, spill suppression, feathered edge.",
      "Google reviews pulled live and revalidated daily, with a fallback if the API is down.",
      "Callback intake form with a honeypot field for bots.",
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
    what: "A family general contractor in Santa Clarita. The owner signs in and manages his own project photos, before-and-afters and social links.",
    notes: [
      "Hero is a 64-frame sequence scrubbed on a canvas by scroll. Frames load through a small pool, so a phone doesn't open 64 connections at once.",
      "Admin is gated twice: a Clerk sign-in and an email allowlist. Auth only runs on admin routes, so public pages skip it.",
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
    what: "A one-page site for a Chinese-medicine practitioner in Lower Lake, with an ink-brush ensō that draws in on load.",
    notes: [
      "Phone and email sit behind a small human check, to keep scrapers off them.",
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
];

/* ---------- M-301 ---------- */

export const ownSites: Detail[] = [
  {
    n: "3",
    sheet: "M-301",
    title: "DOGG",
    kind: "My own web studio",
    what: "Dedicated Operations Governance Group. Flat monthly site plans for small businesses in Northern California, with a free audit booked through Cal.com.",
    notes: [
      "Three published tiers, $99 to $799 a month.",
      "Pointer-lit grid hero done with two CSS variables and a mask, so the lighting runs on the GPU.",
    ],
    stack: "Next.js 16 · Motion · Cal.com",
    url: "https://doggmgmt.com",
    urlLabel: "doggmgmt.com",
    img: {
      src: "/work/dogg.webp",
      alt: "DOGG studio home page",
      w: 1600,
      h: 1000,
    },
  },
  {
    n: "4",
    sheet: "M-301",
    title: "DS Auto Care",
    kind: "My auto styling business · retired",
    what: "The site for the detailing and auto care business I used to run. Customers built their own quote, and I worked the jobs from an admin inbox.",
    notes: [
      "Quote builder: pick a vehicle type and services, get a total, submit the job.",
      "Admin inbox to accept, complete and clear submissions, with email notification on each new one.",
      "Customer testimonials submitted through the site and published to a reviews page.",
    ],
    stack: "Python · Flask · SQLite · Flask-Mail",
    url: "https://github.com/DRidleyS/portfo",
    urlLabel: "Source on GitHub",
    img: {
      src: "/work/dsautocare.webp",
      alt: "DS Auto Care quote builder",
      w: 1600,
      h: 975,
    },
  },
];

export const sighthounds = {
  what: "A 12-player flying-mech combat game, built solo in Unreal Engine 5 and C++. Full 3D flight over a city, pilots who can eject, and objectives down at street level.",
  readout: [
    { v: "12", l: "players per match" },
    { v: "22", l: "playtests run" },
    { v: "2,200+", l: "commits in five months" },
  ],
  notes: [
    "Flight is a custom, network-predicted movement component, so high-speed flight stays smooth under latency.",
    "Dedicated headless servers with Epic Online Services matchmaking, validated across 22 playtests.",
    "CI/CD pipeline with feature flags, so unfinished systems stay switched off in playtest builds.",
  ],
  stack:
    "Unreal Engine 5 · C++ · Gameplay Ability System · Epic Online Services",
};

export const harness = {
  what: "A phase board and gated project memory for long autonomous Claude Code sessions. Work survives context compaction, and a phase can't be marked done early.",
  notes: [
    "One state file holds the phase board. A stop hook parses it, so a session can't end with a phase half-claimed.",
    "Compaction is gated. It doesn't proceed until the preservation notes contain what the next context needs.",
    "Every gate was deployed, tested, and iterated on. A feature that has never failed hasn't been checked.",
    "Build and lint run through wrappers that print one unambiguous RESULT line. The same harness has been repurposed for many projects.",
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
    group: "Electrical and controls",
    rows: [
      {
        tag: "EL-01",
        item: "Three-phase electrical",
        spec: "Chillers, compressors, brewhouse equipment",
      },
      {
        tag: "EL-02",
        item: "Relay, contactor and PLC control",
        spec: "Panel building, ladder diagrams, fault-finding",
      },
      {
        tag: "EL-03",
        item: "HVACR",
        spec: "Winery glycol chillers, residential HVAC",
      },
      {
        tag: "EL-04",
        item: "Pneumatics and hydraulics",
        spec: "Industrial compressors and air systems",
      },
      {
        tag: "EL-05",
        item: "Solar and battery storage",
        spec: "Tesla Powerwall 3, residential installs",
      },
      {
        tag: "EL-06",
        item: "SMD rework",
        spec: "Component-level electronics repair",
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
        item: "Electronics prototyping",
        spec: "Custom gaming hardware, radio devices",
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
