import illustration from '../../assets/images/Illustration.png';

export const Hero = () => {
  return (
    <section className="py-24 bg-[#F5F7FA]" id="home">
      <div className="max-w-[1200px] mx-auto px-5 flex items-center justify-between gap-10 max-[768px]:flex-col max-[768px]:text-center max-[768px]:gap-8">
        <div className="max-w-[600px] max-[768px]:max-w-full">
          <h1 className="text-[clamp(40px,5vw,64px)] mb-4 leading-[1.2] text-[#4D4D4D] font-semibold">Lessons and insights <br /> <span className="text-[#4CAF50]">from 8 years</span></h1>
          <p className="text-base mb-8 text-[#717171]">Where to grow your business as a photographer: site or social media?</p>
          <a href="#register" className="inline-block px-7 py-[14px] rounded-[4px] text-base font-medium cursor-pointer border-none text-center bg-[#4CAF50] text-white hover:bg-[#3e8e41]">Register</a>
        </div>
        <div>
          <img src={illustration} alt="Hero Illustration" className="max-w-full h-auto" />
        </div>
      </div>
    </section>
  );
};
