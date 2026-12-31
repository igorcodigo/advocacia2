import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'vitest/config';

export default defineConfig({
  // Caminho relativo: funciona no GitHub Pages (/advocacia2/) e em qualquer outra pasta.
  base: './',
  plugins: [react(), tailwindcss()],
});
