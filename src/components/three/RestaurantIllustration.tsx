import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

export function RestaurantIllustration() {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (!groupRef.current) return;
    // Gentle sway so labels and storefront stay readable from any angle.
    groupRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.35) * 0.32;
  });

  return (
    <group ref={groupRef} position={[0.9, 0, 0]}>
      <ambientLight intensity={0.7} />
      <pointLight position={[5, 5, 5]} intensity={0.8} color={0x2563eb} />
      <pointLight position={[-5, -5, 5]} intensity={0.5} color={0x8b5cf6} />

      <gridHelper
        args={[20, 20, 0x8b5cf6, 0x8b5cf6]}
        position={[0, -0.01, 0]}
      />

      {/* Storefront building */}
      <group position={[-3, 0, 0]}>
        <mesh position={[0, 1, 0]}>
          <boxGeometry args={[4, 2, 0.2]} />
          <meshStandardMaterial color={0xf8fafc} roughness={0.6} />
        </mesh>
        <mesh position={[0, 2.2, 0.11]}>
          <boxGeometry args={[4.2, 0.4, 0.1]} />
          <meshStandardMaterial color={0x2563eb} roughness={0.4} />
        </mesh>
        <mesh position={[-1, 0.7, 0.21]}>
          <boxGeometry args={[0.8, 1.4, 0.05]} />
          <meshStandardMaterial color={0x8b5cf6} roughness={0.4} />
        </mesh>
        {[-1.5, 1.5].map((wx) => (
          <mesh key={String(wx)} position={[wx, 1.2, 0.21]}>
            <boxGeometry args={[0.9, 0.9, 0.05]} />
            <meshStandardMaterial color={0xbfdbfe} roughness={0.3} />
          </mesh>
        ))}
      </group>

      {/* Table with plate & POS tablet */}
      <group position={[2, 0, 0]}>
        {/* Conical pedestal + tabletop (cylinder args: topR, bottomR, height, segments) */}
        <mesh position={[0, 0.35, 0]}>
          <cylinderGeometry args={[1.1, 0.06, 0.7, 24]} />
          <meshStandardMaterial color={0x1e293b} roughness={0.4} />
        </mesh>
        <mesh position={[0, 0.715, 0]}>
          <cylinderGeometry args={[1.1, 1.1, 0.03, 32]} />
          <meshStandardMaterial color={0xf1f5f9} roughness={0.3} />
        </mesh>
        <mesh position={[0, 0.74, 0]}>
          <cylinderGeometry args={[0.85, 0.85, 0.02, 32]} />
          <meshStandardMaterial color={0x8b5cf6} roughness={0.3} />
        </mesh>
        <mesh position={[0.6, 1.09, 0.2]} rotation={[-0.3, 0, 0]}>
          <boxGeometry args={[0.5, 0.7, 0.02]} />
          <meshStandardMaterial color={0x0f172a} roughness={0.2} />
        </mesh>
        <mesh position={[0.6, 1.08, 0.215]} rotation={[-0.3, 0, 0]}>
          <boxGeometry args={[0.45, 0.62, 0.01]} />
          <meshStandardMaterial
            color={0x22d3ee}
            emissive={0x22d3ee}
            emissiveIntensity={0.5}
          />
        </mesh>
      </group>
    </group>
  );
}
