"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import type { Group } from "three";

const GOLD = "#c4a882";
const DEPTH = 0.5;

type Pt = [number, number];

/**
 * The Tarz mark extruded in 3D — traced 1:1 from the brand logo
 * ("Final Tarz Logo Colored.png"). Every stroke and every 45°
 * mitered cut sits exactly where the flat logo puts it.
 * Scale: 1 unit = 100px of the 1200px master, centred on the
 * icon's optical centre (599, 458), Y flipped (screen → world).
 */
const STROKES: Pt[][] = [
  // right spine — tall bar, 45° cuts at head and foot
  [[-0.35, 3.69], [0.79, 4.13], [0.79, -1.12], [-0.35, -1.56]],
  // left bracket — thick top rail + thin drop, 45° cut foot
  [
    [-3.67, -0.13], [-0.48, -0.13], [-0.48, -0.71], [-3.38, -0.71],
    [-3.38, -2.68], [-3.67, -2.97],
  ],
  // right bracket — mirror of the left
  [
    [1.62, -0.13], [3.67, -0.13], [3.67, -2.25], [3.38, -2.54],
    [3.38, -0.57], [1.62, -0.57],
  ],
  // lower zig-zag — step out, drop, return
  [
    [-0.57, -2.1], [2.83, -2.1], [2.41, -2.54], [0.01, -2.54],
    [0.01, -4.09], [-3.67, -4.09], [-3.36, -3.8], [-0.57, -3.8],
  ],
];

// the gold sun — upper-left disc (center 493.5, 358 / r 58 in master px)
const CIRCLE = { x: -1.055, y: 1.0, r: 0.58 };

export default function BracketMotif({
  isLight = false,
}: {
  isLight?: boolean;
}) {
  const group = useRef<Group>(null);
  const ink = isLight ? "#1c1410" : "#f5f1ec";

  const geoms = useMemo(
    () =>
      STROKES.map((pts) => {
        const shape = new THREE.Shape();
        shape.moveTo(pts[0][0], pts[0][1]);
        for (let i = 1; i < pts.length; i++) {
          shape.lineTo(pts[i][0], pts[i][1]);
        }
        shape.closePath();
        const g = new THREE.ExtrudeGeometry(shape, {
          depth: DEPTH,
          bevelEnabled: true,
          bevelThickness: 0.03,
          bevelSize: 0.03,
          bevelSegments: 2,
        });
        g.translate(0, 0, -DEPTH / 2); // centre on z
        return g;
      }),
    [],
  );

  useFrame((_, delta) => {
    if (group.current) {
      group.current.rotation.y += delta * 0.22;
    }
  });

  return (
    <group ref={group} scale={0.3} position={[0, 0.15, 0]}>
      {geoms.map((g, i) => (
        <mesh key={i} geometry={g}>
          <meshStandardMaterial color={ink} roughness={0.35} metalness={0.5} />
        </mesh>
      ))}

      {/* gold sun disc — matches the extrusion depth incl. bevel */}
      <mesh position={[CIRCLE.x, CIRCLE.y, 0]} rotation-x={Math.PI / 2}>
        <cylinderGeometry args={[CIRCLE.r, CIRCLE.r, DEPTH + 0.06, 48]} />
        <meshStandardMaterial
          color={GOLD}
          roughness={0.2}
          metalness={0.6}
          emissive={GOLD}
          emissiveIntensity={0.5}
        />
      </mesh>
    </group>
  );
}