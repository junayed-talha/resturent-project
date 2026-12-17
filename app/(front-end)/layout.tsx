import Navbar from "@/components/front-end/header/navbar";
import { ReactNode } from "react";

export default function FrontendLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <div className="bg-[#0a0f0a]/95">
  <Navbar />
      <main className="flex-1">
        {children}
      </main>

      {/* <Footer /> */}
    </div>
  );
}
