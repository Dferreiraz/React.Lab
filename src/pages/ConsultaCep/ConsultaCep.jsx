import Card from './components/Card/index.jsx'
import SkipLink from '../../components/SkipLink'

function ConsultaCep() {
  return (
    <div
      id="conteudo-consulta"
      tabIndex={-1}
      className="min-h-screen w-full flex justify-center items-center text-white bg-[linear-gradient(135deg,#38ef7d,#11998e)] font-['Segoe_UI',Tahoma,Geneva,Verdana,sans-serif]"
    >
      <SkipLink target="conteudo-consulta" />
      <Card />
    </div>
  )
}

export default ConsultaCep
