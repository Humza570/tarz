"use client";

import { useRef, type ReactNode } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import type { Group } from "three";

const GOLD = "#c2a278";
const PEDESTAL_TOP = 0.18;

/**
 * Crossfading display piece. Scales/drops in when active,
 * shrinks away when not. Skips rendering when fully hidden.
 */
export function StagePiece({
  active,
  pieceScale,
  children,
}: {
  active: boolean;
  pieceScale: number;
  children: ReactNode;
}) {
  const ref = useRef<Group>(null);

  useFrame((_, delta) => {
    const g = ref.current;
    if (!g) return;
    const k = Math.min(1, delta * 3.5);
    const target = active ? 1 : 0;
    const s = THREE.MathUtils.lerp(g.scale.x / pieceScale, target, k);
    g.scale.setScalar(Math.max(s * pieceScale, 0.0001));
    g.position.y = THREE.MathUtils.lerp(
      g.position.y,
      active ? PEDESTAL_TOP : PEDESTAL_TOP - 0.55,
      k,
    );
    g.visible = g.scale.x > 0.015;
  });

  return (
    <group
      ref={ref}
      position={[0, PEDESTAL_TOP - 0.55, 0]}
      scale={[0.0001, 0.0001, 0.0001]}
    >
      {children}
    </group>
  );
}

/**
 * The showroom stage — pedestal, brass rim, slow rotation.
 */
export function Stage({
  children,
  isLight,
}: {
  children: ReactNode;
  isLight: boolean;
}) {
  const ref = useRef<Group>(null);

  useFrame((_, delta) => {
    if (ref.current) ref.current.rotation.y += delta * 0.14;
  });

  return (
    <group ref={ref}>
      {/* pedestal — truncated stone cone with brass rim */}
      <mesh position={[0, 0.09, 0]}>
        <cylinderGeometry args={[1.5, 1.72, 0.18, 64]} />
        <meshStandardMaterial
          color={isLight ? "#d9d2c4" : "#241d16"}
          roughness={0.85}
          metalness={0.05}
        />
      </mesh>
      <mesh position={[0, 0.18, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[1.49, 0.018, 12, 96]} />
        <meshStandardMaterial
          color={GOLD}
          roughness={0.25}
          metalness={0.9}
          emissive={GOLD}
          emissiveIntensity={0.18}
        />
      </mesh>

      {children}
    </group>
  );
}