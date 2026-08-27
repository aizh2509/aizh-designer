import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { fileURLToPath, URL } from 'node:url';

// Имя репозитория на GitHub — используется как base-путь для GitHub Pages
// (сайт публикуется по адресу https://<user>.github.io/<REPO>/).
const REPO = 'aizh-designer';

// https://vite.dev/config/
export default defineConfig(({ command }) => ({
  // В dev — корень, в production-сборке для Pages — подпапка репозитория.
  base: command === 'build' ? `/${REPO}/` : '/',
  plugins: [react()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  server: {
    port: 5173,
    open: true,
  },
}));
