import { CartIcon, WindowIcon } from "@/components/icon/icon";
import { CodeIcon, DatabaseIcon, MonitorIcon, WrenchIcon } from "lucide-react";

export const services = [
  {
    icon: <CodeIcon />,
    color: "#84cc16",
    title: "Website development",
    desc: "Modern, responsive websites for businesses, individuals and personal brands.",
    points: ["Responsive design", "Modern UI", "Performance focused"],
  },
  {
    icon: <WindowIcon />,
    color: "#34d399",
    title: "Web application",
    desc: "Interactive, scalable web apps designed to solve real-world problems.",
    points: ["Interactive interface", "Dynamic features", "Scalable structure"],
  },
  {
    icon: <MonitorIcon />,
    color: "#2dd4bf",
    title: "Landing page development",
    desc: "Clean, focused pages that present your product or service clearly.",
    points: ["Responsive layout", "Modern design", "Conversion focused"],
  },
  {
    icon: <CartIcon />,
    color: "#4ade80",
    title: "E-commerce development",
    desc: "Online stores with product management and smooth shopping experiences.",
    points: ["Product management", "Cart and checkout", "Order handling"],
  },
  {
    icon: <WrenchIcon />,
    color: "#bef264",
    title: "Website maintenance",
    desc: "Keeping existing websites updated, secure and running smoothly.",
    points: ["Bug fixing", "Updates", "Improvements"],
  },
  {
    icon: <DatabaseIcon />,
    color: "#6ee7b7",
    title: "API and backend development",
    desc: "Backend systems and APIs that connect your app to reliable data.",
    points: ["REST API", "Authentication", "Database design"],
  },
];