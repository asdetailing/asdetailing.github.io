import { Component, Suspense, type ReactNode } from 'react';
import { useGLTF, Center } from '@react-three/drei';
import * as THREE from 'three';

/**
 * CarModel — загрузка реальной модели из public/models/car.glb.
 *
 * Путь строится от import.meta.env.BASE_URL, поэтому работает и на
 * GitHub Pages (/as-detailing/models/car.glb), и локально.
 *
 * ВАЖНО: файл появится позже. Пока его нет — CarStage показывает
 * студийный плейсхолдер (см. CarStage.tsx), сюда мы не попадаем.
 * Если файл битый или не загрузился — сработает ModelErrorBoundary.
 */

export const CAR_MODEL_URL = `${import.meta.env.BASE_URL}models/car.glb`;

function Model({ url }: { url: string }) {
  const { scene } = useGLTF(url);

  // Клонируем, чтобы не мутировать кэш drei и корректно центрировать модель
  const cloned = scene.clone(true);

  cloned.traverse((child) => {
    const mesh = child as THREE.Mesh;
    if (mesh.isMesh) {
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      const material = mesh.material as THREE.MeshStandardMaterial | undefined;
      if (material) {
        material.envMapIntensity = 1.1;
      }
    }
  });

  const box = new THREE.Box3().setFromObject(cloned);
  const size = new THREE.Vector3();
  box.getSize(size);
  // Приводим любую модель к единому масштабу сцены (~3.9 юнита в длину)
  const maxSide = Math.max(size.x, size.z) || 1;
  const scale = 3.9 / maxSide;

  return (
    <Center>
      <primitive object={cloned} scale={scale} position={[0, 0, 0]} rotation={[0, Math.PI, 0]} />
    </Center>
  );
}

export default function CarModel() {
  return (
    <Suspense fallback={null}>
      <Model url={CAR_MODEL_URL} />
    </Suspense>
  );
}

interface BoundaryProps {
  children: ReactNode;
  fallback: ReactNode;
}

/** Ловит ошибки загрузки/парсинга .glb и отдаёт плейсхолдер вместо падения сцены */
export class ModelErrorBoundary extends Component<BoundaryProps, { failed: boolean }> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch(error: unknown) {
    // Не шумим в проде, но оставляем след для отладки
    if (import.meta.env.DEV) {
      console.warn('[CarModel] модель car.glb не загружена, показан плейсхолдер:', error);
    }
  }

  render() {
    return this.state.failed ? this.props.fallback : this.props.children;
  }
}

// Предзагрузка отключена намеренно: файла может не быть в момент сборки.
