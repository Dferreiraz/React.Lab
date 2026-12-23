import illustrationMain from '../../assets/images/illustration-main.svg'

export function Main() {
  return (
    <main id="inicio" tabIndex={-1}>
      <div className="flex flex-col items-center text-center px-[5%] py-[60px] bg-white">
        <h1 className="text-[35px] font-semibold text-black mb-5 max-w-[800px]">
          Experienced <span className="text-[#1090CB]">mobile and web</span> applications and
          website builders measuring.
        </h1>
        <p className="text-base text-[#5C5C5C] mb-10 max-w-[700px]">
          KODEX TECHNOLOGY (PVT) LTD is a team of experienced mobile and web applications and
          website builders measuring dozens of completed projects. We build and develop mobile
          applications for several top platforms, including Android & IOS.{' '}
        </p>
        <div className="flex gap-5">
          <a
            href="#contato"
            className="px-10 py-3 rounded-[10px] font-bold font-['Poppins',sans-serif] transition-all duration-300 bg-[#1090CB] text-white hover:bg-[#005e89]"
          >
            Contact us
          </a>
          <a
            href="#servicos"
            className="px-10 py-3 rounded-[10px] font-bold font-['Poppins',sans-serif] transition-all duration-300 bg-white text-[#1090CB] border border-[#1090CB] hover:bg-[#1090CB1a]"
          >
            View more
          </a>
        </div>
      </div>

      <div>
        <img
          src={illustrationMain}
          className="block mx-auto max-w-full h-auto"
          alt="ilustração 3d de um homem barbudo sentado em uma cadeira mexendo no notebook"
        />
      </div>
    </main>
  )
}
