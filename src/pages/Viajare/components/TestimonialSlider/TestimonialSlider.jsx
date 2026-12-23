import { useState, useEffect } from 'react'
import testimonials from '../../data/testimonials'

function TestimonialSlider() {
  const [currentTestimonial, setCurrentTestimonial] = useState(0)

  const nextTestimonial = () => {
    setCurrentTestimonial((prev) => (prev + 1) % testimonials.length)
  }

  const previousTestimonial = () => {
    setCurrentTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length)
  }

  // Auto-play
  useEffect(() => {
    const interval = setInterval(nextTestimonial, 6000)
    return () => clearInterval(interval)
  }, [])

  return (
    <section className="py-24 px-8 bg-[#f9f9f9]">
      <div className="max-w-[1000px] mx-auto">
        <div className="text-center mb-16">
          <p className="section-label">Depoimentos</p>
          <h2 className="section-title text-[1.5em] font-bold">O que nossos clientes dizem</h2>
        </div>
        <div className="relative overflow-hidden">
          <div
            className="flex transition-transform duration-500"
            style={{ transform: `translateX(-${currentTestimonial * 100}%)` }}
          >
            {testimonials.map((testimonial) => (
              <div key={testimonial.id} className="min-w-full p-8 text-center">
                <div className="text-[#ffc107] text-xl mb-6">★★★★★</div>
                <p className="font-vj-serif text-2xl leading-[1.8] text-[#1a1a1a] mb-8 italic">
                  {testimonial.message}
                </p>
                <p className="font-bold text-[1.125rem] text-[#1a1a1a] mb-1">
                  {testimonial.author}
                </p>
                <p className="text-[#777] text-[0.95rem]">{testimonial.location}</p>
              </div>
            ))}
          </div>
          <div className="flex justify-center gap-4 mt-8">
            <button
              className="w-[50px] h-[50px] rounded-full bg-white border-2 border-[#1a5f57] text-[#1a5f57] flex items-center justify-center text-xl transition-all duration-300 hover:bg-[#1a5f57] hover:text-white"
              onClick={previousTestimonial}
              aria-label="Depoimento anterior"
            >
              ‹
            </button>
            <button
              className="w-[50px] h-[50px] rounded-full bg-white border-2 border-[#1a5f57] text-[#1a5f57] flex items-center justify-center text-xl transition-all duration-300 hover:bg-[#1a5f57] hover:text-white"
              onClick={nextTestimonial}
              aria-label="Próximo depoimento"
            >
              ›
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

export default TestimonialSlider
