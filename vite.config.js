import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // LashBeauty tem seu próprio node_modules; dedupe garante uma única
  // instância de React/Router no grafo integrado.
  resolve: {
    dedupe: ['react', 'react-dom', 'react-router-dom'],
  },
})
