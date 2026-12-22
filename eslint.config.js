import js from '@eslint/js'
import globals from 'globals'
import reactHooks from 'eslint-plugin-react-hooks'
import reactRefresh from 'eslint-plugin-react-refresh'
import { defineConfig, globalIgnores } from 'eslint/config'

export default defineConfig([
  globalIgnores(['dist']),
  {
    // Apenas JS/JSX por enquanto. Quando o primeiro .ts/.tsx entrar em src/,
    // adicione um bloco próprio com typescript-eslint para não vazar regras
    // de TypeScript nos arquivos JavaScript legados.
    files: ['**/*.{js,jsx}'],
    extends: [
      js.configs.recommended,
      reactHooks.configs.flat.recommended,
      reactRefresh.configs.vite,
    ],
    languageOptions: {
      globals: globals.browser,
      parserOptions: { ecmaFeatures: { jsx: true } },
    },
  },
  {
    // Módulos de contexto exportam o provider e o hook no mesmo arquivo por
    // design; a regra de fast refresh não se aplica a esse padrão.
    files: ['**/context/**/*.{js,jsx}'],
    rules: {
      'react-refresh/only-export-components': 'off',
    },
  },
])
