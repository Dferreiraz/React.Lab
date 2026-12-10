import Header from './components/Header/Header'
import Hero from './components/Hero/Hero'
import Statistics from './components/Statistics/Statistics'
import Destinations from './components/Destinations/Destinations'
import Highlights from './components/Highlights/Highlights'
import Testimonials from './components/Testimonials/Testimonials'
import FAQ from './components/FAQ/FAQ'
import Footer from './components/Footer/Footer'
import Author from './utils/Author/Author'
import BackToHub from '../../components/BackToHub/BackToHub.jsx'
import './cosmotrip-global.css'

function CosmoTrip() {
  return (
    <>
      <div className="cosmotrip-app">
        <Header />
        <main>
          <Hero />
          <Statistics />
          <Destinations />
          <Highlights />
          <Testimonials />
          <FAQ />
        </main>
        <Footer />
        <Author />
      </div>
      <BackToHub />
    </>
  )
}

export default CosmoTrip
