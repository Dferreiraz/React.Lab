import Header from './components/Header/Header.jsx'
import Hero from './components/Hero/Hero.jsx'
import Statistics from './components/Statistics/Statistics.jsx'
import Destinations from './components/Destinations/Destinations.jsx'
import Highlights from './components/Highlights/Highlights.jsx'
import Testimonials from './components/Testimonials/Testimonials.jsx'
import FAQ from './components/FAQ/FAQ.jsx'
import Reserve from './components/Reserve/Reserve.jsx'
import Footer from './components/Footer/Footer.jsx'
import Author from './components/Author/Author.jsx'
import SkipLink from '../../components/SkipLink'

function CosmoTrip() {
  return (
    <div className="cosmotrip-app bg-ct-black text-white font-ct-body min-h-screen w-full">
      <SkipLink target="conteudo-cosmo" />
      <Header />
      <main id="conteudo-cosmo" tabIndex={-1}>
        <Hero />
        <Statistics />
        <Destinations />
        <Highlights />
        <Testimonials />
        <FAQ />
        <Reserve />
      </main>
      <Footer />
      <Author />
    </div>
  )
}

export default CosmoTrip
