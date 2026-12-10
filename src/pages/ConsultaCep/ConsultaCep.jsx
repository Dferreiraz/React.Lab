import Card from './components/Card/index.jsx'
import BackToHub from '../../components/BackToHub/BackToHub.jsx'
import './consultacep-global.css'

function ConsultaCep() {
  return (
    <>
      <div className="consultacep-app">
        <Card />
      </div>
      <BackToHub />
    </>
  )
}

export default ConsultaCep
