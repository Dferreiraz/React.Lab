export function Contact() {
  return (
    <section
      id="contato"
      className="bg-[#1090CB1a] flex flex-col gap-20 items-center px-5 py-[140px] max-[884px]:py-20 max-[480px]:py-[60px] max-[480px]:gap-10"
    >
      <h2 className="font-['Poppins',sans-serif] font-semibold text-[30px] max-w-[470px] w-full text-center max-[480px]:text-[25px]">
        Vamos conversar sobre o seu próximo projeto?
      </h2>
      <form className="flex gap-[14px] flex-wrap justify-center max-[884px]:flex-col max-[884px]:items-center">
        <label htmlFor="agency-email" className="sr-only">
          Seu e-mail
        </label>
        <input
          id="agency-email"
          type="email"
          placeholder="Digite seu e-mail"
          className="font-['Poppins',sans-serif] px-[35px] py-5 rounded-[10px] w-[532px] max-w-full shadow-[0_4px_84px_0_rgba(0,0,0,0.07)] border-none outline-none max-[884px]:w-full max-[884px]:max-w-[532px]"
        />
        <button
          type="submit"
          className="bg-black px-10 py-5 rounded-[10px] text-white font-['Poppins',sans-serif] uppercase font-bold cursor-pointer transition-all duration-300 hover:bg-[#333] max-[884px]:w-full max-[884px]:max-w-[532px]"
        >
          Inscrever
        </button>
      </form>
    </section>
  )
}
