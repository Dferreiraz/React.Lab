import logoFooter from '../../assets/images/logo-footer.svg'
import iconFacebook from '../../assets/images/icon-facebook.svg'
import iconInstagram from '../../assets/images/icon-instagram.svg'
import iconTwitter from '../../assets/images/icon-twitter.svg'
import iconLinkedin from '../../assets/images/icon-linkedin.svg'

export function Footer() {
  return (
    <footer className="flex gap-[99px] justify-center px-5 py-[60px] flex-wrap max-[884px]:flex-col max-[884px]:py-10 max-[884px]:gap-10 max-[884px]:items-center">
      <div className="flex flex-col items-start gap-[15px] font-['Poppins',sans-serif] max-[884px]:items-center max-[884px]:text-center">
        <img src={logoFooter} alt="Logo footer" loading="lazy" />
        <p className="text-sm max-w-[268px] w-full text-[#515151]">
          Agência digital especializada em criar experiências que aproximam marcas e pessoas.
        </p>
        <p className="text-sm max-w-[268px] w-full text-[#515151]">@agencyweb</p>
      </div>
      <div className="flex flex-col items-start gap-[15px] font-['Poppins',sans-serif] max-[884px]:items-center max-[884px]:text-center">
        <h2 className="text-[18px] font-medium">About us</h2>
        <ul>
          <li>
            <a
              href="#sobre"
              className="no-underline text-[#515151] text-sm transition-all duration-300 hover:text-[#1090CB]"
            >
              Sobre nós
            </a>
          </li>
          <li>
            <a
              href="#servicos"
              className="no-underline text-[#515151] text-sm transition-all duration-300 hover:text-[#1090CB]"
            >
              Portfolio
            </a>
          </li>
          <li>
            <a
              href="#contato"
              className="no-underline text-[#515151] text-sm transition-all duration-300 hover:text-[#1090CB]"
            >
              Careers
            </a>
          </li>
          <li>
            <a
              href="#contato"
              className="no-underline text-[#515151] text-sm transition-all duration-300 hover:text-[#1090CB]"
            >
              Contact us
            </a>
          </li>
        </ul>
      </div>
      <div className="flex flex-col items-start gap-[15px] font-['Poppins',sans-serif] max-[884px]:items-center max-[884px]:text-center">
        <h2 className="text-[18px] font-medium">Contact us</h2>
        <ul>
          <li className="text-[#515151] text-sm">(11) 99434-3333</li>
          <li className="text-[#515151] text-sm">(11) 98923-2222</li>
          <li className="text-[#515151] text-sm">+908 89097 890</li>
        </ul>
      </div>
      <div className="flex gap-[15px] items-start max-[884px]:justify-center">
        <div className="flex items-center justify-center p-3 rounded-[30px] shadow-[0_4px_14px_0_rgba(0,0,0,0.15)] transition-all duration-300 cursor-pointer hover:bg-[#1090CB] hover:-translate-y-[10px]">
          <img src={iconFacebook} alt="Facebook" className="w-5 h-5" />
        </div>
        <div className="flex items-center justify-center p-3 rounded-[30px] shadow-[0_4px_14px_0_rgba(0,0,0,0.15)] transition-all duration-300 cursor-pointer hover:bg-[#1090CB] hover:-translate-y-[10px]">
          <img src={iconInstagram} alt="Instagram" className="w-5 h-5" />
        </div>
        <div className="flex items-center justify-center p-3 rounded-[30px] shadow-[0_4px_14px_0_rgba(0,0,0,0.15)] transition-all duration-300 cursor-pointer hover:bg-[#1090CB] hover:-translate-y-[10px]">
          <img src={iconTwitter} alt="Twitter" className="w-5 h-5" />
        </div>
        <div className="flex items-center justify-center p-3 rounded-[30px] shadow-[0_4px_14px_0_rgba(0,0,0,0.15)] transition-all duration-300 cursor-pointer hover:bg-[#1090CB] hover:-translate-y-[10px]">
          <img src={iconLinkedin} alt="LinkedIn" className="w-5 h-5" />
        </div>
      </div>
    </footer>
  )
}
