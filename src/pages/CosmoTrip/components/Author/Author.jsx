function Author() {
  return (
    <footer className="flex justify-center items-center px-5 py-6 bg-ct-black border-t border-ct-d-gray mt-10">
      <a
        href="https://github.com/dferreiraz"
        target="_blank"
        rel="noopener noreferrer"
        className="text-ct-gray font-ct-body text-sm no-underline transition-all duration-300 inline-flex items-center gap-1.5 hover:text-ct-pink hover:-translate-y-0.5 before:content-['</>'] before:font-ct-title before:text-xs before:text-ct-d-gray before:transition-colors before:duration-300 hover:before:text-ct-pink"
      >
        Desenvolvido por Davi Ferreira
      </a>
    </footer>
  );
}

export default Author;
