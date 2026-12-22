import logo from '../../assets/images/Logo.png';

export const Header = () => {
  return (
    <header className="bg-white py-5">
      <div className="max-w-[1200px] mx-auto px-5 flex justify-between items-center">
        <div>
          <img src={logo} alt="Nexcent Logo" />
        </div>
        <nav>
          <a href="#home" className="mx-[15px] text-[#263238] font-medium transition-all duration-300 hover:text-[#4CAF50]">Home</a>
          <a href="#service" className="mx-[15px] text-[#263238] font-medium transition-all duration-300 hover:text-[#4CAF50]">Service</a>
          <a href="#feature" className="mx-[15px] text-[#263238] font-medium transition-all duration-300 hover:text-[#4CAF50]">Feature</a>
          <a href="#product" className="mx-[15px] text-[#263238] font-medium transition-all duration-300 hover:text-[#4CAF50]">Product</a>
          <a href="#testimonial" className="mx-[15px] text-[#263238] font-medium transition-all duration-300 hover:text-[#4CAF50]">Testimonial</a>
          <a href="#faq" className="mx-[15px] text-[#263238] font-medium transition-all duration-300 hover:text-[#4CAF50]">FAQ</a>
        </nav>
        <div className="flex items-center gap-[10px]">
          <a href="#login" className="text-[#4CAF50] font-medium px-7 py-[14px]">Login</a>
          <a href="#signup" className="inline-block px-7 py-[14px] rounded-[4px] text-base font-medium cursor-pointer border-none text-center bg-[#4CAF50] text-white hover:bg-[#3e8e41]">Sign up</a>
        </div>
      </div>
    </header>
  );
};
