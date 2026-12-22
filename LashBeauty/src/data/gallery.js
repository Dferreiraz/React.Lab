/* ============================================================
   Portfólio — dados separados do componente (data-driven).
   Para adicionar uma foto real: acrescente um objeto aqui.
   `illustrative: true` mantém o aviso de foto ilustrativa;
   troque para `false` quando for um registro real.
   ============================================================ */

import { images } from './images.js'

export const galleryCategories = [
  { id: 'todos', label: 'Todos' },
  { id: 'projetos', label: 'Projetos' },
  { id: 'portfolio', label: 'Portfólio' },
  { id: 'cases', label: 'Cases' },
]

export const galleryItems = [
  {
    id: 'projeto-01',
    src: images.portfolioDetalhe,
    alt: 'Detalhe de acabamento de um projeto do studio',
    label: 'Atendimento guiado',
    category: 'projetos',
    tall: false,
    illustrative: true,
  },
  {
    id: 'detalhe-01',
    src: images.portfolioDetalhe,
    alt: 'Detalhe técnico do acabamento',
    label: 'Detalhe de acabamento',
    category: 'projetos',
    tall: true,
    illustrative: true,
  },
  {
    id: 'portfolio-01',
    src: images.portfolioPerfil,
    alt: 'Registro de uma sessão completa',
    label: 'Sessão completa',
    category: 'portfolio',
    tall: false,
    illustrative: true,
  },
  {
    id: 'perfil-01',
    src: images.portfolioPerfil,
    alt: 'Registro em perfil de um atendimento',
    label: 'Registro em perfil',
    category: 'portfolio',
    tall: true,
    illustrative: true,
  },
  {
    id: 'case-01',
    src: images.portfolioCase,
    alt: 'Estudo de caso com registro do processo',
    label: 'Estudo de caso',
    category: 'cases',
    tall: false,
    illustrative: true,
  },
  {
    id: 'resultado-01',
    src: images.portfolioResultado,
    alt: 'Resultado final de um projeto',
    label: 'Resultado final',
    category: 'cases',
    tall: false,
    illustrative: true,
  },
  {
    id: 'retrato-01',
    src: images.portfolioCase,
    alt: 'Comparativo de antes e depois',
    label: 'Antes e depois',
    category: 'cases',
    tall: true,
    illustrative: true,
  },
  {
    id: 'acompanhamento-01',
    src: images.portfolioResultado,
    alt: 'Registro de acompanhamento pós-atendimento',
    label: 'Acompanhamento',
    category: 'projetos',
    tall: false,
    illustrative: true,
  },
]
