import { useEffect, useState } from 'react'
import { Card } from "../utils/card"
import './style.css'
import axios from "axios"

export const SectionProducts = () => {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [reloadKey, setReloadKey] = useState(0)

  useEffect(() => {
    let cancelled = false

    axios.get("https://fakestoreapi.com/products")
      .then(res => {
        if (!cancelled) setProducts(res.data)
      })
      .catch(() => {
        if (!cancelled) setError('Não foi possível carregar os produtos agora. Tente novamente em instantes.')
      })
      .finally(() => {
        if (!cancelled) setLoading(false)
      })

    return () => {
      cancelled = true
    }
  }, [reloadKey])

  const retry = () => {
    setLoading(true)
    setError('')
    setReloadKey((key) => key + 1)
  }

  return (
    <section className="senailivre-products-section">
      <h2 className="senailivre-products-title">
        Nossos <span>produtos</span>
      </h2>

      {loading && (
        <p className="senailivre-feedback" role="status">Carregando produtos...</p>
      )}

      {!loading && error && (
        <div className="senailivre-feedback senailivre-feedback-error" role="alert">
          <p>{error}</p>
          <button type="button" onClick={retry}>
            Tentar novamente
          </button>
        </div>
      )}

      {!loading && !error && (
        <div className="senailivre-products-grid">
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
    </section>
  )
}
