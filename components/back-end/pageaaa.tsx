
"use client";

import { useState } from "react";
import type { ReactNode } from "react";

/* COLORS */
const ACCENT = "#84cc16";
const SOFT = "#86efac";

const anton = "font-['Anton']";
const mono = "font-['JetBrains_Mono']";

/* ICONS */
const ICONS: Record<string, ReactNode> = {
  dashboard: <>
    <rect x="3" y="3" width="7" height="9" rx="1" />
    <rect x="14" y="3" width="7" height="5" rx="1" />
    <rect x="14" y="12" width="7" height="9" rx="1" />
    <rect x="3" y="16" width="7" height="5" rx="1" />
  </>,
  theme: <path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11Z" />,
  navbar: <path d="M4 6h16M4 12h16M4 18h16" />,
  home: <>
    <path d="m3 11 9-8 9 8" />
    <path d="M5 10v10h14V10" />
  </>,
  user: <>
    <circle cx="12" cy="8" r="4" />
    <path d="M4 21c0-4 4-7 8-7s8 3 8 7" />
  </>,
  bolt: <path d="M13 2 4 14h7l-1 8 9-12h-7l1-8Z" />,
  folder: <path d="M3 6a2 2 0 0 1 2-2h4l2 3h8a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6Z" />,
  wrench: <path d="M14.7 6.3a4 4 0 0 0-5.4 5.1L3 17.7V21h3.3l6.3-6.3a4 4 0 0 0 5.1-5.4l-2.5 2.5-2.4-.6-.6-2.4 2.5-2.5Z" />,
  mail: <>
    <rect x="3" y="5" width="18" height="14" rx="2" />
    <path d="m3 7 9 6 9-6" />
  </>,
  footer: <>
    <rect x="3" y="3" width="18" height="18" rx="2" />
    <path d="M3 15h18" />
  </>,
  link: <path d="M10 13a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-1 1M14 11a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l1-1" />,
  save: <>
    <path d="M5 3h11l3 3v15H5V3Z" />
    <path d="M8 3v6h8V3M8 21v-7h8v7" />
  </>,
  external: <path d="M14 4h6v6M20 4 10 14M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5" />,
  plus: <path d="M12 5v14M5 12h14" />,
  up: <path d="m6 15 6-6 6 6" />,
  down: <path d="m6 9 6 6 6-6" />,
  close: <path d="M6 6l12 12M18 6 6 18" />,
  download: <path d="M12 3v12m0 0-4-4m4 4 4-4M5 21h14" />,
  upload: <path d="M12 15V3m0 0L8 7m4-4 4 4M5 21h14" />,
  reset: <>
    <path d="M3 12a9 9 0 1 0 3-6.7L3 8" />
    <path d="M3 3v5h5" />
  </>,
  arrow: <path d="M5 12h14m0 0-6-6m6 6-6 6" />,
  image: <>
    <rect x="3" y="3" width="18" height="18" rx="2" />
    <circle cx="9" cy="9" r="2" />
    <path d="m21 15-5-5L5 21" />
  </>,
};

function Icon({ name, size = 20 }: { name: string; size?: number }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {ICONS[name]}
    </svg>
  );
}

/* LOGO */
function Logo() {
  const [failed, setFailed] = useState(false);

  return failed ? (
    <span className={`${anton} flex h-12 w-12 items-center justify-center rounded-full border-2 border-[var(--accent)] bg-[var(--accent)]/10 text-xl text-[var(--accent)]`}>
      JT
    </span>
  ) : (
    <img
      src="/logo.png"
      alt="Logo"
      onError={() => setFailed(true)}
      className="h-12 w-12 rounded-full border-2 border-[var(--accent)] object-cover"
    />
  );
}

/* DATA TYPES */
type Kind = "text" | "long" | "color" | "image" | "select";

type Field = {
  label: string;
  value: string;
  kind?: Kind;
};

type Item = {
  title: string;
  fields: Field[];
};

type Block = {
  fields?: Field[];
  list?: {
    name: string;
    items: Item[];
  };
};

/* DATA HELPERS */
const f = (label: string, value: string, kind: Kind = "text"): Field => ({
  label,
  value,
  kind,
});

const item = (title: string, fields: Field[]): Item => ({
  title,
  fields,
});

const OPTIONS: Record<string, string[]> = {
  Status: ["Completed", "In progress"],
  Icon: [
    "code", "window", "monitor", "cart", "wrench",
    "database", "wordpress", "github", "whatsapp",
    "linkedin", "facebook", "instagram", "threads",
    "mail", "phone", "pin", "link",
  ],
};

/* TABS */
const TABS = [
  { key: "overview", label: "Overview", icon: "dashboard" },
  { key: "theme", label: "Theme colors", icon: "theme" },
  { key: "navbar", label: "Header / Navbar", icon: "navbar" },
  { key: "hero", label: "Hero", icon: "home" },
  { key: "about", label: "About", icon: "user" },
  { key: "skills", label: "Skills", icon: "bolt" },
  { key: "projects", label: "Projects", icon: "folder" },
  { key: "services", label: "Services", icon: "wrench" },
  { key: "contact", label: "Contact", icon: "mail" },
  { key: "footer", label: "Footer", icon: "footer" },
  { key: "socials", label: "Social links", icon: "link" },
];

/* NAV LINKS */
const navLinks: Item[] = [
  ["Home", "/"],
  ["About", "/#about"],
  ["Skills", "/#skills"],
  ["Projects", "/#projects"],
  ["Services", "/#services"],
  ["Contact", "/#contact"],
].map(([label, href]) =>
  item(label, [f("Label", label), f("Href", href)])
);

/* SKILLS */
const skillItems: Item[] = [
  "CSS3", "HTML5", "JAVASCRIPT", "TYPESCRIPT", "REACT",
  "NEXT", "TAILWINDCSS", "NODE.JS", "SUPABASE", "GIT",
].map((skill) => item(skill, [f("Skill", skill)]));

/* PROJECTS */
const projectItems: Item[] = [
  ["E-commerce Website", "A modern online store for browsing products, managing the cart and placing orders.", "In progress", "Next.js, TypeScript, Tailwind"],
  ["Organisation Website", "A clean, professional website presenting an organisation, its team, services and contact details.", "Completed", "React, TypeScript, Tailwind"],
  ["Service Website", "A responsive website for showcasing services, pricing and getting new customer enquiries.", "Completed", "React, Tailwind, WordPress"],
  ["Doctor Appointment", "An appointment booking interface where patients can find a doctor and choose a time slot.", "In progress", "Next.js, TypeScript, Supabase"],
  ["Portfolio Website", "A personal developer portfolio showcasing skills, projects and contact information.", "In progress", "Next.js, TypeScript, Tailwind"],
].map(([title, desc, status, tags]) =>
  item(title, [
    f("Title", title),
    f("Desc", desc, "long"),
    f("Status", status, "select"),
    f("Tags", tags),
    f("Demo", ""),
    f("Github", "#"),
    f("Image", "", "image"),
  ])
);

/* SERVICES */
const serviceItems: Item[] = [
  ["code", "#84cc16", "Website development", "Modern, responsive websites for businesses, individuals and personal brands."],
  ["window", "#34d399", "Web application", "Interactive, scalable web apps designed to solve real-world problems."],
  ["monitor", "#2dd4bf", "Landing page development", "Clean, focused pages that present your product or service clearly."],
  ["cart", "#4ade80", "E-commerce development", "Online stores with product management and smooth shopping experiences."],
  ["wrench", "#bef264", "Website maintenance", "Keeping existing websites updated, secure and running smoothly."],
  ["database", "#6ee7b7", "API and backend development", "Backend systems and APIs that connect your app to reliable data."],
].map(([icon, color, title, desc]) =>
  item(title, [
    f("Icon", icon, "select"),
    f("Color", color, "color"),
    f("Title", title),
    f("Desc", desc, "long"),
    f("Points", "Responsive design, Modern UI, Performance focused"),
  ])
);

/* CONTACT */
const contactItems: Item[] = [
  ["github", "GITHUB", "github.com/your-username"],
  ["mail", "EMAIL", "your-email@example.com"],
  ["linkedin", "LINKEDIN", "linkedin.com/in/your-username"],
  ["whatsapp", "WHATSAPP & CALL", "+880 1XXX XXXXXX"],
  ["pin", "LOCATION", "Dhaka, Bangladesh"],
].map(([icon, label, value]) =>
  item(label, [
    f("Icon", icon, "select"),
    f("Label", label),
    f("Value", value),
    f("Link", "#"),
  ])
);

/* SOCIAL LINKS */
const socialItems: Item[] = [
  "github", "linkedin", "whatsapp", "facebook", "instagram", "threads",
].map((icon) => item(icon, [
  f("Icon", icon, "select"),
  f("Link", "#"),
]));

/* EDITOR DATA */
const EDITORS: Record<string, Block[]> = {
  theme: [
    { fields: [f("Accent", ACCENT, "color"), f("Soft", SOFT, "color")] },
  ],

  navbar: [
    {
      fields: [
        f("Logo", "JT"),
        f("Name", "Junayed Talha"),
        f("Button text", "Hire me"),
        f("Button link", "/#contact"),
      ],
    },
    { list: { name: "Links", items: navLinks } },
  ],

  hero: [
    {
      fields: [
        f("Top role", "FULL-STACK WEB DEVELOPER"),
        f("Availability", "AVAILABLE FOR FREELANCE & CONTRACTS"),
        f("Watermark", "PORTFOLIO"),
        f("Greeting", "Hello, I'm"),
        f("First name", "JUNAYED"),
        f("Last name", "TALHA"),
        f("Role", "FULL-STACK WEB DEVELOPER"),
        f("Location", "DHAKA, BANGLADESH"),
        f("Bio", "Hi, I'm Junayed Talha. Building fast, responsive and production-ready web apps with React, TypeScript and Tailwind CSS.", "long"),
        f("Statement", "Turning complex business requirements into powerful, high-converting digital applications.", "long"),
        f("Image", "/profile-1.jpg", "image"),
      ],
    },
    {
      list: {
        name: "Stats",
        items: [
          item("PROJECTS", [f("Value", "5"), f("Label", "PROJECTS"), f("Sub", "")]),
          item("SERVICES", [f("Value", "6"), f("Label", "SERVICES"), f("Sub", "")]),
        ],
      },
    },
  ],

  about: [
    {
      fields: [
        f("Label", "Developer Biography"),
        f("Title", "About Junayed Talha"),
        f("Location", "Dhaka, Bangladesh"),
        f("Heading", "Building Digital Experiences"),
        f("Quote", "Good software is built with clean code, thoughtful design and real care for the people who use it.", "long"),
        f("Image", "/profile-1.jpg", "image"),
      ],
    },
    {
      list: {
        name: "Cards",
        items: [
          item("FRONTEND DEVELOPMENT", [
            f("Icon", "code", "select"),
            f("Title", "FRONTEND DEVELOPMENT"),
            f("Text", "HTML, CSS, JavaScript, TypeScript, React, Next.js and Tailwind CSS.", "long"),
          ]),
          item("BACKEND & DATABASE", [
            f("Icon", "database", "select"),
            f("Title", "BACKEND & DATABASE"),
            f("Text", "Next.js Route Handlers, Supabase, API integration and Cloudinary.", "long"),
          ]),
          item("WORDPRESS DEVELOPMENT", [
            f("Icon", "wordpress", "select"),
            f("Title", "WORDPRESS DEVELOPMENT"),
            f("Text", "Functional and visually engaging WordPress websites.", "long"),
          ]),
        ],
      },
    },
  ],

  skills: [
    { fields: [f("Label", "Tech Stack"), f("Title", "Skills & Tools")] },
    { list: { name: "Items", items: skillItems } },
  ],

  projects: [
    {
      fields: [
        f("Label", "Projects"),
        f("Title", "Things I've built"),
        f("Subtitle", "A selection of my recent work."),
      ],
    },
    { list: { name: "Items", items: projectItems } },
  ],

  services: [
    {
      fields: [
        f("Label", "Services"),
        f("Title", "How I can help"),
        f("Subtitle", "Solutions shaped around your goals."),
      ],
    },
    { list: { name: "Items", items: serviceItems } },
  ],

  contact: [
    {
      fields: [
        f("Label", "Start a project"),
        f("Title top", "Let's work"),
        f("Title accent", "Together"),
        f("Button text", "Send message"),
        f("Text", "Have a modern website, web application or WordPress project in mind? Reach out directly using the form or the contact details below.", "long"),
      ],
    },
    { list: { name: "Items", items: contactItems } },
  ],

  footer: [
    {
      fields: [
        f("Logo", "JT"),
        f("Name", "Junayed Talha"),
        f("Location", "Dhaka, Bangladesh"),
        f("Reach title", "Direct Reach"),
        f("Text", "Building modern, responsive and user-friendly web applications from Dhaka, Bangladesh.", "long"),
        f("Copyright", "© 2026 Junayed Talha. All rights reserved."),
      ],
    },
  ],

  socials: [
    { list: { name: "Items", items: socialItems } },
  ],
};

/* OVERVIEW DATA */
const STATS = [
  ["5", "Projects"],
  ["31", "Skills"],
  ["6", "Services"],
  ["6", "Nav links"],
  ["6", "Social links"],
];

const OVERVIEW_PROJECTS = [
  { title: "E-commerce Website", status: "In progress", tags: ["Next.js", "TypeScript", "Tailwind"] },
  { title: "Organisation Website", status: "Completed", tags: ["React", "TypeScript", "Tailwind"] },
  { title: "Service Website", status: "Completed", tags: ["React", "Tailwind", "WordPress"] },
  { title: "Doctor Appointment", status: "In progress", tags: ["Next.js", "TypeScript", "Supabase"] },
  { title: "Portfolio Website", status: "In progress", tags: ["Next.js", "TypeScript", "Tailwind"] },
];

/* COMMON STYLES */
const inputCls = "w-full rounded-xl border border-white/10 bg-black/40 px-4 py-3.5 font-['Inter'] text-[15px] text-emerald-50 outline-none transition placeholder:text-white/30 focus:border-[var(--accent)]";

const labelCls = `${mono} mb-2 block text-[11px] font-bold uppercase tracking-wider text-[var(--soft)]`;

const smallBtn = `${mono} inline-flex items-center justify-center gap-2 rounded-lg border border-white/10 bg-white/5 px-3.5 py-2 text-[11px] font-bold uppercase tracking-wider text-emerald-100 transition hover:border-[var(--accent)] hover:text-[var(--accent)]`;

const primaryBtn = `${mono} inline-flex items-center justify-center gap-2 rounded-xl bg-[var(--accent)] px-5 py-3 text-xs font-bold uppercase tracking-widest text-black transition hover:brightness-110`;

/* FIELD */
function FieldView({ field }: { field: Field }) {
  const kind = field.kind || "text";

  return (
    <div>
      <span className={labelCls}>{field.label}</span>

      {kind === "color" ? (
        <div className="flex gap-2">
          <input
            type="color"
            defaultValue={field.value}
            className="h-[52px] w-16 cursor-pointer rounded-xl border border-white/10 bg-transparent"
          />
          <input className={inputCls} defaultValue={field.value} />
        </div>
      ) : kind === "select" ? (
        <select className={inputCls} defaultValue={field.value}>
          {(OPTIONS[field.label] || [field.value]).map((option) => (
            <option key={option} value={option} className="bg-[#0d1714]">
              {option}
            </option>
          ))}
        </select>
      ) : kind === "long" ? (
        <textarea rows={3} className={inputCls} defaultValue={field.value} />
      ) : kind === "image" ? (
        <div className="space-y-3">
          <div className={`${mono} flex h-36 w-56 flex-col items-center justify-center gap-2 rounded-2xl border border-dashed border-[var(--accent)]/40 bg-black/30 text-[11px] text-[var(--soft)]/60`}>
            <Icon name="image" size={28} />
            IMAGE PREVIEW
          </div>

          <div className="flex flex-wrap gap-2">
            <input
              className={`${inputCls} min-w-0 flex-1`}
              defaultValue={field.value}
              placeholder="ছবির লিংক (বা Upload চাপো)"
            />
            <button type="button" className={primaryBtn}>
              <Icon name="upload" size={16} /> Upload
            </button>
          </div>
        </div>
      ) : (
        <input className={inputCls} defaultValue={field.value} />
      )}
    </div>
  );
}

/* FIELDS GRID */
function FieldsGrid({ fields }: { fields: Field[] }) {
  return (
    <div className="grid gap-6 md:grid-cols-2 2xl:grid-cols-3">
      {fields.map((field, index) => (
        <div
          key={index}
          className={
            field.kind === "long" || field.kind === "image"
              ? "col-span-full"
              : ""
          }
        >
          <FieldView field={field} />
        </div>
      ))}
    </div>
  );
}

/* LIST */
function ListView({ name, items }: { name: string; items: Item[] }) {
  return (
    <div>
      <div className="flex items-center justify-between">
        <h4 className={`${mono} text-sm font-bold uppercase tracking-[0.2em] text-[var(--accent)]`}>
          {name} ({items.length})
        </h4>

        <button type="button" className={primaryBtn}>
          <Icon name="plus" size={16} /> Add
        </button>
      </div>

      <div className="mt-5 space-y-3">
        {items.map((item, index) => (
          <details
            key={index}
            open={index === 0}
            className="rounded-2xl border border-[var(--accent)]/20 bg-[#0a110f] open:border-[var(--accent)]/50"
          >
            <summary className="flex cursor-pointer items-center justify-between gap-3 px-6 py-4">
              <span className={`${mono} truncate text-sm font-bold text-emerald-50`}>
                {index + 1}. {item.title}
              </span>

              <span className="flex shrink-0 gap-2">
                <button
                  type="button"
                  aria-label="Move up"
                  className={smallBtn}
                  onClick={(e) => e.preventDefault()}
                >
                  <Icon name="up" size={16} />
                </button>

                <button
                  type="button"
                  aria-label="Move down"
                  className={smallBtn}
                  onClick={(e) => e.preventDefault()}
                >
                  <Icon name="down" size={16} />
                </button>

                <button
                  type="button"
                  aria-label="Delete"
                  className={`${smallBtn} hover:!border-red-400 hover:!text-red-400`}
                  onClick={(e) => e.preventDefault()}
                >
                  <Icon name="close" size={16} />
                </button>
              </span>
            </summary>

            <div className="border-t border-white/10 p-6">
              <FieldsGrid fields={item.fields} />
            </div>
          </details>
        ))}
      </div>
    </div>
  );
}

/* OVERVIEW */
function Overview() {
  return (
    <div className="space-y-12">
      <div className="grid grid-cols-2 gap-5 md:grid-cols-3 xl:grid-cols-5">
        {STATS.map(([number, label]) => (
          <div
            key={label}
            className="rounded-3xl border border-[var(--accent)]/20 bg-[#0d1714] p-7"
          >
            <p className={`${anton} text-7xl leading-none text-[var(--accent)]`}>
              {number}
            </p>
            <p className={`${mono} mt-4 text-xs font-bold uppercase tracking-[0.2em] text-emerald-50`}>
              {label}
            </p>
          </div>
        ))}
      </div>

      <div>
        <div className="mb-5 flex items-center justify-between gap-3">
          <h2 className={`${anton} text-4xl text-emerald-50`}>My Projects</h2>
          <button type="button" className={smallBtn}>
            Edit / Add projects <Icon name="arrow" size={16} />
          </button>
        </div>

        <div className="space-y-4">
          {OVERVIEW_PROJECTS.map((project, index) => (
            <div
              key={index}
              className="flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-[var(--accent)]/20 bg-[#0d1714] px-7 py-5"
            >
              <div>
                <p className={`${anton} text-2xl text-emerald-50`}>
                  {project.title}
                </p>

                <div className="mt-3 flex flex-wrap items-center gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className={`${mono} rounded-md border border-[var(--accent)]/40 bg-white/5 px-2.5 py-1 text-[11px] text-[var(--accent)]`}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <span className={`rounded-full px-4 py-1.5 font-['Inter'] text-sm font-semibold text-white ${
                project.status === "Completed" ? "bg-emerald-500" : "bg-orange-500"
              }`}>
                {project.status}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="rounded-3xl border border-[var(--accent)]/20 bg-[#0d1714] p-7">
        <h3 className={`${anton} text-3xl text-emerald-50`}>Backup</h3>

        <p className="mt-2 font-['Inter'] text-[15px] text-[var(--soft)]/80">
          Export করে ডাটার কপি রেখে দিতে পারবে, আর পরে Import করে ফিরিয়ে আনতে পারবে।
        </p>

        <div className="mt-6 flex flex-wrap gap-3">
          <button type="button" className={smallBtn}>
            <Icon name="download" size={16} /> Export backup
          </button>

          <button type="button" className={smallBtn}>
            <Icon name="upload" size={16} /> Import backup
          </button>

          <button
            type="button"
            className={`${smallBtn} hover:!border-red-400 hover:!text-red-400`}
          >
            <Icon name="reset" size={16} /> Reset to default
          </button>
        </div>
      </div>
    </div>
  );
}

/* MAIN PAGE */
export default function BackEndPage() {
  const [tab, setTab] = useState("overview");
  const blocks = EDITORS[tab] || [];

  return (
    <div
      className="min-h-screen bg-[#060b0a] text-white"
      style={{
        "--accent": ACCENT,
        "--soft": SOFT,
      } as React.CSSProperties}
    >
      <style>
        {`@import url('https://fonts.googleapis.com/css2?family=Anton&family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@400;500;700&display=swap');`}
      </style>

      {/* NAVBAR */}
      <header className="sticky top-0 z-40 flex h-[76px] items-center justify-between gap-4 border-b border-white/10 bg-[#060b0a]/95 px-6 backdrop-blur">
        <div className="flex min-w-0 items-center gap-4">
          <Logo />

          <span className={`${anton} hidden text-2xl uppercase text-emerald-50 md:block`}>
            Md. Junayed Talha
          </span>

          <span className="hidden h-8 w-px bg-white/15 md:block" />

          <h1 className={`${anton} truncate text-2xl uppercase text-emerald-50`}>
            Admin <span className="text-[var(--accent)]">Dashboard</span>
          </h1>
        </div>

        <div className="flex shrink-0 items-center gap-3">
          <a href="/" target="_blank" className={smallBtn}>
            View site <Icon name="external" size={16} />
          </a>

          <button type="button" className={primaryBtn}>
            <Icon name="save" size={18} /> Save
          </button>
        </div>
      </header>

      {/* SIDEBAR AND CONTENT */}
      <div className="flex min-h-[calc(100vh-76px)] flex-col lg:flex-row">
        <aside className="border-b border-white/10 bg-[#0a110f] lg:sticky lg:top-[76px] lg:h-[calc(100vh-76px)] lg:w-[290px] lg:shrink-0 lg:overflow-y-auto lg:border-b-0 lg:border-r">
          <nav className="flex gap-2 overflow-x-auto p-4 lg:flex-col lg:overflow-visible lg:p-5">
            {TABS.map((tabItem) => (
              <button
                key={tabItem.key}
                type="button"
                onClick={() => setTab(tabItem.key)}
                className={`${mono} flex shrink-0 items-center gap-4 rounded-2xl px-5 py-4 text-left text-[13px] font-bold uppercase tracking-wider transition ${
                  tab === tabItem.key
                    ? "bg-[var(--accent)] text-black"
                    : "border border-white/10 bg-white/5 text-emerald-100 hover:border-[var(--accent)]"
                }`}
              >
                <Icon name={tabItem.icon} size={22} />
                {tabItem.label}
              </button>
            ))}
          </nav>
        </aside>

        <main className="min-w-0 flex-1 p-6 lg:p-10">
          {tab === "overview" ? (
            <Overview />
          ) : (
            <div className="rounded-3xl border border-[var(--accent)]/25 bg-[#0d1714] p-6 sm:p-9">
              <h2 className={`${anton} mb-8 text-4xl text-emerald-50`}>
                {TABS.find((item) => item.key === tab)?.label}
              </h2>

              <div className="space-y-10">
                {blocks.map((block, index) => (
                  <div key={index}>
                    {block.fields && <FieldsGrid fields={block.fields} />}
                    {block.list && (
                      <ListView
                        name={block.list.name}
                        items={block.list.items}
                      />
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
