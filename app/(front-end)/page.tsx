
import About from '@/components/front-end/about/about'
import Contact from '@/components/front-end/contact/contact'
import Footer from '@/components/front-end/footer/footer'
import Hero from '@/components/front-end/hero/hero'
import Projects from '@/components/front-end/projects/projects'
import Services from '@/components/front-end/services/services'
import Skills from '@/components/front-end/skills/skills'
import React from 'react'

export default function Home() {
  return (
    <div>
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Services />
      <Contact />
      <Footer />
    </div>
  )
}
