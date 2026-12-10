import { Header } from './components/layout/Header.jsx'
import { Footer } from './components/layout/Footer.jsx'
import { Hero } from './components/sections/Hero.jsx'
import { Specialties } from './components/sections/Specialties.jsx'
import { StatsBanner } from './components/sections/StatsBanner.jsx'
import { Team } from './components/sections/Team.jsx'
import { Newsletter } from './components/sections/Newsletter.jsx'
import BackToHub from '../../components/BackToHub/BackToHub.jsx'
import './sorrisoodonto-global.css'

function SorrisoOdonto() {
  return (
    <>
      <div className="sorrisoodonto-app">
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
      <BackToHub />
    </>
  )
}

export default SorrisoOdonto
