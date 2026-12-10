import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import './index.css';

const container = document.getElementById('root');

if (!container) {
  throw new Error('Root element #root not found');
}

// Статичный шаблон из index.html больше не нужен — убираем после старта
const staticShell = document.getElementById('static-shell');
if (staticShell) staticShell.remove();

try {
  createRoot(container).render(
    <StrictMode>
      <App />
    </StrictMode>,
  );
} catch (error) {
  // Например, браузер не поддерживает нужный синтаксис — не оставляем пустоту
  const box = document.getElementById('boot-error');
  if (box) box.hidden = false;
  console.error('[AS Detailing] рендер не запустился:', error);
}
