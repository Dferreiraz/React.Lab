# Plano de refatoração — LashBeauty

> **Status:** planejamento. Nenhum arquivo de `LashBeauty/` foi alterado.
> **Objetivo:** levar o LashBeauty para React 19 + Vite 8 + Tailwind + TypeScript e integrá-lo ao React.Lab.
> **Data:** 2026-12-22

---

## 1. Premissas e decisões de arquitetura

| Tema | Decisão proposta | Motivo |
|---|---|---|
| Tailwind | **Tailwind 3** (o mesmo do React.Lab) | O detalhamento pede Tailwind 3; o resumo cita 4. Rodar duas majors de Tailwind no mesmo app gera conflito de preflight/config. Se o LashBeauty continuar standalone, Tailwind 4 é viável. |
| TypeScript | TS no LashBeauty, dentro de um React.Lab em **JS** | Vite compila `.tsx` sem problema. O `tsconfig` deve ter `allowJs` e o lint do React.Lab precisa do parser TS. |
| Router | **Remover o HashRouter** e usar rotas aninhadas no React Router 7 do React.Lab | O React.Lab já usa `BrowserRouter` em `src/main.jsx`; dois routers na mesma árvore quebram a navegação. |
| Isolamento de estilo | Tokens com prefixo `lb-` + wrapper `.lash-beauty` | O `global.css` atual estiliza `body`, `h1..h4`, `.container`, `.btn`, `.section`, `.chip`, `.field`, `.reveal` — vazaria para os outros projetos. |
| Integração | Mover para `src/pages/LashBeauty/` | Consistente com os demais projetos do laboratório. |

---

## 2. Inventário atual (reinspeção somente-leitura)

| Métrica | Valor |
|---|---|
| Stack | React 18.2 · Vite 6.3 · HashRouter 6.8 · CSS puro · TS parcial |
| Arquivos JSX/TSX/JS/TS | 27 |
| Linhas de código | ~2.283 |
| Arquivos CSS | 20 (~2.393 linhas) |
| Tamanho (sem lock) | ~144 KB |
| Rotas | 5 (`/`, `/sobre`, `/servicos`, `/agendamento`, `/contato`) + catch-all |
| Imagens/assets | **0** — tudo é `<Placeholder>` com descrição textual |
| Testes | **0** |
| `.env` / `public/` | Não existem |
| README | 2 linhas |

### Entradas duplicadas
- `src/main.jsx` (real, referenciado pelo `index.html`) x `src/main.tsx` (template).
- `src/App.jsx` (real, 68 linhas) x `src/App.tsx` (renderiza `<div/>`).

### Dependências instaladas e **não usadas** no código
`@supabase/supabase-js`, `@dnd-kit/core`, `@dnd-kit/sortable`, `@dnd-kit/utilities`, `framer-motion`, `recharts`, `uuid`, `date-fns`, `canvas-confetti`, `lucide-react` (os ícones são SVG autorais em `Icons.jsx`).
Usadas de fato: `react`, `react-dom`, `react-router-dom`.

### Pontos fortes a preservar
- Acessibilidade: skip link, `aria-*`, `aria-expanded`, `aria-modal`, foco inicial no lightbox, ESC/setas, body lock, `aria-live`, `prefers-reduced-motion`, foco visível, `lang="pt-BR"`.
- Dados separados (`src/data/`) e UI compartilhada (`UI.jsx`).
- Hooks customizados (`usePageMeta`, `useBodyLock`, `prefersReducedMotion`).
- CSS mobile-first com `clamp()` e design tokens.
- Integração real com WhatsApp via `wa.me` (sem backend).

### Lacunas
- Sem imagens reais (placeholders).
- Sem testes.
- README mínimo.
- Lightbox não prende o foco (só posiciona no botão fechar).
- `window.open` no envio pode ser bloqueado por popup blocker (há fallback na tela de sucesso).
- CSS global sem escopo.

---

## 3. Estrutura-alvo

```text
src/pages/LashBeauty/
├── index.tsx                 # entrada da subárvore (Routes aninhadas)
├── components/
│   ├── ui/                   # Button, SectionTitle, Reveal, BookingCTA
│   ├── layout/               # Header, Footer
│   ├── gallery/              # Gallery, Lightbox, Placeholder
│   ├── whatsapp/             # WhatsAppButton
│   └── icons.tsx
├── pages/
│   ├── Home.tsx
│   ├── Sobre.tsx
│   ├── Servicos.tsx
│   ├── Agendamento.tsx
│   └── Contato.tsx
├── hooks/
│   └── index.ts
├── data/
│   ├── site.ts
│   ├── services.ts
│   ├── gallery.ts
│   ├── images.ts
│   └── testimonials.ts
├── lib/
│   └── whatsapp.ts
├── types/
│   └── index.ts
└── styles/
    └── lash-beauty.css        # apenas o residual que não virar utilitário
```

Tokens no `tailwind.config.js` do React.Lab:

```js
colors: {
  'lb-ink': '#1c1713',
  'lb-cream': '#f7f0e6',
  'lb-bronze': '#96734b',
  // ...
},
fontFamily: {
  'lb-display': ['Playfair Display', 'Georgia', 'serif'],
  'lb-body': ['Inter', 'sans-serif'],
}
```

---

## 4. Fases

### FASE A — Infraestrutura (0,5 dia)
- [ ] Criar `package.json` próprio do subprojeto (ou documentar que ele passa a herdar o do React.Lab).
- [ ] `vite.config.ts` (se standalone) ou apenas tipos no projeto pai.
- [ ] `tsconfig.json` com `strict`, `jsx: react-jsx`, `allowJs`, `include: ["src/pages/LashBeauty"]`.
- [ ] `tailwind.config.ts`/extensão do config do React.Lab com tokens `lb-*`.
- [ ] Pastas `components/ pages/ hooks/ data/ lib/ types/`.
- **Aceite:** `npx tsc --noEmit` roda no diretório do subprojeto; Tailwind compila os tokens.

### FASE B — Dados e tipos (0,5 dia)
- [ ] `src/types/index.ts`:

```ts
export interface Service {
  id: number;
  slug: string;
  name: string;
  technique: string;
  short: string;
  description: string;
  indications: string[];
  image: string;
  alt: string;
}

export interface GalleryItem {
  id: string;
  src: string;
  alt: string;
  label: string;
  category: string;
  tall: boolean;
  illustrative: boolean;
}

export interface Testimonial {
  id: number;
  quote: string;
  author: string;
  service?: string;
}

export interface HoursRow {
  label: string;
  days: number[];
  open: string;
  close: string;
}

export interface NavLinkItem {
  to: string;
  label: string;
  end?: boolean;
}
```

- [ ] Migrar `data/*.js` → `data/*.ts` tipando os arrays (`Service[]`, `GalleryItem[]`, …).
- [ ] Tipar hooks:

```ts
export function usePageMeta(title: string, description?: string): void;
export function useBodyLock(locked: boolean): void;
export function prefersReducedMotion(): boolean;
```

- **Aceite:** nenhum `any` implícito; `tsc --noEmit` limpo.

### FASE C — Componentes (3–4 dias)
Ordem de dependência:
1. **UI compartilhada** — `Button`, `SectionTitle`, `Reveal`, `BookingCTA` (`UI.jsx` → `ui/index.tsx`).
2. **Layout** — `Header` (menu mobile, ESC, body lock, scroll state), `Footer`.
3. **Páginas** — `Home`, `Sobre`, `Servicos`, `Agendamento`, `Contato`.
4. **Complexos** — `Gallery` (filtro + `useMemo`), `Lightbox` (teclado, swipe, foco), `ServiceCard`, `TestimonialCard`, `Placeholder`.
5. **Integrações** — `WhatsAppButton`, `InstagramSection`, `Icons`.

Regras:
- Converter CSS para utilitários; estados complexos (`:hover`, `::before`, animações) podem virar classes em `lash-beauty.css` escopadas.
- Preservar marcação semântica e `aria-*` existentes.
- Extrair a lógica de WhatsApp para `lib/whatsapp.ts`:

```ts
export function waLink(message?: string): string {
  return `https://wa.me/${contact.whatsappNumber}?text=${encodeURIComponent(message ?? DEFAULT_WA_MESSAGE)}`;
}
```

- **Aceite:** paridade visual com o original em 390px e 1440px; nenhum `console.error`.

### FASE D — Roteamento (0,5 dia)
- [ ] Remover `HashRouter`/`ScrollToTop`/`SkipLink` do nível de app (o skip link vira âncora normal).
- [ ] Em `src/pages/LashBeauty/index.tsx`, declarar `Routes` aninhadas:

```tsx
<Routes>
  <Route index element={<Home />} />
  <Route path="sobre" element={<Sobre />} />
  <Route path="servicos" element={<Servicos />} />
  <Route path="agendamento" element={<Agendamento />} />
  <Route path="contato" element={<Contato />} />
  <Route path="*" element={<Navigate to="/lash-beauty" replace />} />
</Routes>
```

- [ ] No `src/App.jsx` do React.Lab: `<Route path="/lash-beauty/*" element={<LashBeauty />} />`.
- [ ] Ajustar todos os `to="/..."` para caminhos relativos (`to="sobre"`) ou prefixados (`/lash-beauty/sobre`).
- [ ] O card na `Home` do React.Lab aponta para `/lash-beauty`.
- [ ] Documentar que `BrowserRouter` exige fallback de servidor no deploy (já é o padrão do React.Lab).
- [ ] Simplificar o skip link: com `BrowserRouter`, `href="#conteudo"` não muda de rota.
- **Aceite:** todas as 5 páginas navegam, voltar/avançar do navegador funciona, deep link `/lash-beauty/servicos` abre.

### FASE E — Acessibilidade e responsividade (0,5 dia)
- Preservar: skip link, `aria-expanded`, `aria-modal`, `aria-live`, ESC, body lock, `prefers-reduced-motion`, `:focus-visible`.
- Melhorar:
  - [ ] **Focus trap** real no Lightbox (hoje só foca o botão fechar).
  - [ ] Devolver o foco ao elemento que abriu o Lightbox ao fechar.
  - [ ] Confirmar contraste dos tokens (bronze profundo sobre creme já foi pensado para AA).
  - [ ] Revisar breakpoints após Tailwind (mobile-first preservado).
- **Aceite:** navegação completa por teclado; AXE sem erros críticos.

### FASE F — Limpeza e documentação (0,5 dia)
- [ ] Remover deps não usadas (Supabase, dnd-kit ×3, framer-motion, recharts, uuid, date-fns, canvas-confetti, lucide-react).
- [ ] Remover `App.jsx`/`main.jsx` (ou `App.tsx`/`main.tsx`, mantendo um único par).
- [ ] Remover `index.css` (template vazio) e os 10 `style.css` de 3 linhas que só reimportam outros CSS.
- [ ] README completo: descrição, stack, estrutura, scripts, como integrar ao React.Lab, créditos.
- [ ] Opcional: Vitest + Testing Library para `timeSlotsFor`, validação do formulário e `Gallery`/`Lightbox`.
- **Aceite:** `npm run build` e `tsc --noEmit` limpos; README revisado.

---

## 5. Mapeamento CSS → Tailwind

| Arquivo | Linhas | Destino |
|---|---:|---|
| `src/variables.css` | 40 | tokens `lb-*` no `tailwind.config` |
| `src/global.css` | 368 | base/preflight + utilitários escopados |
| `src/pages/Home/style.css` | 378 | classes da Home |
| `src/pages/Pages.css` | 590 | classes compartilhadas das páginas internas |
| `src/components/Cards/style.css` | 262 | ServiceCard/UI/InstagramSection |
| `src/components/Gallery/style.css` | 257 | Gallery/Lightbox |
| `src/components/Header/style.css` | 246 | Header/menu mobile |
| `src/components/Footer/style.css` | 184 | Footer/WhatsApp flutuante |
| `src/components/Placeholder/style.css` | 33 | Placeholder |
| 10 arquivos de 3 linhas (`@import`) | 30 | **excluir** |

Estratégia: converter o que for utilitário direto; manter em `lash-beauty.css` apenas seletor de estado/`::before`/animações complexas, sempre sob `.lash-beauty`.

---

## 6. Estimativa de esforço

| Fase | Escopo | Esforço |
|---|---|---|
| A | Setup + config | 0,5 dia |
| B | Dados + tipos | 0,5 dia |
| C | Componentes (27 arquivos) | 3–4 dias |
| D | Rotas + integração | 0,5 dia |
| E | A11y + responsividade | 0,5 dia |
| F | Limpeza + docs | 0,5 dia |
| **Total** | | **~5–6 dias** |

Fatores que podem empurrar para cima: conversão visual de 2.393 linhas de CSS, imagens reais ainda inexistentes e regressões no Lightbox/swipe.

---

## 7. Riscos e mitigação

| Risco | Impacto | Mitigação |
|---|---|---|
| Conflito entre Tailwind 3 (React.Lab) e 4 (LashBeauty) | Alto | Usar Tailwind 3 enquanto integrado; 4 só se standalone |
| Vazamento de CSS global (`.container`, `.btn`, `body`) | Alto | Escopar tudo em `.lash-beauty`; converter para utilitários |
| Perda de fidelidade visual na conversão de 2.393 linhas | Alto | Comparar página a página (390/768/1440), manter CSS residual |
| Dois routers (HashRouter interno + BrowserRouter pai) | Alto | Remover o HashRouter antes de integrar |
| Lightbox com swipe/teclado | Médio | Testes manuais + teste automatizado opcional |
| Popup blocker no `window.open` do WhatsApp | Médio | Manter fallback de link na tela de sucesso |
| Fontes (Playfair Display) não carregadas no React.Lab | Médio | Adicionar ao `index.html` ou self-host |
| Imagens ainda placeholders | Médio | Definir assets reais antes da Fase C |
| `tsconfig`/ESLint do projeto pai não suportarem TS | Médio | Ajustar `eslint.config.js` com parser TS na Fase A |
| Sem testes | Médio | Vitest + Testing Library na Fase F |

---

## 8. Critérios de aceite finais

- [ ] `/lash-beauty` e as 5 subpáginas funcionam dentro do React.Lab.
- [ ] Nenhum estilo do LashBeauty vaza para os outros projetos (checagem visual nas rotas vizinhas).
- [ ] Navegação completa por teclado; Lightbox com focus trap e retorno de foco.
- [ ] `npm run build` e `tsc --noEmit` sem erros.
- [ ] Deps não usadas removidas; uma única entrada (`main`/`App`).
- [ ] README do subprojeto completo.
- [ ] Paridade visual aprovada em 390px, 768px e 1440px.

---

## 9. Decisões pendentes

1. **Tailwind 3 ou 4?** Recomendação: 3 enquanto integrado ao React.Lab.
2. **Integrar ao React.Lab ou manter standalone?** O plano assume integrado (`/lash-beauty/*`).
3. **Imagens reais** do estúdio: quando chegam? Até lá, placeholders.
4. **Testes automatizados** entram no escopo ou ficam para depois?
5. **Substituir `window.open`** por um `<a>` com `href` montado (mais robusto contra popup blocker)?
