import axios from 'axios'
import { useState } from 'react'
import './style.css'

const EMPTY_ADDRESS = {
  logradouro: '',
  bairro: '',
  regiao: '',
  estado: '',
}

const formatCep = (value) => {
  const digits = value.replace(/\D/g, '').slice(0, 8)
  return digits.length > 5 ? `${digits.slice(0, 5)}-${digits.slice(5)}` : digits
}

const Card = () => {
  const [cep, setCep] = useState('')
  const [dados, setDados] = useState(EMPTY_ADDRESS)
  const [loading, setLoading] = useState(false)
  const [erro, setErro] = useState('')

  const buscarCEP = async (event) => {
    event.preventDefault()
    const cepLimpo = cep.replace(/\D/g, '')

    if (cepLimpo.length !== 8) {
      setErro('Digite um CEP válido com 8 dígitos.')
      setDados(EMPTY_ADDRESS)
      return
    }

    setLoading(true)
    setErro('')

    try {
      const { data } = await axios.get(`https://viacep.com.br/ws/${cepLimpo}/json/`)

      if (data.erro) {
        setErro('CEP não encontrado.')
        setDados(EMPTY_ADDRESS)
        return
      }

      setDados({
        logradouro: data.logradouro || '—',
        bairro: data.bairro || '—',
        regiao: `${data.localidade} - ${data.uf}`,
        estado: data.uf,
      })
    } catch {
      setErro('Não foi possível consultar o CEP. Verifique sua conexão e tente novamente.')
      setDados(EMPTY_ADDRESS)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="consultacep-container">
      <h1>🔍 Consulta de CEP</h1>
      <form onSubmit={buscarCEP}>
        <input
          type="text"
          id="input_cep"
          placeholder="Digite o CEP (ex: 01001-000)"
          maxLength="9"
          inputMode="numeric"
          autoComplete="postal-code"
          aria-label="CEP"
          required
          value={cep}
          onChange={(event) => setCep(formatCep(event.target.value))}
        />
        <button type="submit" id="btn-cep" disabled={loading}>
          {loading ? 'Buscando...' : 'Buscar'}
        </button>
      </form>

      {erro && <p className="mensagem-erro" role="alert">{erro}</p>}

      <div className="resultado" id="resultado" aria-live="polite">
        <p><strong>Logradouro:</strong> <span>{dados.logradouro}</span></p>
        <p><strong>Bairro:</strong> <span>{dados.bairro}</span></p>
        <p><strong>Região:</strong> <span>{dados.regiao}</span></p>
        <p><strong>Estado:</strong> <span>{dados.estado}</span></p>
      </div>
    </div>
  )
}

export default Card
