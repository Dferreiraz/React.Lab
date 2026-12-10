import { useEffect } from 'react'
import { Routes, Route, Navigate, useLocation } from 'react-router-dom'
import Header from './components/Header/Header.jsx'
import Footer from './components/Footer/Footer.jsx'
import WhatsAppButton from './components/WhatsAppButton/WhatsAppButton.jsx'
import Home from './pages/Home/Home.jsx'
import Sobre from './pages/Sobre/Sobre.jsx'
import Servicos from './pages/Servicos/Servicos.jsx'
import Agendamento from './pages/Agendamento/Agendamento.jsx'
import Contato from './pages/Contato/Contato.jsx'
import BackToHub from '../../components/BackToHub/BackToHub.jsx'
import './variables.css'
import './global.css'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])
  return null
}

function SkipLink() {
  return (
    <a
      className="skip-link"
      href="#conteudo"
      onClick={(e) => {
        e.preventDefault()
        const main = document.getElementById('conteudo')
        if (main) {
          main.setAttribute('tabindex', '-1')
          main.focus({ preventScroll: false })
          main.scrollIntoView()
        }
      }}
    >
      Ir para o conteúdo
    </a>
  )
}

export default function LashBeauty() {
  return (
    <>
      <div className="lashbeauty-app">
        <ScrollToTop />
        <SkipLink />
        <Header />
        <main id="conteudo">
          <Routes>
            <Route index element={<Home />} />
            <Route path="sobre" element={<Sobre />} />
            <Route path="servicos" element={<Servicos />} />
            <Route path="agendamento" element={<Agendamento />} />
            <Route path="contato" element={<Contato />} />
            <Route path="*" element={<Navigate to="/lash-beauty" replace />} />
          </Routes>
        </main>
        <Footer />
        <WhatsAppButton />
      </div>
      <BackToHub />
    </>
  )
}
