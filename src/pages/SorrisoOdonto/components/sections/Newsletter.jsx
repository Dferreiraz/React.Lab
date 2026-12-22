import React from 'react';
import { Button } from '../common/Button';
import { Send } from 'lucide-react';

export function Newsletter() {
  return (
    <section className="bg-[#F1F5F9] py-12 border-b border-[#E2E8F0]" id="contato">
      <div className="max-w-[1200px] mx-auto px-4 md:px-8 w-full flex flex-col items-center text-center min-[992px]:flex-row min-[992px]:justify-between min-[992px]:text-left">
        <h3 className="text-2xl mb-6 text-[#0F172A] max-w-[400px] min-[992px]:mb-0 font-so-heading font-semibold leading-[1.2]">Receba novidades e dicas de saúde bucal</h3>
        <form className="flex flex-col w-full max-w-[700px] gap-4 min-[576px]:flex-row" onSubmit={(e) => e.preventDefault()}>
          <div className="flex-1">
            <input type="text" placeholder="Seu nome completo" className="w-full px-4 py-3 border border-[#E2E8F0] rounded-lg font-so-body transition-all duration-150 outline-none bg-white focus:border-[#1D4ED8] focus:shadow-[0_0_0_3px_rgba(29,78,216,0.1)]" required />
          </div>
          <div className="flex-1">
            <input type="email" placeholder="Digite seu e-mail" className="w-full px-4 py-3 border border-[#E2E8F0] rounded-lg font-so-body transition-all duration-150 outline-none bg-white focus:border-[#1D4ED8] focus:shadow-[0_0_0_3px_rgba(29,78,216,0.1)]" required />
          </div>
          <Button variant="primary" size="lg" className="shrink-0" type="submit">
            Inscrever-se <Send size={18} />
          </Button>
        </form>
      </div>
    </section>
  );
}
