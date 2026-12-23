import { useEffect } from 'react'
import { Routes, Route, Navigate, useLocation } from 'react-router-dom'
import Header from './components/layout/Header'
import Footer from './components/layout/Footer'
import WhatsAppButton from './components/WhatsAppButton'
import Home from './pages/Home'
import Sobre from './pages/Sobre'
import Servicos from './pages/Servicos'
import Agendamento from './pages/Agendamento'
import Contato from './pages/Contato'

/**
 * Rotas internas do LashBeauty, montadas como descendentes da rota
 * `/lash-beauty/*` do host (React.Lab ou o main.jsx standalone).
 * Não há Router próprio aqui: um <Router> dentro de outro é proibido
 * pelo React Router 7 e causava a tela preta.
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
        // Intercepta para não alterar a rota em navegadores baseados em hash.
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
      <ScrollToTop />
      <SkipLink />
      <div className="relative min-h-screen overflow-x-hidden bg-lb-cream font-lb-body text-[1rem] leading-[1.7] text-lb-ink after:pointer-events-none after:fixed after:inset-0 after:z-[900] after:bg-lb-grain after:opacity-5 after:content-['']">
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
    </>
  )
}
