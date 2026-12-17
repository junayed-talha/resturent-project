import type { ReactNode } from "react";

/* ---------- SVG Icon Wrapper ---------- */
export const Icon = ({ children }: { children: ReactNode }) => (
  <svg
    viewBox="0 0 24 24"
    width="1em"
    height="1em"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    {children}
  </svg>
);

/* ---------- Social & Contact Icons ---------- */

export const GithubIcon = () => (
  <Icon>
    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.9a3.4 3.4 0 0 0-.9-2.6c3.1-.3 6.4-1.5 6.4-7A5.4 5.4 0 0 0 20 4.8 5 5 0 0 0 19.9 1S18.7.7 16 2.5a13.4 13.4 0 0 0-7 0C6.3.7 5.1 1 5.1 1A5 5 0 0 0 5 4.8a5.4 5.4 0 0 0-1.5 3.7c0 5.5 3.3 6.7 6.4 7a3.4 3.4 0 0 0-.9 2.6V22" />
  </Icon>
);

export const MailIcon = () => (
  <Icon>
    <rect x="3" y="5" width="18" height="14" rx="2" />
    <path d="m3 7 9 6 9-6" />
  </Icon>
);

export const LinkedinIcon = () => (
  <Icon>
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6ZM2 9h4v12H2zM4 2a2 2 0 1 1 0 4 2 2 0 0 1 0-4Z" />
  </Icon>
);

export const WhatsappIcon = () => (
  <Icon>
    <path d="M3 21l1.7-5A8.5 8.5 0 1 1 8 19.3L3 21Z" />
    <path d="M9 9.5c0 3 2.5 5.5 5.5 5.5l1.5-1.5-2-1-1 .8a4 4 0 0 1-2-2l.8-1-1-2L9 9.5Z" />
  </Icon>
);

export const PinIcon = () => (
  <Icon>
    <path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0Z" />
    <circle cx="12" cy="10" r="3" />
  </Icon>
);

export const FacebookIcon = () => (
  <Icon>
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  </Icon>
);

export const InstagramIcon = () => (
  <Icon>
    <rect x="3" y="3" width="18" height="18" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <path d="M17.5 6.5h.01" />
  </Icon>
);

export const ThreadsIcon = () => (
  <Icon>
    <path d="M19 8.5C17.8 5 15 3 12 3 7.5 3 5 6.5 5 12s2.5 9 7 9c3.5 0 6-2 6-5s-2.5-4.5-6-4.5c-2 0-3 1-3 2s1 2 2.5 2c2 0 3-1.5 3-4" />
  </Icon>
);

/* ---------- UI Icons ---------- */

export const ArrowUpRight = () => (
  <Icon>
    <path d="M7 17 17 7M8 7h9v9" />
  </Icon>
);

export const SendIcon = () => (
  <Icon>
    <path d="m22 2-7 20-4-9-9-4 20-7ZM22 2 11 13" />
  </Icon>
);

export const ShieldIcon = () => (
  <Icon>
    <path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6l-8-3Z" />
    <path d="m9 12 2 2 4-4" />
  </Icon>
);

export const BoltIcon = () => (
  <Icon>
    <path d="M13 2 4 14h7l-1 8 9-12h-7l1-8Z" />
  </Icon>
);

/* ---------- Contact Information ---------- */


/* ---------- Contact Information ---------- */

export const contacts = [
  {
    icon: <GithubIcon />,
    label: "GITHUB",
    value: "github.com/junayed-talha",
    Link: "https://github.com/junayed-talha",
  },
  {
    icon: <MailIcon />,
    label: "EMAIL",
    value: "junayedtalha662@gmail.com",
    Link: "mailto:junayedtalha662@gmail.com",
  },
  {
    icon: <LinkedinIcon />,
    label: "LINKEDIN",
    value: "linkedin.com/in/your-username",
    Link: "https://www.linkedin.com/in/your-username",
  },
  {
    icon: <WhatsappIcon />,
    label: "WHATSAPP & CALL",
    value: "+880 1929 110662",
    Link: "https://wa.me/8801929110662",
  },
  {
    icon: <PinIcon />,
    label: "LOCATION",
    value: "Mymensingh, Bangladesh",
    Link: "https://www.google.com/maps/search/?api=1&query=Mymensingh%2C+Bangladesh",
  },
];

/* ---------- Social Networks ---------- */

export const networks = [
  {
    icon: <GithubIcon />,
    Link: "https://github.com/junayed-talha",
  },
  {
    icon: <LinkedinIcon />,
    Link: "https://www.linkedin.com/in/your-username",
  },
  {
    icon: <WhatsappIcon />,
    Link: "https://wa.me/8801929110662",
  },
  {
    icon: <FacebookIcon />,
    Link: "https://www.facebook.com/your-profile",
  },
  {
    icon: <InstagramIcon />,
    Link: "https://www.instagram.com/your-username",
  },
  {
    icon: <ThreadsIcon />,
    Link: "https://www.threads.net/@your-username",
  },
];
