import { Header } from './components/layout/Header.jsx'
import { Footer } from './components/layout/Footer.jsx'
import { Hero } from './components/sections/Hero.jsx'
import { Specialties } from './components/sections/Specialties.jsx'
import { StatsBanner } from './components/sections/StatsBanner.jsx'
import { Team } from './components/sections/Team.jsx'
import { Newsletter } from './components/sections/Newsletter.jsx'

function SorrisoOdonto() {
  return (
    <div className="w-full min-h-screen font-so-body text-[#475569] bg-white text-base leading-[1.5] antialiased">
      <Header />
      <main>
        <Hero />
        <Specialties />
        <StatsBanner />
        <Team />
        <Newsletter />
      </main>
      <Footer />
    </div>
  )
}

export default SorrisoOdonto
