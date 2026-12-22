import icon1 from '../../assets/images/icon-1.svg';
import icon2 from '../../assets/images/icon-2.svg';
import icon3 from '../../assets/images/icon-3.svg';
import aboutService1 from '../../assets/images/about-service-1.svg';
import aboutService2 from '../../assets/images/about-service-2.svg';
import aboutService3 from '../../assets/images/about-service-3.svg';

export function Details() {
  return (
    <section className="flex flex-col gap-20 items-center px-5 py-20">
      <div className="flex flex-col gap-[30px] text-center">
        <h2 className="text-[30px] font-['Poppins',sans-serif] font-semibold max-[884px]:max-w-[458px] max-[480px]:max-w-[360px] max-[480px]:text-[25px]">Lorem Ipsum is simply dummy text of the printing.</h2>
        <p className="font-['Poppins',sans-serif] text-base text-[#969696] max-w-[665px] w-full mx-auto max-[884px]:max-w-[450px] max-[480px]:max-w-[360px]">Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's</p>
      </div>
      <div className="flex items-center gap-[60px] w-full max-w-[1200px] mx-auto max-[884px]:flex-col max-[884px]:text-center">
        <div className="flex flex-col gap-10 flex-1">
          <div className="flex gap-[25px] items-center max-[884px]:justify-center max-[480px]:max-w-[300px] max-[480px]:mx-auto max-[480px]:flex-col">
            <img src={icon1} alt="ilustração de rosto feliz" />
            <div>
              <span className="text-[18px] font-medium font-['Poppins',sans-serif]">Lorem Ipsum is simply dummy text</span>
              <p className="text-sm font-['Poppins',sans-serif] text-[#969696]">Lorem Ipsum is simply dummy text</p>
            </div>
          </div>
          <h3 className="text-[25px] font-['Poppins',sans-serif] font-semibold max-w-[420px]"><span className="text-[#1090CB]">Lorem Ipsum</span> is simply dummy text of the printing.</h3>
          <p className="text-[#5C5C5C] font-['Poppins',sans-serif] leading-[27px] max-w-[445px]">KODEX TECHNOLOGY (PVT) LTD is a team of experienced mobile and web applications and website builders measuring dozens of completed projects. We build and develop mobile applications for several top platforms, including Android & IOS.</p>
        </div>
        <div>
          <img src={aboutService1} alt="Ilustração de celular" />
        </div>
      </div>
      <div className="flex items-center gap-[60px] w-full max-w-[1200px] mx-auto max-[884px]:flex-col max-[884px]:text-center flex-row-reverse">
        <div className="flex flex-col gap-10 flex-1">
          <div className="flex gap-[25px] items-center max-[884px]:justify-center max-[480px]:max-w-[300px] max-[480px]:mx-auto max-[480px]:flex-col">
            <img src={icon2} alt="ilustração de rosto feliz" />
            <div>
              <span className="text-[18px] font-medium font-['Poppins',sans-serif]">Lorem Ipsum is simply dummy text</span>
              <p className="text-sm font-['Poppins',sans-serif] text-[#969696]">Lorem Ipsum is simply dummy text of the printing.</p>
            </div>
          </div>
          <h3 className="text-[25px] font-['Poppins',sans-serif] font-semibold max-w-[420px]"><span className="text-[#1090CB]">Lorem Ipsum</span> is simply dummy text of the printing.</h3>
          <p className="text-[#5C5C5C] font-['Poppins',sans-serif] leading-[27px] max-w-[445px]">KODEX TECHNOLOGY (PVT) LTD is a team of experienced mobile and web applications and website builders measuring dozens of completed projects. We build and develop mobile applications for several top platforms, including Android & IOS.</p>
        </div>
        <div>
          <img src={aboutService2} alt="Ilustração de celular" />
        </div>
      </div>
      <div className="flex items-center gap-[60px] w-full max-w-[1200px] mx-auto max-[884px]:flex-col max-[884px]:text-center">
        <div className="flex flex-col gap-10 flex-1">
          <div className="flex gap-[25px] items-center max-[884px]:justify-center max-[480px]:max-w-[300px] max-[480px]:mx-auto max-[480px]:flex-col">
            <img src={icon3} alt="ilustração de rosto feliz" />
            <div>
              <span className="text-[18px] font-medium font-['Poppins',sans-serif]">Lorem Ipsum is simply dummy text</span>
              <p className="text-sm font-['Poppins',sans-serif] text-[#969696]">Lorem Ipsum is simply dummy text</p>
            </div>
          </div>
          <h3 className="text-[25px] font-['Poppins',sans-serif] font-semibold max-w-[420px]"><span className="text-[#1090CB]">Lorem Ipsum</span> is simply dummy text of the printing.</h3>
          <p className="text-[#5C5C5C] font-['Poppins',sans-serif] leading-[27px] max-w-[445px]">KODEX TECHNOLOGY (PVT) LTD is a team of experienced mobile and web applications and website builders measuring dozens of completed projects. We build and develop mobile applications for several top platforms, including Android & IOS.</p>
        </div>
        <div>
          <img src={aboutService3} alt="Ilustração de celular" />
        </div>
      </div>
    </section>
  );
}
