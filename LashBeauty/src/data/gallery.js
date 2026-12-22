/* ============================================================
   Portfólio — dados separados do componente (data-driven).
   Para adicionar uma foto real: acrescente um objeto aqui.
   `illustrative: true` mantém o aviso de foto ilustrativa;
   troque para `false` quando for um registro real do trabalho.
   As URLs vivem em data/images.js.
   ============================================================ */

import { images } from './images.js'

export const galleryCategories = [
  { id: 'todos', label: 'Todos' },
  { id: 'fio-a-fio', label: 'Fio a Fio' },
  { id: 'volume-brasileiro', label: 'Volume Brasileiro' },
  { id: 'volume-russo', label: 'Volume Russo' },
  { id: 'manutencao', label: 'Manutenção' },
]

export const galleryItems = [
  {
    id: 'fio-01',
    src: images.servicoFioAFio,
    alt: 'Extensão de cílios fio a fio com efeito natural',
    label: 'Clássico natural',
    category: 'fio-a-fio',
    tall: false,
    illustrative: true,
  },
  {
    id: 'detalhe-01',
    src: images.galeriaDetalhe,
    alt: 'Detalhe da raiz dos cílios com isolamento fio a fio',
    label: 'Isolamento na raiz',
    category: 'fio-a-fio',
    tall: true,
    illustrative: true,
  },
  {
    id: 'vb-01',
    src: images.servicoVolumeBrasileiro,
    alt: 'Volume brasileiro com leques leves e acabamento solto',
    label: 'Leques leves',
    category: 'volume-brasileiro',
    tall: false,
    illustrative: true,
  },
  {
    id: 'perfil-01',
    src: images.galeriaPerfil,
    alt: 'Perfil com curvatura dos cílios em evidência',
    label: 'Curvatura em perfil',
    category: 'volume-brasileiro',
    tall: true,
    illustrative: true,
  },
  {
    id: 'vr-01',
    src: images.servicoVolumeRusso,
    alt: 'Volume russo com leques densos e efeito glam',
    label: 'Efeito glam',
    category: 'volume-russo',
    tall: false,
    illustrative: true,
  },
  {
    id: 'glamour-01',
    src: images.galeriaGlamour,
    alt: 'Olhar para cima destacando cílios volumosos',
    label: 'Densidade e curva',
    category: 'volume-russo',
    tall: false,
    illustrative: true,
  },
  {
    id: 'retrato-01',
    src: images.galeriaRetrato,
    alt: 'Retrato de cliente com olhar realçado pelas extensões',
    label: 'Harmonia com o rosto',
    category: 'volume-russo',
    tall: true,
    illustrative: true,
  },
  {
    id: 'manut-01',
    src: images.servicoManutencao,
    alt: 'Escovinha alinhando os fios durante a manutenção',
    label: 'Alinhamento na manutenção',
    category: 'manutencao',
    tall: false,
    illustrative: true,
  },
]
