
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
export const instant = false;

import Theme from "@/components/back-end/Theme";
import Navbar from "@/components/back-end/Navbar";
import Hero from "@/components/back-end/Hero";
import Projects from "@/components/back-end/Projects";
import Services from "@/components/back-end/Services";
import Contact from "@/components/back-end/Contact";
import Overview from "@/components/back-end/overview";
import Skills from "@/components/back-end/page";
import About from "@/components/front-end/about/about";
import Footer from "@/components/front-end/footer/footer";

export default async function DashboardPage() {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user || user.app_metadata?.role !== "admin") {
    redirect("/login");
  }

  return (
    <>
      <Overview />
      <Theme />
      <Navbar />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Services />
      <Contact />
      <Footer />
    </>
  );
}
