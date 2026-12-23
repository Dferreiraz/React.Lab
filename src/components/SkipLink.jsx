/**
 * Skip link acessível: fica oculto até receber foco por teclado.
 * `target` é o id do conteúdo principal daquele projeto.
 */
export default function SkipLink({ target }) {
  return (
    <a
      href={`#${target}`}
      className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[9999] focus:rounded focus:bg-white focus:px-4 focus:py-2 focus:text-black focus:shadow-lg"
    >
      Pular para o conteúdo principal
    </a>
  )
}
