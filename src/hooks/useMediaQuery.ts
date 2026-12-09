import { useEffect, useState } from 'react';

/**
 * Подписка на CSS media query.
 * Используется, чтобы не поднимать второй WebGL-контекст там,
 * где сцена и так есть отдельным разделом (мобильные устройства).
 */
export function useMediaQuery(query: string): boolean {
  const [matches, setMatches] = useState(() =>
    typeof window === 'undefined' ? false : window.matchMedia(query).matches,
  );

  useEffect(() => {
    const mql = window.matchMedia(query);
    const onChange = (event: MediaQueryListEvent) => setMatches(event.matches);
    setMatches(mql.matches);
    mql.addEventListener('change', onChange);
    return () => mql.removeEventListener('change', onChange);
  }, [query]);

  return matches;
}
