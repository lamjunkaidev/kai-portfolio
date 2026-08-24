import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { About } from './components/About'
import { Skills } from './components/Skills'
import { Projects } from './components/Projects'
import { Work } from './components/Work'
import { Education } from './components/Education'
import { Contact } from './components/Contact'
import { Footer } from './components/Footer'
import { PointerLight } from './components/PointerLight'

export default function App() {
  return (
    <div className="relative min-h-svh overflow-x-hidden">
      <PointerLight />
      <Header />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Work />
        <Education />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
