import { SiteFooter } from "@/components/layout/site-footer"
import { SiteHeader } from "@/components/layout/site-header"
import { WhatsAppFab } from "@/components/layout/whatsapp-fab"
import { Contact } from "@/components/sections/contact"
import { Courses } from "@/components/sections/courses"
import { Faq } from "@/components/sections/faq"
import { Hero } from "@/components/sections/hero"
import { HowItWorks } from "@/components/sections/how-it-works"
import { SchoolLife } from "@/components/sections/school-life"
import { WhyUs } from "@/components/sections/why-us"

export default function App() {
  return (
    <>
      <a
        href="#conteudo"
        className="sr-only z-50 rounded-full bg-brand-purple px-4 py-2 font-bold text-white focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        Pular para o conteúdo
      </a>
      <SiteHeader />
      <main id="conteudo">
        <Hero />
        <Courses />
        <WhyUs />
        <HowItWorks />
        <SchoolLife />
        <Faq />
        <Contact />
      </main>
      <SiteFooter />
      <WhatsAppFab />
    </>
  )
}
