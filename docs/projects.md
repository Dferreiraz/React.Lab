# Projetos do React.Lab

Resumo de cada demo integrado ao laboratório. Todos rodam em React 19 + Vite 8 + Tailwind CSS 3 e ficam em `src/pages/`.

| Projeto             | Rota              | Stack / foco                       | Funcionalidades principais                                                                                                               |
| ------------------- | ----------------- | ---------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------- |
| **Viajare**         | `/viajare`        | React + Tailwind, dados em `data/` | Landing de agência de turismo, hero com busca, destinos, experiências, pacotes com modal, depoimentos, formulário de contato             |
| **Nexcent**         | `/nexcent`        | React + Tailwind, assets SVG       | Landing SaaS, hero, clientes, comunidade, estatísticas, blog, depoimento e CTA                                                           |
| **AgencyWeb**       | `/agency-web`     | React + Tailwind                   | Site institucional de agência digital, serviços, detalhes, benefícios e contato                                                          |
| **SenaiLivre**      | `/senai-livre`    | React + Tailwind + Axios           | E-commerce consumindo a Fake Store API, com estados de loading, erro, vazio e retry                                                      |
| **Consulta de CEP** | `/consulta-cep`   | React + Axios                      | Consulta de endereço na ViaCEP com tratamento de erro e busca por formulário                                                             |
| **Sorriso Odonto**  | `/sorriso-odonto` | React + Tailwind + lucide-react    | Landing de clínica odontológica, especialidades, equipe, números e newsletter validada                                                   |
| **SaaS Pro**        | `/saas-pro`       | React + Context + Chart.js         | Dashboard administrativo com sidebar, topbar, gráficos, modais, toasts e tema escuro                                                     |
| **TechSolutions**   | `/techsolutions`  | React + Tailwind + lucide-react    | Site de assistência técnica, hero, serviços, fluxo, contato e menu mobile acessível                                                      |
| **CosmoTrip**       | `/cosmo-trip`     | React + Tailwind                   | Landing de turismo espacial, destinos, destaques, depoimentos e FAQ acessível                                                            |
| **LashBeauty**      | `/lash-beauty`    | React Router + Tailwind            | Template de studio profissional com Home, Sobre, Serviços, Agendamento e Contato; galeria com lightbox, formulários validados e WhatsApp |

## Destaques transversais

- **Acessibilidade:** skip links, labels em formulários, `aria-*`, foco visível e fechamento de menu/lightbox por teclado.
- **Performance:** todas as rotas usam `React.lazy` + `Suspense`; assets de imagem otimizados (0 arquivos acima de 500 KB).
- **Dados:** conteúdo mock separado em `data/` quando o projeto tem volume suficiente.
- **Integrações reais:** ViaCEP (Consulta de CEP), Fake Store API (SenaiLivre) e WhatsApp via `wa.me` (LashBeauty).

## Deploy

https://laboratorioreact.vercel.app/
