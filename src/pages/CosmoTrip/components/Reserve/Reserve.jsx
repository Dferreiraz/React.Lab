const Reserve = () => {
  return (
    <section id="reserva" className="flex flex-col items-center gap-5 px-5 py-[60px] text-center">
      <span className="flex gap-2 px-3 py-2.5 text-ct-pink border border-ct-d-gray rounded-[10px] font-ct-title font-bold text-sm">
        Reserve
      </span>
      <h2 className="text-white font-ct-title text-[45px] max-[768px]:text-[32px]">
        Pronto para decolar?
      </h2>
      <p className="text-ct-gray text-[18px] max-w-[572px]">
        Escolha o destino da sua próxima viagem e garanta seu lugar na próxima partida.
      </p>
      <div className="flex gap-5 flex-wrap justify-center">
        <a
          href="#destinos"
          className="bg-ct-pink text-ct-black rounded-[10px] px-6 py-3.5 no-underline font-ct-body text-[18px] font-bold transition-all duration-300 hover:bg-[#a10073] hover:text-white"
        >
          Escolher destino
        </a>
        <a
          href="#faq"
          className="flex items-center gap-1.5 no-underline font-ct-body text-white border-[1.5px] border-ct-d-gray rounded-[10px] px-6 py-3.5 text-base transition-all duration-500 hover:bg-ct-d-gray"
        >
          Tirar dúvidas
        </a>
      </div>
    </section>
  )
}

export default Reserve
