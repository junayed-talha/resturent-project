
export type Project = {
  title: string;
  desc: string;
  status: "Completed" | "In progress";
  tags: string[];
  demo: string;
  github: string;
};

export const projects: Project[] = [
  {
    title: "E-commerce Website",
    desc: "A modern online store for browsing products, managing the cart and placing orders.",
    status: "In progress",
    tags: ["Next.js", "TypeScript", "Tailwind"],
    demo: "",
    github: "#",
  },
  {
    title: "Organisation Website",
    desc: "A clean, professional website presenting an organisation, its team, services and contact details.",
    status: "Completed",
    tags: ["React", "TypeScript", "Tailwind"],
    demo: "",
    github: "#",
  },
  {
    title: "Service Website",
    desc: "A responsive website for showcasing services, pricing and getting new customer enquiries.",
    status: "Completed",
    tags: ["React", "Tailwind", "WordPress"],
    demo: "",
    github: "#",
  },
  {
    title: "Doctor Appointment",
    desc: "An appointment booking interface where patients can find a doctor and choose a time slot.",
    status: "In progress",
    tags: ["Next.js", "TypeScript", "Supabase"],
    demo: "",
    github: "#",
  },
  {
    title: "Portfolio Website",
    desc: "A personal developer portfolio showcasing skills, projects and contact information.",
    status: "In progress",
    tags: ["Next.js", "TypeScript", "Tailwind"],
    demo: "https://example.com",
    github: "#",
  },
];