import React, { useState, useEffect } from 'react';
import { Button } from '../common/Button';

export function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 w-full z-[100] transition-all duration-300 ${
        scrolled
          ? 'bg-white/90 backdrop-blur-[10px] shadow-sm py-3'
          : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-[1200px] mx-auto px-4 md:px-8 w-full flex items-center justify-between">
        <div className="flex items-center gap-2 font-bold font-so-heading text-2xl text-[#1D4ED8]">
          <div className="w-8 h-8 bg-[#0D9488] rounded-full inline-flex items-center justify-center"></div>
          <span>Sorriso Odonto</span>
        </div>

        <nav className="hidden min-[992px]:flex gap-6">
          <a href="#inicio" className="font-medium text-[#0F172A] transition-colors duration-150 relative text-[0.95rem] hover:text-[#1D4ED8] after:content-[''] after:absolute after:-bottom-1 after:left-0 after:w-0 after:h-0.5 after:bg-[#0D9488] after:transition-[width] after:duration-300 hover:after:w-full">Início</a>
          <a href="#sobre" className="font-medium text-[#0F172A] transition-colors duration-150 relative text-[0.95rem] hover:text-[#1D4ED8] after:content-[''] after:absolute after:-bottom-1 after:left-0 after:w-0 after:h-0.5 after:bg-[#0D9488] after:transition-[width] after:duration-300 hover:after:w-full">Sobre</a>
          <a href="#servicos" className="font-medium text-[#0F172A] transition-colors duration-150 relative text-[0.95rem] hover:text-[#1D4ED8] after:content-[''] after:absolute after:-bottom-1 after:left-0 after:w-0 after:h-0.5 after:bg-[#0D9488] after:transition-[width] after:duration-300 hover:after:w-full">Serviços</a>
          <a href="#depoimentos" className="font-medium text-[#0F172A] transition-colors duration-150 relative text-[0.95rem] hover:text-[#1D4ED8] after:content-[''] after:absolute after:-bottom-1 after:left-0 after:w-0 after:h-0.5 after:bg-[#0D9488] after:transition-[width] after:duration-300 hover:after:w-full">Depoimentos</a>
          <a href="#contato" className="font-medium text-[#0F172A] transition-colors duration-150 relative text-[0.95rem] hover:text-[#1D4ED8] after:content-[''] after:absolute after:-bottom-1 after:left-0 after:w-0 after:h-0.5 after:bg-[#0D9488] after:transition-[width] after:duration-300 hover:after:w-full">Contato</a>
        </nav>

        <div>
          <Button variant="primary">Agende sua Consulta</Button>
        </div>
      </div>
    </header>
  );
}
