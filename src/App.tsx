import { lazy, Suspense, useEffect } from 'react';
import Navbar from './components/sections/Navbar';
import Hero from './components/sections/Hero';
import Services from './components/sections/Services';
import Calculator from './components/sections/Calculator';
import Trust from './components/sections/Trust';
import Contacts from './components/sections/Contacts';
import Footer, { MobileCallBar } from './components/sections/Footer';
import { CalculatorProvider } from './hooks/useCalculator';

/**
 * Блок «зоны риска» грузим лениво: он ниже первого экрана.
 * Сам three.js из бандла исключён — 3D-сцена убрана.
 */
const Garage = lazy(() => import('./components/sections/Garage'));

function StageSkeleton() {
  return (
    <div className="mx-auto max-w-7xl px-5 py-20 lg:px-8">
      <div className="h-[420px] animate-pulse rounded-[1.75rem] border border-white/10 bg-white/[0.02] sm:h-[520px]" />
    </div>
  );
}

export default function App() {
  // Шаблон из index.html скрываем только после того, как React реально
  // смонтировался: если что-то упадёт, контент останется видимым.
  useEffect(() => {
    document.documentElement.classList.add('app-ready');
    document.dispatchEvent(new Event('app-ready'));;
  }, []);

  return (
    <CalculatorProvider>
      <div className="relative min-h-screen overflow-x-hidden">
      <a
        href="#calculator"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-amber focus:px-4 focus:py-2 focus:text-[13px] focus:font-semibold focus:text-ink"
      >
        Перейти к калькулятору
      </a>

      <Navbar />

      <main>
        <Hero />
        <div className="hairline mx-auto max-w-7xl" />
        <Suspense fallback={<StageSkeleton />}>
          <Garage />
        </Suspense>
        <Services />
        <Calculator />
        <Trust />
        <Contacts />
      </main>

        <Footer />
        <MobileCallBar />
      </div>
    </CalculatorProvider>
  );
}
