import { lazy, Suspense } from 'react'
import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home/Home.jsx'
import ErrorBoundary from './components/ErrorBoundary.jsx'
import BackToHubButton from './components/BackToHubButton.jsx'

const Viajare = lazy(() => import('./pages/Viajare/Viajare.jsx'))
const Nexcent = lazy(() => import('./pages/Nexcent/Nexcent.jsx'))
const AgencyWeb = lazy(() => import('./pages/AgencyWeb/AgencyWeb.jsx'))
const SenaiLivre = lazy(() => import('./pages/SenaiLivre/SenaiLivre.jsx'))
const ConsultaCep = lazy(() => import('./pages/ConsultaCep/ConsultaCep.jsx'))
const SorrisoOdonto = lazy(() => import('./pages/SorrisoOdonto/SorrisoOdonto.jsx'))
const SaaSPro = lazy(() => import('./pages/SaaSPro/SaaSPro.jsx'))
const TechSolutions = lazy(() => import('./pages/TechSolutions/TechSolutions.jsx'))
const CosmoTrip = lazy(() => import('./pages/CosmoTrip/CosmoTrip.jsx'))
const LashBeauty = lazy(() => import('./pages/LashBeauty/LashBeauty.jsx'))

function App() {
  return (
    <ErrorBoundary>
      <BackToHubButton />
      <Suspense fallback={<p className="p-10 text-center text-[#94a3b8]">Carregando…</p>}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/viajare" element={<Viajare />} />
          <Route path="/nexcent" element={<Nexcent />} />
          <Route path="/agency-web" element={<AgencyWeb />} />
          <Route path="/senai-livre" element={<SenaiLivre />} />
          <Route path="/consulta-cep" element={<ConsultaCep />} />
          <Route path="/sorriso-odonto" element={<SorrisoOdonto />} />
          <Route path="/saas-pro" element={<SaaSPro />} />
          <Route path="/techsolutions" element={<TechSolutions />} />
          <Route path="/cosmo-trip" element={<CosmoTrip />} />
          <Route path="/lash-beauty/*" element={<LashBeauty />} />
        </Routes>
      </Suspense>
    </ErrorBoundary>
  )
}

export default App
