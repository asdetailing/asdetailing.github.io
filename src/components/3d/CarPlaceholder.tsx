import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Edges, Float } from '@react-three/drei';
import * as THREE from 'three';

/**
 * CarPlaceholder — студийный каркасный силуэт автомобиля на подиуме.
 *
 * Показывается, пока в public/models/ не появится car.glb.
 * Силуэт строится из выдавленного бокового профиля (ExtrudeGeometry) —
 * это даёт узнаваемые линии кузова вместо набора коробок, а по рёбрам
 * идёт янтарная подсветка зон риска.
 */

const SHELL = '#12151A';
const EDGE = '#F59E0B';
const BODY_DEPTH = 1.64;

/** Боковой профиль автомобиля: x — длина, y — высота */
function useBodyGeometry() {
  return useMemo(() => {
    const shape = new THREE.Shape();
    shape.moveTo(-2.0, 0.2);
    shape.lineTo(-2.02, 0.52);
    shape.lineTo(-1.9, 0.66);
    shape.lineTo(-1.46, 0.72);
    shape.lineTo(-1.06, 1.04);
    shape.lineTo(-0.62, 1.12);
    shape.lineTo(0.34, 1.12);
    shape.lineTo(0.72, 0.86);
    shape.lineTo(1.62, 0.74);
    shape.lineTo(1.98, 0.66);
    shape.lineTo(2.0, 0.26);
    shape.lineTo(1.72, 0.2);
    shape.closePath();

    const geometry = new THREE.ExtrudeGeometry(shape, {
      depth: BODY_DEPTH,
      bevelEnabled: true,
      bevelThickness: 0.06,
      bevelSize: 0.06,
      bevelSegments: 4,
      curveSegments: 8,
    });
    // Экструзия идёт по +Z: сдвигаем на половину глубины, чтобы кузов
    // стоял симметрично относительно оси X
    geometry.translate(0, 0, -BODY_DEPTH / 2);
    geometry.computeVertexNormals();
    return geometry;
  }, []);
}

function Wheel({ position }: { position: [number, number, number] }) {
  return (
    <group position={position} rotation={[0, 0, Math.PI / 2]}>
      {/* Шина */}
      <mesh castShadow rotation={[0, 0, 0]}>
        <cylinderGeometry args={[0.36, 0.36, 0.26, 40]} />
        <meshStandardMaterial color="#08090B" roughness={0.95} metalness={0.05} />
      </mesh>
      {/* Диск */}
      <mesh position={[0, 0.135, 0]} rotation={[0, 0, 0]}>
        <cylinderGeometry args={[0.235, 0.235, 0.02, 32]} />
        <meshStandardMaterial color="#1B1F26" roughness={0.28} metalness={0.95} />
      </mesh>
      {/* Янтарное кольцо диска */}
      <mesh position={[0, 0.148, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.15, 0.008, 8, 40]} />
        <meshBasicMaterial color={EDGE} transparent opacity={0.75} />
      </mesh>
    </group>
  );
}

/** Пульсирующая подсветка зоны риска на полу вокруг авто */
function ZoneGlow({
  position,
  size,
}: {
  position: [number, number, number];
  size: [number, number];
}) {
  const ref = useRef<THREE.Mesh>(null);

  useFrame(({ clock }) => {
    if (!ref.current) return;
    const material = ref.current.material as THREE.MeshBasicMaterial;
    material.opacity = 0.12 + (Math.sin(clock.getElapsedTime() * 1.4 + position[0]) + 1) * 0.06;
  });

  return (
    <mesh ref={ref} position={position} rotation={[-Math.PI / 2, 0, 0]}>
      <planeGeometry args={size} />
      <meshBasicMaterial color={EDGE} transparent opacity={0.15} depthWrite={false} />
    </mesh>
  );
}

export default function CarPlaceholder() {
  const bodyGeometry = useBodyGeometry();
  const carRef = useRef<THREE.Group>(null);
  const autoSpin = useRef(0.1);

  // Медленный «шоурумный» поворот только до первого касания:
  // дальше управление полностью у OrbitControls.
  useEffect(() => {
    const onInteract = () => {
      autoSpin.current = 0;
    };
    window.addEventListener('pointerdown', onInteract, { once: true });
    window.addEventListener('wheel', onInteract, { once: true, passive: true });
    return () => {
      window.removeEventListener('pointerdown', onInteract);
      window.removeEventListener('wheel', onInteract);
    };
  }, []);

  useFrame((_, delta) => {
    if (!carRef.current || autoSpin.current === 0) return;
    carRef.current.rotation.y += delta * autoSpin.current;
  });

  return (
    <Float speed={1.2} rotationIntensity={0.06} floatIntensity={0.22}>
      <group ref={carRef} position={[0, 0.09, 0]} rotation={[0, -0.35, 0]}>
        {/* Корпус */}
        <mesh geometry={bodyGeometry} castShadow receiveShadow>
          <meshStandardMaterial
            color={SHELL}
            roughness={0.3}
            metalness={0.88}
            envMapIntensity={0.95}
          />
          <Edges threshold={20} color={EDGE} opacity={0.45} transparent />
        </mesh>

        {/* Остекление — боковые окна и лобовое, отдельными плоскостями */}
        {[0.845, -0.845].map((z, index) => (
          <group key={z}>
            <mesh position={[-0.55, 0.47, z * 1.002]} rotation={[0, index === 0 ? 0 : Math.PI, 0]}>
              <planeGeometry args={[1.32, 0.26]} />
              <meshPhysicalMaterial
                color="#0B0F14"
                roughness={0.04}
                metalness={0.6}
                clearcoat={1}
                envMapIntensity={1.6}
                side={THREE.DoubleSide}
              />
            </mesh>
          </group>
        ))}
        {/* Лобовое стекло */}
        <mesh position={[0.6, 0.62, 0]} rotation={[0, Math.PI / 2, 0]}>
          <planeGeometry args={[1.42, 0.42]} />
          <meshPhysicalMaterial
            color="#0B0F14"
            roughness={0.04}
            metalness={0.6}
            clearcoat={1}
            envMapIntensity={1.6}
            side={THREE.DoubleSide}
          />
        </mesh>

        {/* Колёса */}
        <Wheel position={[1.27, 0.35, 0.8]} />
        <Wheel position={[1.27, 0.35, -0.8]} />
        <Wheel position={[-1.3, 0.35, 0.8]} />
        <Wheel position={[-1.3, 0.35, -0.8]} />

        {/* Световая линия по борту — акцент на зонах риска */}
        <mesh position={[0, 0.36, 0.85]}>
          <boxGeometry args={[3.1, 0.01, 0.008]} />
          <meshBasicMaterial color={EDGE} transparent opacity={0.8} />
        </mesh>
        <mesh position={[0, 0.36, -0.85]}>
          <boxGeometry args={[3.1, 0.01, 0.008]} />
          <meshBasicMaterial color={EDGE} transparent opacity={0.45} />
        </mesh>

        {/* Передние фары */}
        <mesh position={[2.0, 0.53, 0.5]} rotation={[0, Math.PI / 2, 0]}>
          <planeGeometry args={[0.34, 0.055]} />
          <meshBasicMaterial color="#F7F1E3" transparent opacity={0.75} />
        </mesh>
        <mesh position={[2.0, 0.53, -0.5]} rotation={[0, Math.PI / 2, 0]}>
          <planeGeometry args={[0.34, 0.055]} />
          <meshBasicMaterial color="#F7F1E3" transparent opacity={0.75} />
        </mesh>
        {/* Задние фонари */}
        <mesh position={[-2.02, 0.6, 0.5]} rotation={[0, -Math.PI / 2, 0]}>
          <planeGeometry args={[0.36, 0.045]} />
          <meshBasicMaterial color={EDGE} />
        </mesh>
        <mesh position={[-2.02, 0.6, -0.5]} rotation={[0, -Math.PI / 2, 0]}>
          <planeGeometry args={[0.36, 0.045]} />
          <meshBasicMaterial color={EDGE} />
        </mesh>

        {/* Подсветка зон риска на полу под бампером и капотом */}
        <ZoneGlow position={[2.35, 0.005, 0]} size={[0.9, 1.5]} />
        <ZoneGlow position={[0.85, 0.005, 0]} size={[1.4, 1.5]} />
        <ZoneGlow position={[-2.35, 0.005, 0]} size={[0.9, 1.5]} />
      </group>
    </Float>
  );
}
