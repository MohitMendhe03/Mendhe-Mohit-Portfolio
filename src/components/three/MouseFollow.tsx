import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

export type MousePosition = { x: number; y: number };

interface MouseFollowProps {
  mouse: MousePosition;
}

export function MouseFollow({ mouse }: MouseFollowProps) {
  const meshRef = useRef<THREE.Mesh>(null);
  const elapsed = useRef(0);

  useFrame((_, delta) => {
    if (!meshRef.current) return;
    elapsed.current += delta;
    const targetX = (mouse.x || 0) * 0.8;
    const targetY = -((mouse.y || 0) * 0.8);
    meshRef.current.position.x += (targetX - meshRef.current.position.x) * 0.1;
    meshRef.current.position.y += (targetY - meshRef.current.position.y) * 0.1;
    meshRef.current.rotation.x += delta * 0.5;
    meshRef.current.rotation.y += delta * 0.5;
    meshRef.current.scale.setScalar(1 + Math.sin(elapsed.current * 2) * 0.05);
  });

  return (
    <mesh ref={meshRef} position={[0, 0, -1]}>
      <icosahedronGeometry args={[0.4, 0]} />
      <meshStandardMaterial
        color={0x2563eb}
        emissive={0x2563eb}
        emissiveIntensity={0.4}
        transparent
        opacity={0.6}
      />
    </mesh>
  );
}
