import { SiteNav } from '@/components/site-nav'
import { Hero } from '@/components/hero'
import { Services } from '@/components/services'
import { Industries } from '@/components/industries'
import { Approach } from '@/components/approach'
import { Contact } from '@/components/contact'
import { SiteFooter } from '@/components/site-footer'

export default function Home() {
  return (
    <>
      <SiteNav />
      <main>
        <Hero />
        <Services />
        <Industries />
        <Approach />
        <Contact />
      </main>
      <SiteFooter />
    </>
  )
}
