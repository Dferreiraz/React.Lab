import pacote1 from '../assets/pacote-1.webp'
import pacote2 from '../assets/pacote-2.webp'
import pacote3 from '../assets/pacote-3.webp'

const packages = [
  {
    id: 1,
    title: 'Paraíso Nordestino',
    destination: 'Brasil',
    duration: '7 dias',
    price: 'R$ 3.490',
    badge: 'Mais Popular',
    image: pacote1,
    shortDescription:
      'Explore as praias mais belas do Nordeste brasileiro, com passeios de barco, gastronomia local e hospedagem premium.',
    fullDescription:
      'Explore as praias mais belas do Nordeste brasileiro. Este pacote inclui hospedagem em resorts premium, passeios de barco pelas praias mais exclusivas, gastronomia local com os melhores restaurantes da região, traslados privativos e guia turístico especializado. Destinos: Porto de Galinhas, Maragogi e Praia do Forte.',
  },
  {
    id: 2,
    title: 'Portugal Essencial',
    destination: 'Portugal',
    duration: '10 dias',
    price: 'R$ 8.990',
    badge: null,
    image: pacote2,
    shortDescription:
      'Lisboa, Porto e Sintra em um roteiro completo. Descubra a história, cultura e gastronomia portuguesa.',
    fullDescription:
      'Descubra a história, cultura e gastronomia portuguesa em um roteiro completo. Visite Lisboa, Porto e Sintra com passeios guiados, degustação de vinhos, hospedagem em hotéis boutique e traslados privativos. Inclui também um dia na região do Douro para conhecer os vinhedos.',
  },
  {
    id: 3,
    title: 'Experiência Patagônia',
    destination: 'Chile',
    duration: '8 dias',
    price: 'R$ 7.490',
    badge: 'Aventura',
    image: pacote3,
    shortDescription:
      'Geleiras, montanhas e paisagens deslumbrantes. Uma aventura inesquecível no sul da América do Sul.',
    fullDescription:
      'Uma aventura inesquecível no sul da América do Sul. Explore geleiras, montanhas e paisagens deslumbrantes em El Calafate e El Chaltén. Inclui trekking guiado, hospedagem em lodges, passeios de barco pelo glaciar Perito Moreno e traslados privativos.',
  },
]

export default packages
