import axios from 'axios'
import { useState } from 'react'
import { Search } from 'lucide-react'

const Card = () => {
  const [cep, setCep] = useState('')
  const [dados, setDados] = useState({
    logradouro: '',
    bairro: '',
    regiao: '',
    estado: '',
  })

  const buscarCEP = (event) => {
    event.preventDefault() // Previne o recarregamento da página

    axios
      .get(`https://viacep.com.br/ws/${cep}/json/`)
      .then((res) => {
        // A ViaCEP retorna { "erro": true } se o CEP não existir
        if (res.data.erro) {
          setDados({
            logradouro: 'CEP não encontrado',
            bairro: 'CEP não encontrado',
            regiao: 'CEP não encontrado',
            estado: 'CEP não encontrado',
          })
        } else {
          setDados({
            logradouro: res.data.logradouro,
            bairro: res.data.bairro,
            regiao: `${res.data.localidade} - ${res.data.uf}`,
            estado: res.data.uf,
          })
        }
      })
      .catch(() => {
        setDados({
          logradouro: 'Erro na busca',
          bairro: 'Erro na busca',
          regiao: 'Erro na busca',
          estado: 'Erro na busca',
        })
      })
  }

  return (
    <div className="bg-black/30 p-[30px] rounded-2xl shadow-[0_0_25px_rgba(0,0,0,0.3)] w-[90%] max-w-[400px] text-center">
      <h1 className="mb-5 flex items-center justify-center gap-2 text-[1.8rem] font-bold">
        <Search size={28} aria-hidden="true" /> Consulta de CEP
      </h1>
      <form onSubmit={buscarCEP} className="flex flex-col gap-3">
        <label htmlFor="input_cep" className="sr-only">
          Digite o CEP
        </label>
        <input
          type="text"
          id="input_cep"
          placeholder="Digite o CEP (ex: 01001000)"
          maxLength="9"
          required
          value={cep}
          onChange={(e) => setCep(e.target.value)}
          className="p-3 border-0 rounded-lg text-base outline-none"
        />
        <button
          type="submit"
          id="btn-cep"
          className="p-3 border-0 rounded-lg bg-white text-[#11998e] font-bold cursor-pointer transition-all duration-300 hover:bg-[#e0e0e0]"
        >
          Buscar
        </button>
      </form>
      <div className="mt-[25px] text-left" id="resultado">
        <p className="my-2">
          <strong>Logradouro:</strong> <span>{dados.logradouro}</span>
        </p>
        <p className="my-2">
          <strong>Bairro:</strong> <span>{dados.bairro}</span>
        </p>
        <p className="my-2">
          <strong>Região:</strong> <span>{dados.regiao}</span>
        </p>
        <p className="my-2">
          <strong>Estado:</strong> <span>{dados.estado}</span>
        </p>
      </div>
    </div>
  )
}

export default Card
