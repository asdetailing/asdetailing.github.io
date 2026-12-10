import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

/**
 * Сайт живёт в КОРНЕ пользовательского домена GitHub Pages:
 *   https://asdetailing.github.io/
 *
 * Для этого репозиторий называется «asdetailing.github.io», а base = '/'.
 * Иначе ассеты (/assets/*.js) и модель (/models/car.glb) отдадут 404.
 *
 * При необходимости base можно переопределить переменной окружения:
 *   VITE_BASE=/subpath/ npm run build
 */
export default defineConfig({
  base: process.env.VITE_BASE ?? '/',
  plugins: [react()],
  // Разрешаем превью-домен песочницы (и любой внешний хост) —
  // иначе Vite отвечает 403 на Host, отличный от localhost.
  server: {
    host: '0.0.0.0',
    port: 5173,
    allowedHosts: true,
  },
  preview: {
    host: '0.0.0.0',
    port: 4173,
    allowedHosts: true,
  },
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
    sourcemap: false,
    chunkSizeWarningLimit: 1400,
    rollupOptions: {
      output: {
        manualChunks(id: string) {
          if (id.includes('node_modules')) {
            if (
              id.includes('three') ||
              id.includes('@react-three') ||
              id.includes('troika') ||
              id.includes('maath')
            ) {
              return 'three';
            }
            if (id.includes('framer-motion') || id.includes('motion-dom') || id.includes('motion-utils')) {
              return 'motion';
            }
            if (id.includes('react')) return 'react';
          }
          return undefined;
        },
      },
    },
  },
});
