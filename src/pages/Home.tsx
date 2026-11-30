import { About } from '@/components/about/About'
import { Experience } from '@/components/experience/Experience'
import { Expertise } from '@/components/expertise/Expertise'
import { Hero } from '@/components/hero/Hero'
import { Marquee } from '@/components/layout/Marquee'
import { Resume } from '@/components/resume/Resume'
import { Technologies } from '@/components/technologies/Technologies'
import { technologies } from '@/data/technologies'

const MARQUEE_ITEMS = technologies.map((technology) => technology.name)

export function Home() {
  return (
    <>
      <Hero />
      <Marquee items={MARQUEE_ITEMS} />
      <About />
      <Experience />
      <Expertise />
      <Technologies />
      <Resume />
    </>
  )
}
