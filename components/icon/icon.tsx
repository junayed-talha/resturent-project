import {
  FaCheckCircle,
  FaClock,
  FaCode,
  FaDatabase,
  FaDesktop,
  FaFacebook,
  FaGithub,
  FaInstagram,
  FaLinkedin,
  FaMapMarkerAlt,
  FaQuoteRight,
  FaStar,
  FaWhatsapp,
  FaWordpress,
} from "react-icons/fa";

import { 
  HiOutlineArrowDown,
  HiOutlineArrowDownTray,
  HiOutlineArrowUpRight,
  HiOutlineAtSymbol,
  HiOutlineDocumentText,
  HiOutlineMapPin
} from "react-icons/hi2";
import { SiThreads } from "react-icons/si";

/* ---------- About Skill Cards ---------- */ 

export const FrontendCard = {
  icon: <FaCode />,
  title: "FRONTEND DEVELOPMENT",
  text: "HTML, CSS, JavaScript, TypeScript, React, Next.js and Tailwind CSS for modern responsive interfaces.",
};

export const BackendCard = {
  icon: <FaDatabase />,
  title: "BACKEND & DATABASE",
  text: "Next.js Route Handlers, Supabase, API integration and Cloudinary for full-stack features.",
};

export const WordpressCard = {
  icon: <FaWordpress />,
  title: "WORDPRESS DEVELOPMENT",
  text: "Functional and visually engaging WordPress websites, built with Git, GitHub, pnpm and shadcn/ui workflow.",
};

/* ---------- About Icon Components ---------- */
export const PinIcon = () => <FaMapMarkerAlt />;
export const ClockIcon = () => <FaClock />;
export const SparkIcon = () => <FaStar />;
export const MonitorIcon = () => <FaDesktop />;
export const CheckIcon = () => <FaCheckCircle />;
export const QuoteIcon = () => <FaQuoteRight />;

/* ---------- Hero Icon Components ---------- */

export const GithubIcon = () => <FaGithub />;
export const WhatsappIcon = () => <FaWhatsapp />;
export const LinkedinIcon = () => <FaLinkedin />;
export const FacebookIcon = () => <FaFacebook />;
export const InstagramIcon = () => <FaInstagram />;
export const ThreadsIcon = () => <SiThreads />;

export const MapPinIcon = () => <HiOutlineMapPin />;
export const DocumentIcon = () => <HiOutlineDocumentText />;
export const DownloadIcon = () => <HiOutlineArrowDownTray />;
export const ExternalLinkIcon = () => <HiOutlineArrowUpRight />;
export const ArrowDownIcon = () => <HiOutlineArrowDown />;
export const AtSymbolIcon = () => <HiOutlineAtSymbol />;

import type { ReactNode } from "react";

/* SVG Wrapper */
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

/* GitHub Icon */
export const CustomGithubIcon = () => (
  <Icon>
    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.9a3.4 3.4 0 0 0-.9-2.6c3.1-.3 6.4-1.5 6.4-7A5.4 5.4 0 0 0 20 4.8 5 5 0 0 0 19.9 1S18.7.7 16 2.5a13.4 13.4 0 0 0-7 0C6.3.7 5.1 1 5.1 1A5 5 0 0 0 5 4.8a5.4 5.4 0 0 0-1.5 3.7c0 5.5 3.3 6.7 6.4 7a3.4 3.4 0 0 0-.9 2.6V22" />
  </Icon>
);
/* External Link Icon */
export const ExternalIcon = () => (
  <Icon>
    <path d="M14 4h6v6M20 4 10 14M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5" />
  </Icon>
);

/* ---------- Service Icon Components ---------- */



export const CodeIcon = () => (
  <Icon>
    <path d="m8 7-5 5 5 5M16 7l5 5-5 5M14 4l-4 16" />
  </Icon>
);

export const WindowIcon = () => (
  <Icon>
    <rect x="3" y="4" width="18" height="16" rx="2" />
    <path d="M3 9h18M7 6.5h.01M10 6.5h.01" />
  </Icon>
);

export const MonitorrIcon = () => (
  <Icon>
    <rect x="3" y="4" width="18" height="12" rx="2" />
    <path d="M8 20h8M12 16v4" />
  </Icon>
);

export const CartIcon = () => (
  <Icon>
    <circle cx="9" cy="20" r="1.5" />
    <circle cx="18" cy="20" r="1.5" />
    <path d="M2 3h3l2.7 12.4a2 2 0 0 0 2 1.6h7.7a2 2 0 0 0 2-1.5L21 7H6" />
  </Icon>
);

export const WrenchIcon = () => (
  <Icon>
    <path d="M14.7 6.3a4 4 0 0 0-5.4 5.1L3 17.7V21h3.3l6.3-6.3a4 4 0 0 0 5.1-5.4l-2.5 2.5-2.4-.6-.6-2.4 2.5-2.5Z" />
  </Icon>
);

export const DatabaseIcon = () => (
  <Icon>
    <ellipse cx="12" cy="5" rx="8" ry="3" />
    <path d="M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3" />
  </Icon>
);