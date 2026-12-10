/* ============================================================
   Serviços da Lash Beauty Studio — conteúdo guiado pelo briefing.
   Sem preços inventados: todos usam "Consultar valor".
   As imagens são ilustrativas (placeholders) até a marca
   enviar as fotos reais — elas vivem em data/images.js.
   ============================================================ */

import { images } from './images.js'

export const services = [
  {
    id: 1,
    slug: 'fio-a-fio',
    name: 'Fio a Fio',
    technique: 'Técnica clássica',
    short: 'Um fio aplicado sobre cada fio natural: definição delicada com resultado leve.',
    description:
      'A técnica clássica da extensão de cílios. Um fio sintético é aplicado sobre cada fio natural, respeitando o ciclo e a espessura dos seus cílios. O resultado é um olhar definido, elegante e com aparência de "nasci assim".',
    indications: [
      'Quem busca um efeito natural para o dia a dia',
      'Primeira experiência com extensão de cílios',
      'Valorizar o olhar sem transformar a fisionomia',
    ],
    image: images.servicoFioAFio,
    alt: 'Olho com extensão de cílios fio a fio em efeito natural',
  },
  {
    id: 2,
    slug: 'volume-brasileiro',
    name: 'Volume Brasileiro',
    technique: 'Leques leves',
    short: 'Volume na medida: fios em leques leves que preenchem sem pesar no olhar.',
    description:
      'Leques finos e leves são montados fio a fio para criar volume com movimento e leveza. É o equilíbrio entre o natural e o marcante — cílios mais cheios, com caimento solto e sofisticado.',
    indications: [
      'Quem quer mais presença sem efeito dramático',
      'Cílios naturais finos ou com falhas',
      'Um meio-termo elegante entre clássico e russo',
    ],
    image: images.servicoVolumeBrasileiro,
    alt: 'Olho com extensão de cílios volume brasileiro em leques leves',
  },
  {
    id: 3,
    slug: 'volume-russo',
    name: 'Volume Russo',
    technique: 'Leques densos',
    short: 'Leques densos e simétricos para um olhar intenso, com efeito glam.',
    description:
      'A técnica de maior impacto: leques com vários fios são aplicados sobre cada fio natural, criando densidade e profundidade. O desenho é personalizado para o formato do olho, mantendo harmonia com o rosto.',
    indications: [
      'Quem ama um olhar marcante e glamuroso',
      'Eventos, fotos e ocasiões especiais',
      'Corrigir assimetrias com desenho estratégico',
    ],
    image: images.servicoVolumeRusso,
    alt: 'Olho com extensão de cílios volume russo em efeito dramático',
  },
  {
    id: 4,
    slug: 'manutencao',
    name: 'Manutenção',
    technique: 'Retoque periódico',
    short: 'Reposição dos fios que caíram com o ciclo natural, mantendo o resultado.',
    description:
      'Nossos cílios naturais têm um ciclo de queda e renovação — e a extensão acompanha esse ritmo. A manutenção repõe os fios que se despediram e realinha o desenho, devolvendo o aspecto de aplicação recém-feita.',
    indications: [
      'Manter o volume e o desenho sempre em dia',
      'Quem já usa extensão e quer continuidade',
      'Preservar a saúde dos fios naturais',
    ],
    image: images.servicoManutencao,
    alt: 'Escovinha penteando extensão de cílios durante manutenção',
  },
]
