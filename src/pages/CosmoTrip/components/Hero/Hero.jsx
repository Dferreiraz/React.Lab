import './style.css'

const Hero = () => {
  return (
    <section className="hero" id="inicio">
      <div className="content-main">
        <span className="section-indicator">
          <img src="/cosmotrip/decoration-circle.svg" alt="" />
          Início
        </span>
        <h1>Sua próxima viagem pode ser para fora <span>deste mundo!</span></h1>
        <p>Explore Marte, Saturno, Júpiter e além com conforto e segurança.</p>
        <nav className="container-btn-main">
          <a href="#destinos" className="btn-primary">Explorar destinos</a>
          <a href="#pacotes" className="btn-secondary">
            <img src="/cosmotrip/icon-rocket.svg" alt="" />
            Ver pacotes
          </a>
        </nav>
      </div>
      <div className="hero-image">
        <img src="/cosmotrip/illustration-hero.svg" alt="Ilustração da conexão entre os países" />
      </div>
    </section>
  )
}

export default Hero