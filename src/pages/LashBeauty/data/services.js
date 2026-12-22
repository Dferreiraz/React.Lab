/* ============================================================
   Serviços do Studio — estrutura data-driven.
   Sem preços inventados: todos usam "Consultar valor".
   ============================================================ */

import { images } from './images.js'

export const services = [
  {
    id: 1,
    slug: 'consultoria',
    name: 'Consultoria',
    technique: 'Diagnóstico inicial',
    short: 'Uma conversa estruturada para entender sua necessidade e desenhar o caminho certo.',
    description:
      'O ponto de partida de qualquer projeto. Analisamos seu cenário, ouvimos o que você precisa e organizamos as prioridades em um plano claro, com recomendações objetivas e próximos passos definidos.',
    indications: [
      'Quem busca uma direção antes de contratar',
      'Primeira experiência com o studio',
      'Clareza sobre escopo, prazos e investimento',
    ],
    image: images.consultoria,
    alt: 'Sessão de consultoria com apresentação de materiais',
  },
  {
    id: 2,
    slug: 'atendimento-personalizado',
    name: 'Atendimento Personalizado',
    technique: 'Sob medida',
    short: 'Um atendimento dedicado, ajustado ao seu perfil e ao seu ritmo.',
    description:
      'Cada pessoa tem um contexto diferente. Por isso o atendimento é construído caso a caso: escopo flexível, acompanhamento próximo e decisões alinhadas entre você e a equipe do studio, do início ao fim.',
    indications: [
      'Quem valoriza atenção individual',
      'Demandas com detalhes específicos',
      'Acompanhamento próximo em cada etapa',
    ],
    image: images.atendimento,
    alt: 'Atendimento personalizado em ambiente reservado',
  },
  {
    id: 3,
    slug: 'sessao-premium',
    name: 'Sessão Premium',
    technique: 'Experiência completa',
    short: 'Uma sessão ampliada, com mais tempo, acabamento detalhado e extras.',
    description:
      'Para quem quer ir além do essencial. A sessão premium inclui tempo estendido, refinamento dos detalhes e uma camada extra de acompanhamento — pensada para entregar um resultado mais completo e memorável.',
    indications: [
      'Ocasiões especiais e projetos de maior escopo',
      'Quem quer o melhor acabamento possível',
      'Quem prefere resolver tudo em um único encontro',
    ],
    image: images.premium,
    alt: 'Sessão premium com acabamento detalhado',
  },
  {
    id: 4,
    slug: 'pacote-completo',
    name: 'Pacote Completo',
    technique: 'Combinação de serviços',
    short: 'A combinação de serviços organizada em um pacote único e econômico.',
    description:
      'Reúne consultoria, atendimento e sessões em um fluxo contínuo, com valores combinados e agenda reservada. Ideal para quem já sabe o que quer e prefere percorrer todas as etapas com uma única contratação.',
    indications: [
      'Projetos que passam por várias etapas',
      'Quem busca continuidade e economia',
      'Planejamento de longo prazo',
    ],
    image: images.pacote,
    alt: 'Pacote completo com múltiplos serviços organizados',
  },
]
