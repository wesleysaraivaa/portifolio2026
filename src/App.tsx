import { usePageScroll } from './lib/scroll'
import { Header } from './components/layout/Header'
import { Hero } from './components/sections/Hero'
import { TechMarquee } from './components/sections/TechMarquee'
import { About } from './components/sections/About'
import { Skills } from './components/sections/Skills'
import { Services } from './components/sections/Services'
import { Projects } from './components/sections/Projects'
import { Availability } from './components/sections/Availability'
import { Education } from './components/sections/Education'
import { Process } from './components/sections/Process'
import { Differentials } from './components/sections/Differentials'
import { Timeline } from './components/sections/Timeline'
import { Contact } from './components/sections/Contact'
import { Footer } from './components/layout/Footer'
import '@fontsource-variable/geist'
import './phase-one.css'

export default function App() {
  usePageScroll()

  return (
      <div className="phase-site relative min-h-screen text-[#fafafa]">
        <Header />
        <main id="main-content" tabIndex={-1}>
          <Hero />
          <TechMarquee />
          <About />
          <Skills />
          <Services />
          <Projects />
          <Availability />
          <Education />
          <Process />
          <Differentials />
          <Timeline />
          <Contact />
        </main>
        <Footer />
      </div>
  )
}
