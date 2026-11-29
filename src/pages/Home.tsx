import { About } from '@/components/about/About'
import { Experience } from '@/components/experience/Experience'
import { Expertise } from '@/components/expertise/Expertise'
import { Hero } from '@/components/hero/Hero'
import { Resume } from '@/components/resume/Resume'
import { Technologies } from '@/components/technologies/Technologies'

export function Home() {
  return (
    <>
      <Hero />
      <About />
      <Experience />
      <Expertise />
      <Technologies />
      <Resume />
    </>
  )
}
