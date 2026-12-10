import './style.css'

const Header = () => {
  return (
    <header className="header">
      <img src="/cosmotrip/Logo.svg" alt="Logo CosmoTrip" className="logo" />
      <nav className="nav-header">
        <ul>
          <li><a href="#inicio" className="nav-header-item active">Início</a></li>
          <li><a href="#destinos" className="nav-header-item">Destinos</a></li>
          <li><a href="#pacotes" className="nav-header-item">Pacotes</a></li>
          <li><a href="#contato" className="nav-header-item">Contato</a></li>
        </ul>
      </nav>
      <nav className="nav-cta">
        <a href="#reserva" className="btn-header">Reserve sua viagem</a>
      </nav>
    </header>
  )
}

export default Header