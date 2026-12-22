import { useEffect, useState } from 'react'
import { Card } from "../utils/card"
import axios from "axios"

export const SectionProducts = () => {
  const [products, setProducts] = useState([])

  useEffect(() => {
    axios.get("https://fakestoreapi.com/products")
      .then(res => {
        setProducts(res.data)
      })
      .catch(err => console.error("Erro ao buscar produtos:", err))
  }, [])

  return (
    <section className="flex flex-col items-center gap-10 bg-[#1A1A1A] px-5 py-[60px] max-[768px]:py-10 max-[768px]:px-[15px] max-[768px]:gap-[30px]">
      <h2 className="text-[35px] text-white text-center m-0 max-[768px]:text-[28px] font-['Segoe_UI',Tahoma,Geneva,Verdana,sans-serif]">
        Nossos <span className="text-[#e30613]">produtos</span>
      </h2>

      <div className="grid grid-cols-[repeat(auto-fit,minmax(250px,1fr))] justify-center gap-[25px] w-full max-w-[1200px] max-[768px]:grid-cols-[repeat(auto-fit,minmax(200px,1fr))] max-[768px]:gap-5">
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
    </section>
  )
}
