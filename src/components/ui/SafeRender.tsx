import { Component, type ErrorInfo, type ReactNode } from 'react';

interface Props {
  children: ReactNode;
  /** Что показать, если блок упал. По умолчанию — ничего (блок просто исчезает) */
  fallback?: ReactNode;
  /** Подпись для консоли */
  name?: string;
}

interface State {
  failed: boolean;
  message: string;
}

/**
 * SafeRender — предохранитель для «хрупких» блоков (WebGL-сцены, анимации).
 * Если внутри что-то падает (например, в in-app браузере на iOS нет WebGL),
 * остальная страница продолжает работать, а виновный блок тихо исчезает.
 */
export default class SafeRender extends Component<Props, State> {
  state: State = { failed: false, message: '' };

  static getDerivedStateFromError(error: Error): State {
    return { failed: true, message: error?.message ?? 'unknown error' };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.warn(`[SafeRender${this.props.name ? `:${this.props.name}` : ''}]`, error, info.componentStack);
  }

  render() {
    if (this.state.failed) {
      return this.props.fallback ?? null;
    }
    return this.props.children;
  }
}
