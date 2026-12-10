import './style.css'

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-navigation">
        <img src="/cosmotrip/Logo.svg" alt="Logo CosmoTrip" loading="lazy" className="footer-logo" />
        
        <div className="footer-navigation-item">
          <h2>Menu alternativo</h2>
          <nav className="footer-nav">
            <ul>
              <li><a href="#inicio">Início</a></li>
              <li><a href="#destinos">Destinos</a></li>
              <li><a href="#pacotes">Pacotes</a></li>
              <li><a href="#contato">Contato</a></li>
            </ul>
          </nav>
        </div>
        
        <div className="footer-navigation-item">
          <h2>Ajuda</h2>
          <nav className="footer-nav">
            <ul>
              <li><a href="#ajuda">Central de ajuda</a></li>
              <li><a href="#faq">FAQ</a></li>
              <li><a href="#forum">Fórum</a></li>                        
            </ul>
          </nav>
        </div>
        
        <div className="footer-navigation-item">
          <h2>Redes Sociais</h2>
          <nav className="footer-nav">
            <ul>
              <li><a href="#facebook">Facebook</a></li>
              <li><a href="#instagram">Instagram</a></li>
              <li><a href="#linkedin">LinkedIn</a></li>                        
            </ul>
          </nav>
        </div>
      </div>

      <div className="footer-updates">
        <h2>Inscreva-se para receber atualizações</h2>
        <form onSubmit={(e) => e.preventDefault()}>
          <input type="email" placeholder="Seu e-mail" required />
          <button type="submit">
            <img src="/cosmotrip/arrow-narrow-right.svg" alt="Ícone de seta" loading="lazy" />
          </button>
        </form>
      </div>
    </footer>
  )
}

export default Footer