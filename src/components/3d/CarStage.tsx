import { useEffect, useRef, useState } from 'react';
import { useInView } from 'framer-motion';
import { Canvas } from '@react-three/fiber';
import {
  ContactShadows,
  Environment,
  Lightformer,
  MeshReflectorMaterial,
  OrbitControls,
  PerspectiveCamera,
} from '@react-three/drei';
import { motion } from 'framer-motion';
import CarPlaceholder from './CarPlaceholder';
import { MobileStageFallback } from '../sections/HeroStageFallback';
import CarModel, { CAR_MODEL_URL, ModelErrorBoundary } from './CarModel';

/**
 * CarStage — студийная 3D-сцена с автомобилем.
 *
 * • Мягкий студийный свет строится из Lightformer'ов (без внешних HDRI),
 *   поэтому сцена работает офлайн и на GitHub Pages без лишних запросов.
 * • Пол — MeshReflectorMaterial: размытые отражения как в съёмочном боксе.
 * • OrbitControls: плавное вращение мышью и пальцем, зум с ограничениями.
 * • Если public/models/car.glb ещё нет — рендерится каркасный плейсхолдер.
 */

type ModelState = 'checking' | 'ready' | 'missing';

/**
 * Результат HEAD-проверки кэшируется на уровне модуля:
 * на странице две сцены (hero + студия), и без кэша файл опрашивался
 * бы дважды, а в консоли и сети появлялись лишние 404.
 */
const probeCache = new Map<string, Promise<ModelState>>();

function probeModel(url: string): Promise<ModelState> {
  const cached = probeCache.get(url);
  if (cached) return cached;

  const request = fetch(url, { method: 'HEAD' })
    .then((response): ModelState => {
      const type = response.headers.get('content-type') ?? '';
      const isHtml = type.includes('text/html');
      return response.ok && !isHtml ? 'ready' : 'missing';
    })
    .catch((): ModelState => 'missing');

  probeCache.set(url, request);
  return request;
}

function useModelAvailability(url: string): ModelState {
  const [state, setState] = useState<ModelState>('checking');

  useEffect(() => {
    let cancelled = false;
    // HEAD-проверка: не тянем модель целиком, только выясняем, есть ли файл
    probeModel(url).then((next) => {
      if (!cancelled) setState(next);
    });
    return () => {
      cancelled = true;
    };
  }, [url]);

  return state;
}

function ReflectiveFloor() {
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.11, 0]} receiveShadow>
      <planeGeometry args={[60, 60]} />
      <MeshReflectorMaterial
        blur={[320, 90]}
        resolution={1024}
        mixBlur={1}
        mixStrength={18}
        roughness={0.92}
        depthScale={1.1}
        minDepthThreshold={0.4}
        maxDepthThreshold={1.35}
        color="#0B0C0F"
        metalness={0.55}
        mirror={0.55}
      />
    </mesh>
  );
}

function Podium() {
  return (
    <>
      {/* Основание подиума */}
      <mesh position={[0, -0.02, 0]} receiveShadow>
        <cylinderGeometry args={[3.05, 3.15, 0.16, 96]} />
        <meshStandardMaterial color="#101317" roughness={0.42} metalness={0.65} />
      </mesh>
      {/* Световое кольцо подиума */}
      <mesh position={[0, 0.07, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[2.86, 3.0, 96]} />
        <meshBasicMaterial color="#F59E0B" transparent opacity={0.5} />
      </mesh>
    </>
  );
}

function StudioRig() {
  return (
    <>
      {/* Окружение без внешних файлов: софтбоксы из Lightformer'ов */}
      <Environment resolution={256} frames={1}>
        <color attach="background" args={['#08090B']} />
        <Lightformer
          form="rect"
          intensity={2.4}
          color="#FFFFFF"
          scale={[10, 6, 1]}
          position={[0, 6, -6]}
          rotation={[0, 0, 0]}
        />
        <Lightformer
          form="rect"
          intensity={1.6}
          color="#FFD9A0"
          scale={[8, 3, 1]}
          position={[6, 4, 2]}
          rotation={[0, -Math.PI / 3, 0]}
        />
        <Lightformer
          form="rect"
          intensity={1.2}
          color="#BFD4FF"
          scale={[8, 3, 1]}
          position={[-6, 4, -1]}
          rotation={[0, Math.PI / 3, 0]}
        />
        <Lightformer
          form="rect"
          intensity={1.9}
          color="#FFFFFF"
          scale={[14, 2, 1]}
          position={[0, 3.4, 7]}
          rotation={[0, Math.PI, 0]}
        />
        <Lightformer form="circle" intensity={1.4} color="#F59E0B" scale={3} position={[0, 0.2, -5]} />
      </Environment>

      <ambientLight intensity={0.35} />
      <directionalLight
        position={[5, 8, 5]}
        intensity={1.5}
        castShadow
        shadow-mapSize={[1024, 1024]}
        shadow-bias={-0.0004}
      />
      <directionalLight position={[-6, 5, -4]} intensity={0.7} color="#8FB4FF" />
      <pointLight position={[0, 1.4, 4.2]} intensity={22} color="#F59E0B" distance={9} decay={2} />
      <spotLight
        position={[0, 9, 0]}
        angle={0.65}
        penumbra={1}
        intensity={26}
        color="#FFFFFF"
        castShadow
      />
    </>
  );
}

/**
 * Проверяем WebGL до монтирования Canvas.
 * В некоторых in-app браузерах (iOS, встроенные вебвью Telegram/Instagram)
 * контекст недоступен — тогда молча показываем SVG-силуэт вместо падения.
 */
export function isWebGLAvailable(): boolean {
  try {
    const canvas = document.createElement('canvas');
    const gl =
      canvas.getContext('webgl2') ||
      canvas.getContext('webgl') ||
      canvas.getContext('experimental-webgl');
    return Boolean(gl);
  } catch {
    return false;
  }
}

export default function CarStage() {
  const modelState = useModelAvailability(CAR_MODEL_URL);
  const wrapper = useRef<HTMLDivElement>(null);
  // Сцена рендерится только когда видна: экономим GPU и батарею на мобильных
  const visible = useInView(wrapper, { margin: '180px 0px 180px 0px' });
  // Без WebGL Canvas не создаём вовсе
  const webgl = useRef(isWebGLAvailable()).current;

  if (!webgl) {
    return (
      <div className="glass relative overflow-hidden rounded-3xl">
        <MobileStageFallback />
      </div>
    );
  }

  const placeholder = <CarPlaceholder />;

  return (
    <div ref={wrapper} className="relative h-[420px] w-full sm:h-[520px] lg:h-[600px]">
      <Canvas
        shadows
        frameloop={visible ? 'always' : 'never'}
        dpr={[1, 1.8]}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        className="!touch-pan-y"
      >
        <color attach="background" args={['#0A0B0D']} />
        <fog attach="fog" args={['#0A0B0D', 12, 26]} />

        <PerspectiveCamera makeDefault position={[5.4, 2.4, 6.2]} fov={38} />
        <OrbitControls
          makeDefault
          enablePan={false}
          enableDamping
          dampingFactor={0.06}
          rotateSpeed={0.65}
          zoomSpeed={0.55}
          minDistance={5.2}
          maxDistance={11}
          minPolarAngle={Math.PI / 6}
          maxPolarAngle={Math.PI / 2.25}
          autoRotate
          // Авто-вращение камеры мягкое: модель уже вращается сама до первого касания
          autoRotateSpeed={0.18}
          target={[0, 0.55, 0]}
        />

        <StudioRig />
        <ReflectiveFloor />
        <Podium />

        <group position={[0, 0, 0]}>
          {modelState === 'ready' ? (
            <ModelErrorBoundary fallback={placeholder}>
              <CarModel />
            </ModelErrorBoundary>
          ) : (
            placeholder
          )}
        </group>

        <ContactShadows
          position={[0, 0.09, 0]}
          opacity={0.55}
          scale={12}
          blur={2.6}
          far={4}
          resolution={512}
          color="#000000"
        />
      </Canvas>

      {/* Статус сцены — честно сообщаем, что показано */}
      <div className="pointer-events-none absolute left-4 top-4 z-10 flex flex-col gap-2">
        <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-black/40 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-white/50 backdrop-blur">
          <span className="h-1.5 w-1.5 rounded-full bg-amber shadow-[0_0_10px_2px_rgba(245,158,11,0.6)]" />
          3D-студия
        </span>
      </div>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6, duration: 0.6 }}
        className="pointer-events-none absolute bottom-4 left-4 z-10 max-w-[260px] text-[11px] leading-relaxed text-white/35"
      >
        {modelState === 'ready'
          ? 'Фотореалистичная 3D-модель. Вращайте, чтобы рассмотреть зоны оклейки.'
          : 'Студийный каркасный макет. Вращайте мышью или пальцем — зоны риска подсвечены.'}
      </motion.p>
    </div>
  );
}
