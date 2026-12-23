import { useEffect, useState } from 'react'
import { Card } from '../utils/card'
import axios from 'axios'

export const SectionProducts = () => {
  const [products, setProducts] = useState([])
  const [status, setStatus] = useState('loading') // loading | success | error
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    let active = true
    axios
      .get('https://fakestoreapi.com/products', { timeout: 10000 })
      .then((res) => {
        if (!active) return
        setProducts(res.data)
        setStatus('success')
      })
      .catch(() => {
        if (active) setStatus('error')
      })
    return () => {
      active = false
    }
  }, [attempt])

  return (
    <section className="flex flex-col items-center gap-10 bg-[#1A1A1A] px-5 py-[60px] max-[768px]:py-10 max-[768px]:px-[15px] max-[768px]:gap-[30px]">
      <h2 className="text-[35px] text-white text-center m-0 max-[768px]:text-[28px] font-['Segoe_UI',Tahoma,Geneva,Verdana,sans-serif]">
        Nossos <span className="text-[#e30613]">produtos</span>
      </h2>

      <div className="w-full max-w-[1200px]" aria-live="polite">
        {status === 'loading' && (
          <p className="text-center text-white/80 text-lg font-['Segoe_UI',Tahoma,Geneva,Verdana,sans-serif]">
            Carregando produtos…
          </p>
        )}

        {status === 'error' && (
          <div className="flex flex-col items-center gap-4 text-center text-white">
            <p className="m-0 text-lg font-['Segoe_UI',Tahoma,Geneva,Verdana,sans-serif]">
              Não foi possível carregar os produtos. Verifique sua conexão e tente novamente.
            </p>
            <button
              type="button"
              onClick={() => {
                setStatus('loading')
                setAttempt((a) => a + 1)
              }}
              className="rounded-[10px] bg-[#e30613] px-6 py-3 font-semibold text-white transition-colors hover:bg-[#b30510]"
            >
              Tentar novamente
            </button>
          </div>
        )}

        {status === 'success' && products.length === 0 && (
          <p className="text-center text-white/80 text-lg font-['Segoe_UI',Tahoma,Geneva,Verdana,sans-serif]">
            Nenhum produto disponível no momento.
          </p>
        )}

        {status === 'success' && products.length > 0 && (
          <div className="grid grid-cols-[repeat(auto-fit,minmax(250px,1fr))] justify-center gap-[25px] w-full max-[768px]:grid-cols-[repeat(auto-fit,minmax(200px,1fr))] max-[768px]:gap-5">
            {products.map((product) => (
              <Card
                key={product.id}
                image={product.image}
                descimage={product.title}
                title={product.title}
                price={product.price}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
