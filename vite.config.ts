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
    // Safari 15+ / iOS 15+: без этого современный синтаксис (ES2022)
    // роняет страницу в чёрный экран на старых iPhone/iPad.
    target: ['es2020', 'safari15', 'chrome90', 'firefox90', 'edge90'],
    outDir: 'dist',
    assetsDir: 'assets',
    sourcemap: false,
    chunkSizeWarningLimit: 1400,
    rollupOptions: {
      // Полное React-приложение собирается в dist/app.html.
      // Главная страница (dist/index.html) — статичная public/index.html
      // с калькулятором на чистом JS: работает в любом браузере.
      input: {
        app: 'app.html',
      },
      output: {
        manualChunks(id: string) {
          if (id.includes('node_modules')) {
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
