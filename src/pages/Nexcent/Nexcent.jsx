import { Header } from './components/Header/Header.jsx'
import { Hero } from './components/Hero/Hero.jsx'
import { Clients } from './components/Clients/Clients.jsx'
import { Community } from './components/Community/Community.jsx'
import { SplitSection } from './components/SplitSection/SplitSection.jsx'
import { Stats } from './components/Stats/Stats.jsx'
import { Testimonial } from './components/Testimonial/Testimonial.jsx'
import { Blog } from './components/Blog/Blog.jsx'
import { CTA } from './components/CTA/CTA.jsx'
import { Footer } from './components/Footer/Footer.jsx'
import rafiki from './assets/images/rafiki.svg'
import pana from './assets/images/pana.svg'
import SkipLink from '../../components/SkipLink'

function Nexcent() {
  return (
    <div
      id="top"
      className="w-full min-h-screen font-['Inter',sans-serif] text-[#717171] bg-white leading-[1.6]"
    >
      <SkipLink target="home" />
      <Header />
      <Hero />
      <Clients />
      <Community />
      <SplitSection
        imageSrc={rafiki}
        imageAlt="Illustration"
        title="O que existe por trás de três anos de parceria"
        text="Construímos soluções digitais junto com nossos clientes, entendendo o contexto de cada negócio e evoluindo o produto a cada entrega."
      />
      <Stats />
      <SplitSection
        imageSrc={pana}
        imageAlt="Mobile Illustration"
        title="Como desenhamos um rodapé que funciona"
        text="Um bom rodapé organiza a navegação, reforça a marca e dá o próximo passo ao visitante. Veja como estruturamos o nosso."
        reversed={true}
      />
      <Testimonial />
      <Blog />
      <CTA />
      <Footer />
    </div>
  )
}

export default Nexcent
