import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import './index.css';

const container = document.getElementById('root');

if (!container) {
  throw new Error('Root element #root not found');
}

try {
  createRoot(container).render(
    <StrictMode>
      <App />
    </StrictMode>,
  );
} catch (error) {
  // Если React не запустился — статичный шаблон остаётся на экране,
  // пользователь видит контент и контакты, а не чёрный экран.
  console.error('[AS Detailing] рендер не запустился:', error);
}
