import { Link } from 'react-router-dom'
import './BackToHub.css'

function BackToHub() {
  return (
    <Link to="/" className="back-to-hub" aria-label="Voltar ao React.Lab">
      <span className="back-to-hub-arrow" aria-hidden="true">←</span>
      Voltar ao React.Lab
    </Link>
  )
}

export default BackToHub
