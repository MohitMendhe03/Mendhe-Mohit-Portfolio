import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

export type MousePosition = { x: number; y: number };

interface HeroDashboardProps {
  mouse: MousePosition;
}

const COLORS = [0x2563eb, 0x7c3aed, 0x06b6d4, 0x22c55e, 0xf59e0b, 0x3b82f6, 0xa855f7, 0x14b8a6];

export function HeroDashboard({ mouse }: HeroDashboardProps) {
  const groupRef = useRef<THREE.Group>(null);
  const barRefs = useRef<THREE.Mesh[]>([]);
  const elapsed = useRef(0);

  useFrame((_, delta) => {
    if (!groupRef.current) return;
    elapsed.current += delta;

    const targetX = (mouse.y || 0) * 0.12;
    const targetY = -(mouse.x || 0) * 0.2;
    groupRef.current.rotation.x += (targetX - groupRef.current.rotation.x) * 0.05;
    groupRef.current.rotation.y += (targetY - groupRef.current.rotation.y) * 0.05;

    barRefs.current.forEach((bar, i) => {
      if (!bar) return;
      const target =
        0.5 +
        Math.abs(Math.sin(elapsed.current * 1.1 + i * 0.7)) * 1.5 +
        Math.cos(elapsed.current * 0.6 + i) * 0.12;
      bar.scale.y += (target - bar.scale.y) * 0.08;
      bar.position.y = bar.scale.y / 2;
    });
  });

  const count = 8;

  return (
    <group ref={groupRef} position={[0, -0.55, 0]}>
      {/* Base platform */}
      <mesh position={[0, -0.02, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[2.2, 64]} />
        <meshStandardMaterial color={0xffffff} roughness={0.9} metalness={0} />
      </mesh>
      <gridHelper args={[5, 10, 0x93c5fd, 0xbfdbfe]} position={[0, 0.01, 0]} />

      {/* Animated bars in a soft arc */}
      {Array.from({ length: count }).map((_, i) => {
        const angle = (i - (count - 1) / 2) * 0.24;
        const radius = 1.55;
        const x = Math.sin(angle) * radius;
        const z = Math.cos(angle) * radius - radius;
        const color = COLORS[i % COLORS.length];
        return (
          <mesh
            key={i}
            ref={(el) => {
              if (el) barRefs.current[i] = el;
            }}
            position={[x, 0.6, z]}
            scale={[0.24, 1.2, 0.24]}
          >
            <boxGeometry />
            <meshStandardMaterial
              color={color}
              metalness={0.35}
              roughness={0.25}
              emissive={color}
              emissiveIntensity={0.14}
            />
          </mesh>
        );
      })}

      {/* Floating accent orbs for depth */}
      <mesh position={[-1.9, 2.2, 0.6]}>
        <sphereGeometry args={[0.16, 24, 24]} />
        <meshStandardMaterial
          color={0x2563eb}
          emissive={0x2563eb}
          emissiveIntensity={0.35}
          roughness={0.3}
        />
      </mesh>
      <mesh position={[2.0, 1.8, -0.2]}>
        <sphereGeometry args={[0.11, 24, 24]} />
        <meshStandardMaterial
          color={0x7c3aed}
          emissive={0x7c3aed}
          emissiveIntensity={0.4}
          roughness={0.3}
        />
      </mesh>
    </group>
  );
}
