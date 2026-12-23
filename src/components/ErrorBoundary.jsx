import { Component } from 'react'

/**
 * Captura erros de renderização das rotas lazy e mostra um fallback
 * amigável em vez de deixar a tela em branco.
 */
class ErrorBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false }
    this.handleRetry = this.handleRetry.bind(this)
  }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  componentDidCatch(error, info) {
    console.error('Erro ao carregar a página:', error, info)
  }

  handleRetry() {
    this.setState({ hasError: false })
    window.location.reload()
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4 px-6 text-center">
          <h2 className="text-2xl font-bold text-[#f8fafc]">
            Não foi possível carregar esta página.
          </h2>
          <p className="max-w-md text-[#94a3b8]">
            Ocorreu um erro inesperado. Tente recarregar ou voltar para o início.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={this.handleRetry}
              className="rounded-md bg-[#8b5cf6] px-5 py-2.5 font-semibold text-white"
            >
              Recarregar
            </button>
            <a
              href="/"
              className="rounded-md border border-[#334155] px-5 py-2.5 font-semibold text-[#e2e8f0] no-underline"
            >
              Voltar ao início
            </a>
          </div>
        </div>
      )
    }
    return this.props.children
  }
}

export default ErrorBoundary
