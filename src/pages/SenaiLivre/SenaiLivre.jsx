import { Header } from "./components/header/index.jsx"
import { Main } from './components/Main/index.jsx'
import { SectionProducts } from "./components/sectionProducts/index.jsx"
import { Footer } from "./components/footer/index.jsx"

function SenaiLivre() {
  return (
    <div className="w-full min-h-screen font-['Segoe_UI',Tahoma,Geneva,Verdana,sans-serif] bg-white text-[#333]">
      <Header />
      <Main />
      <SectionProducts />
      <Footer />
    </div>
  )
}

export default SenaiLivre
