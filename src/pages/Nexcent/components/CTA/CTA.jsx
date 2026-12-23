export const CTA = () => {
  return (
    <section id="contato" className="py-20 bg-[#F5F7FA]">
      <div className="max-w-[1200px] mx-auto px-5 text-center max-w-[800px]">
        <h2 className="text-[clamp(32px,4vw,48px)] mb-10 text-[#4D4D4D] font-semibold leading-[1.2]">
          Pronto para elevar <br />o seu próximo projeto?
        </h2>
        <a
          href="#newsletter"
          className="inline-flex items-center gap-2 px-8 py-4 text-[18px] rounded-[4px] font-medium cursor-pointer border-none text-center bg-[#4CAF50] text-white hover:bg-[#3e8e41] transition-all duration-300 hover:gap-3"
        >
          Solicitar demonstração <span>→</span>
        </a>
      </div>
    </section>
  )
}
