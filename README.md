<h1 align="center">
  ⚛️ React.Lab
</h1>

<p align="center">
  <strong>Laboratório de Desenvolvimento Front-End com React</strong><br>
  <em>React • Vite • React Router • Tailwind CSS • CSS escopado</em>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/React-19-61DAFB?style=flat&logo=react&logoColor=black" alt="React 19">
  <img src="https://img.shields.io/badge/Vite-646CFF?style=flat&logo=vite&logoColor=white" alt="Vite">
  <img src="https://img.shields.io/badge/React_Router-DOM-CA4245?style=flat&logo=reactrouter&logoColor=white" alt="React Router DOM">
  <img src="https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=flat&logo=tailwindcss&logoColor=white" alt="Tailwind CSS">
  <img src="https://img.shields.io/badge/Vercel-000000?style=flat&logo=vercel&logoColor=white" alt="Vercel">
</p>

<p align="center">
  <a href="https://laboratorioreact-chi.vercel.app/">🌐 Deploy</a> •
  <a href="#-projetos">Projetos</a> •
  <a href="#-arquitetura">Arquitetura</a> •
  <a href="#-como-executar">Como executar</a>
</p>

---

## 💻 Sobre o projeto

O **React.Lab** é um hub que reúne dez mini-projetos de Front-End em uma única SPA. Cada projeto mantém sua própria identidade visual, enquanto o hub centraliza a navegação, a estilização base e o roteamento.

O laboratório explora componentização, isolamento de estilos, gerenciamento de estado, consumo de APIs e diferentes abordagens de layout dentro do ecossistema React.

## 🚀 Deploy

- **Vercel:** https://laboratorioreact-chi.vercel.app/
- A aplicação usa `BrowserRouter`, então o deploy estático precisa de fallback de SPA. Isso é garantido pelo `vercel.json` na raiz:

```json
{
  "rewrites": [
    { "source": "/(.*)", "destination": "/index.html" }
  ]
}
```

Sem esse rewrite, recarregar rotas internas como `/viajare` ou `/saas-pro` retornaria 404.

## 🧩 Projetos

| Projeto | Rota | Descrição |
|---|---|---|
| **Viajare** | `/viajare` | Landing page de agência de turismo com destinos, pacotes, modal, depoimentos e formulário. |
| **Nexcent** | `/nexcent` | Landing page SaaS com seções institucionais, depoimentos e blog. |
| **AgencyWeb** | `/agency-web` | Site institucional de agência de tecnologia com serviços, clientes e contato. |
| **SenaiLivre** | `/senai-livre` | E-commerce que consome a FakeStoreAPI, com estados de loading e erro. |
| **Consulta de CEP** | `/consulta-cep` | Consulta de endereço ViaCEP com máscara, sanitização, loading e tratamento de erro. |
| **Sorriso Odonto** | `/sorriso-odonto` | Website institucional para clínica odontológica. |
| **SaaS Pro** | `/saas-pro` | Dashboard administrativo com sidebar, gráficos, agenda, relatórios e configurações. |
| **TechSolutions** | `/techsolutions` | Site institucional de assistência técnica com menu mobile e back-to-top. |
| **CosmoTrip** | `/cosmo-trip` | Agência de turismo espacial com destinos, pacotes, depoimentos e FAQ. |
| **Lash Beauty** | `/lash-beauty` | Landing page de estúdio de extensão de cílios com serviços, galeria, depoimentos e agendamento. |

## 🛠 Stack real

- **React 19** + **React DOM 19**
- **Vite 8** com `@vitejs/plugin-react`
- **React Router DOM 7** (`BrowserRouter` + `Routes`)
- **Tailwind CSS 3** usado no projeto TechSolutions (PostCSS + Autoprefixer)
- **CSS escopado por wrapper** + variáveis CSS nos demais projetos
- **Axios** para ViaCEP e FakeStoreAPI
- **Chart.js** + **react-chartjs-2** no SaaS Pro
- **Lucide React** para ícones
- **ESLint 10** (flat config)

## 🏗 Arquitetura

```text
Hub (Home)
└── Rotas React Router
    ├── /viajare
    ├── /nexcent
    ├── /agency-web
    ├── /senai-livre
    ├── /consulta-cep
    ├── /sorriso-odonto
    ├── /saas-pro
    ├── /techsolutions
    ├── /cosmo-trip
    └── /lash-beauty
```

- Cada projeto vive em `src/pages/<Projeto>/` com seus próprios componentes, estilos e assets.
- As rotas dos subprojetos são carregadas sob demanda com `React.lazy` + `Suspense`, mantendo o bundle inicial pequeno.
- O componente compartilhado `src/components/BackToHub/` é renderizado em todos os subprojetos e retorna ao hub via `<Link to="/">`, sem recarregar a página.
- O isolamento visual é feito por classes wrapper (`.viajare-app`, `.nexcent-app`, `.saaspro-app`, etc.) e seletores escopados. O `.container` global do hub é escopado em `.home-page`.
- Tailwind está configurado para todo o `src` e o `index.html`, permitindo que novos projetos usem utilitários sem ajuste extra.

## 📂 Estrutura real

```text
React.Lab/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── BackToHub/
│   │   ├── Footer/
│   │   ├── Header/
│   │   └── ProjectCard/
│   ├── pages/
│   │   ├── Home/
│   │   ├── Viajare/
│   │   ├── Nexcent/
│   │   ├── AgencyWeb/
│   │   ├── SenaiLivre/
│   │   ├── ConsultaCep/
│   │   ├── SorrisoOdonto/
│   │   ├── SaaSPro/
│   │   ├── TechSolutions/
│   │   ├── CosmoTrip/
│   │   └── LashBeauty/
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
├── tailwind.config.js
├── vite.config.js
└── vercel.json
```

## 🚀 Como executar

Requisitos: Node.js e npm.

```bash
git clone https://github.com/Dferreiraz/React.Lab.git
cd React.Lab
npm install
npm run dev
```

Outros scripts:

```bash
npm run build   # build de produção
npm run preview # pré-visualiza o build
npm run lint    # ESLint
```

## ✨ Novos projetos

A estrutura é plug-and-play: crie `src/pages/<Projeto>/`, registre a rota em `src/App.jsx` (com `React.lazy`), inclua o card na Home e adicione `<BackToHub />` à página. O Tailwind já cobre todo o `src`.

## 👨‍💻 Autor

Desenvolvido por **Davi Ferreira**.

<p>
  <a href="https://github.com/Dferreiraz">
    <img src="https://img.shields.io/badge/GitHub-181717?style=for-the-badge&logo=github&logoColor=white" alt="GitHub">
  </a>
  <a href="https://br.linkedin.com/in/davirobertoferreira">
    <img src="https://img.shields.io/badge/LinkedIn-0077B5?style=for-the-badge&logo=linkedin&logoColor=white" alt="LinkedIn">
  </a>
</p>
