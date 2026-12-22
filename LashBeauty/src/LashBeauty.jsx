import { useEffect } from 'react'
import { HashRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom'
import Header from './components/layout/Header'
import Footer from './components/layout/Footer'
import WhatsAppButton from './components/WhatsAppButton'
import Home from './pages/Home'
import Sobre from './pages/Sobre'
import Servicos from './pages/Servicos'
import Agendamento from './pages/Agendamento'
import Contato from './pages/Contato'

/**
 * HashRouter interno: isola as rotas do LashBeauty (/#/sobre) das rotas
 * do React.Lab e funciona em qualquer hospedagem estática.
 */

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
      className="fixed left-[clamp(1.25rem,4.5vw,2.5rem)] top-[-100%] z-[1000] rounded-[5px] bg-lb-ink px-5 py-3 text-sm text-lb-cream no-underline transition-[top] focus-visible:top-3"
      href="#conteudo"
      onClick={(e) => {
        // Com HashRouter, "#conteudo" viraria rota; interceptamos e só movemos o foco.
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
    <HashRouter>
      <ScrollToTop />
      <SkipLink />
      <div className="relative min-h-screen bg-lb-cream font-lb-body text-[1rem] leading-[1.7] text-lb-ink after:pointer-events-none after:fixed after:inset-0 after:z-[900] after:bg-lb-grain after:opacity-5 after:content-['']">
        <Header />
        <main id="conteudo">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/sobre" element={<Sobre />} />
            <Route path="/servicos" element={<Servicos />} />
            <Route path="/agendamento" element={<Agendamento />} />
            <Route path="/contato" element={<Contato />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
        <Footer />
        <WhatsAppButton />
      </div>
    </HashRouter>
  )
}
