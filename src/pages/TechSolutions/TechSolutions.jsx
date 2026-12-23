import Header from './components/Header'
import Hero from './components/Hero'
import Features from './components/Features'
import Services from './components/Services'
import Flow from './components/Flow'
import Contact from './components/Contact'
import Footer from './components/Footer'
import BackToTop from './components/BackToTop'
import SkipLink from '../../components/SkipLink'

function TechSolutions() {
  return (
    <div className="min-h-screen bg-bg font-body text-text antialiased overflow-x-hidden leading-[1.6] [&_h1]:font-heading [&_h1]:leading-[1.2] [&_h2]:font-heading [&_h2]:leading-[1.2] [&_h3]:font-heading [&_h3]:leading-[1.2] [&_h4]:font-heading [&_h4]:leading-[1.2] [&_h5]:font-heading [&_h6]:font-heading">
      <SkipLink target="conteudo-tech" />
      <Header />
      <main id="conteudo-tech" tabIndex={-1}>
        <Hero />
        <Features />
        <Services />
        <Flow />
        <Contact />
      </main>
      <Footer />
      <BackToTop />
    </div>
  )
}

export default TechSolutions
