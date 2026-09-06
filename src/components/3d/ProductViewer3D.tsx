"use client";

import { Suspense, useState, type JSX } from "react";
import { Canvas } from "@react-three/fiber";
import {
  RoundedBox,
  Cylinder,
  Sphere,
  Torus,
  OrbitControls,
  Environment,
  Lightformer,
  ContactShadows,
  PerspectiveCamera,
} from "@react-three/drei";
import type { ModelType } from "@/lib/products";
import { Pause, Play, RotateCcw } from "lucide-react";

/* ---------------- material tokens ---------------- */
const M = {
  walnut: { color: "#5b3a24", roughness: 0.55 },
  walnutDeep: { color: "#4a2e1b", roughness: 0.5 },
  oak: { color: "#a07a4e", roughness: 0.62 },
  smoked: { color: "#4a3623", roughness: 0.55 },
  ebon: { color: "#262019", roughness: 0.5 },
  ebonSoft: { color: "#3a322a", roughness: 0.6 },
  boucle: { color: "#e8e2d4", roughness: 1 },
  linen: { color: "#b7a99a", roughness: 1 },
  ivory: { color: "#efe9dc", roughness: 1 },
  charcoal: { color: "#3b3833", roughness: 1 },
  terra: { color: "#b06a4f", roughness: 1 },
  cognac: { color: "#9a5632", roughness: 0.45 },
  chestnut: { color: "#5e3620", roughness: 0.5 },
  brass: { color: "#c2a278", roughness: 0.28, metalness: 0.9 },
  steel: { color: "#1d1d1d", roughness: 0.45, metalness: 0.7 },
  stone: { color: "#d8cfc0", roughness: 0.95 },
  white: { color: "#eceae4", roughness: 1 },
  mirror: { color: "#dfe5e8", roughness: 0.06, metalness: 1 },
  cane: { color: "#d9c9a8", roughness: 0.9 },
  leatherDark: { color: "#3a2d22", roughness: 0.7 },
};

type Mat = keyof typeof M;
const Mat3d = ({ m }: { m: Mat }) => <meshStandardMaterial {...M[m]} />;

const leg = (x: number, z: number, h = 0.16, r = 0.04, m: Mat = "walnut") => (
  <Cylinder key={`${x}${z}`} args={[r, r * 0.66, h, 12]} position={[x, h / 2, z]}>
    <Mat3d m={m} />
  </Cylinder>
);

/* ---------------- parametric models (ground = y 0) ---------------- */

function Sofa() {
  return (
    <group>
      {leg(-1.05, -0.4)}
      {leg(1.05, -0.4)}
      {leg(-1.05, 0.4)}
      {leg(1.05, 0.4)}
      <RoundedBox args={[2.3, 0.22, 0.95]} radius={0.03} position={[0, 0.27, 0]}>
        <Mat3d m="walnut" />
      </RoundedBox>
      <RoundedBox args={[1.1, 0.2, 0.88]} radius={0.07} position={[-0.56, 0.48, 0.02]}>
        <Mat3d m="boucle" />
      </RoundedBox>
      <RoundedBox args={[1.1, 0.2, 0.88]} radius={0.07} position={[0.56, 0.48, 0.02]}>
        <Mat3d m="boucle" />
      </RoundedBox>
      <RoundedBox args={[1.06, 0.5, 0.2]} radius={0.08} position={[-0.56, 0.82, -0.36]} rotation={[-0.12, 0, 0]}>
        <Mat3d m="boucle" />
      </RoundedBox>
      <RoundedBox args={[1.06, 0.5, 0.2]} radius={0.08} position={[0.56, 0.82, -0.36]} rotation={[-0.12, 0, 0]}>
        <Mat3d m="boucle" />
      </RoundedBox>
      <RoundedBox args={[0.18, 0.5, 0.95]} radius={0.06} position={[-1.06, 0.5, 0]}>
        <Mat3d m="boucle" />
      </RoundedBox>
      <RoundedBox args={[0.18, 0.5, 0.95]} radius={0.06} position={[1.06, 0.5, 0]}>
        <Mat3d m="boucle" />
      </RoundedBox>
      <RoundedBox args={[0.2, 0.04, 0.97]} radius={0.015} position={[-1.06, 0.77, 0]}>
        <Mat3d m="walnut" />
      </RoundedBox>
      <RoundedBox args={[0.2, 0.04, 0.97]} radius={0.015} position={[1.06, 0.77, 0]}>
        <Mat3d m="walnut" />
      </RoundedBox>
    </group>
  );
}

function Sectional() {
  return (
    <group>
      {[-1.02, 1.02].map((x) => [-0.38, 0.38].map((z) => leg(x, z, 0.14, 0.035, "brass")))}
      <RoundedBox args={[2.2, 0.2, 0.95]} radius={0.03} position={[0, 0.26, -0.25]}>
        <Mat3d m="walnut" />
      </RoundedBox>
      <RoundedBox args={[1.05, 0.65, 0.95]} radius={0.03} position={[-0.58, 0.5, 0.45]}>
        <Mat3d m="walnut" />
      </RoundedBox>
      <RoundedBox args={[1.02, 0.2, 0.85]} radius={0.07} position={[-0.6, 0.46, -0.25]}>
        <Mat3d m="linen" />
      </RoundedBox>
      <RoundedBox args={[1.02, 0.2, 0.85]} radius={0.07} position={[0.52, 0.46, -0.25]}>
        <Mat3d m="linen" />
      </RoundedBox>
      <RoundedBox args={[0.75, 0.2, 0.8]} radius={0.07} position={[-0.58, 0.66, 0.45]}>
        <Mat3d m="linen" />
      </RoundedBox>
      <RoundedBox args={[2.1, 0.55, 0.22]} radius={0.08} position={[0, 0.66, -0.66]} rotation={[-0.1, 0, 0]}>
        <Mat3d m="linen" />
      </RoundedBox>
      <RoundedBox args={[0.3, 0.55, 0.95]} radius={0.06} position={[1.0, 0.66, -0.25]}>
        <Mat3d m="linen" />
      </RoundedBox>
      <RoundedBox args={[0.95, 0.55, 0.22]} radius={0.08} position={[-0.6, 1.0, 0.45]} rotation={[-0.1, 0, 0]}>
        <Mat3d m="linen" />
      </RoundedBox>
    </group>
  );
}

function LoungeChair() {
  return (
    <group>
      {leg(-0.36, -0.3, 0.42, 0.035)}
      {leg(0.36, -0.3, 0.42, 0.035)}
      {leg(-0.36, 0.34, 0.36, 0.032)}
      {leg(0.36, 0.34, 0.36, 0.032)}
      <RoundedBox args={[0.8, 0.13, 0.74]} radius={0.05} position={[0, 0.48, 0]}>
        <Mat3d m="cognac" />
      </RoundedBox>
      <RoundedBox args={[0.78, 0.72, 0.14]} radius={0.06} position={[0, 0.85, -0.32]} rotation={[-0.24, 0, 0]}>
        <Mat3d m="cognac" />
      </RoundedBox>
      <RoundedBox args={[0.6, 0.16, 0.12]} radius={0.05} position={[0, 1.13, -0.43]} rotation={[-0.24, 0, 0]}>
        <Mat3d m="cognac" />
      </RoundedBox>
      <RoundedBox args={[0.06, 0.06, 0.72]} radius={0.02} position={[-0.36, 0.44, 0.02]}>
        <Mat3d m="walnut" />
      </RoundedBox>
      <RoundedBox args={[0.06, 0.06, 0.72]} radius={0.02} position={[0.36, 0.44, 0.02]}>
        <Mat3d m="walnut" />
      </RoundedBox>
      {/* ottoman */}
      <group position={[1.0, 0, 0.05]}>
        {leg(-0.2, -0.2, 0.3, 0.028)}
        {leg(0.2, -0.2, 0.3, 0.028)}
        {leg(-0.2, 0.2, 0.3, 0.028)}
        {leg(0.2, 0.2, 0.3, 0.028)}
        <RoundedBox args={[0.52, 0.24, 0.5]} radius={0.06} position={[0, 0.4, 0]}>
          <Mat3d m="cognac" />
        </RoundedBox>
      </group>
    </group>
  );
}

function CaneChair() {
  const slats = [-0.06, 0.08, 0.22];
  return (
    <group>
      {leg(-0.2, -0.2, 0.44, 0.022, "oak")}
      {leg(0.2, -0.2, 0.44, 0.022, "oak")}
      <Cylinder args={[0.022, 0.018, 0.78, 12]} position={[-0.2, 0.55, 0.16]} rotation={[0.14, 0, 0]}>
        <Mat3d m="oak" />
      </Cylinder>
      <Cylinder args={[0.022, 0.018, 0.78, 12]} position={[0.2, 0.55, 0.16]} rotation={[0.14, 0, 0]}>
        <Mat3d m="oak" />
      </Cylinder>
      <RoundedBox args={[0.46, 0.07, 0.48]} radius={0.03} position={[0, 0.46, 0]}>
        <Mat3d m="terra" />
      </RoundedBox>
      <RoundedBox args={[0.46, 0.52, 0.035]} radius={0.012} position={[0, 0.76, 0.21]} rotation={[0.14, 0, 0]}>
        <Mat3d m="oak" />
      </RoundedBox>
      {slats.map((y) => (
        <RoundedBox key={y} args={[0.4, 0.09, 0.02]} radius={0.008} position={[0, y + 0.52, 0.23]} rotation={[0.14, 0, 0]}>
          <Mat3d m="cane" />
        </RoundedBox>
      ))}
    </group>
  );
}

function OfficeChair() {
  return (
    <group>
      {[0, 1, 2, 3, 4].map((i) => {
        const a = (i / 5) * Math.PI * 2;
        return (
          <RoundedBox key={i} args={[0.34, 0.035, 0.05]} radius={0.015}
            position={[Math.cos(a) * 0.17, 0.05, Math.sin(a) * 0.17]} rotation={[0, -a, 0]}>
            <Mat3d m="brass" />
          </RoundedBox>
        );
      })}
      <Cylinder args={[0.028, 0.028, 0.38, 12]} position={[0, 0.26, 0]}>
        <Mat3d m="brass" />
      </Cylinder>
      <RoundedBox args={[0.6, 0.12, 0.58]} radius={0.05} position={[0, 0.5, 0]}>
        <Mat3d m="chestnut" />
      </RoundedBox>
      <RoundedBox args={[0.56, 0.8, 0.14]} radius={0.06} position={[0, 1.02, -0.25]} rotation={[-0.08, 0, 0]}>
        <Mat3d m="chestnut" />
      </RoundedBox>
      {[-0.32, 0.32].map((x) => (
        <group key={x}>
          <Cylinder args={[0.02, 0.02, 0.22, 8]} position={[x, 0.66, -0.02]}>
            <Mat3d m="brass" />
          </Cylinder>
          <RoundedBox args={[0.06, 0.03, 0.3]} radius={0.01} position={[x, 0.78, 0.02]}>
            <Mat3d m="brass" />
          </RoundedBox>
        </group>
      ))}
    </group>
  );
}

function Bed() {
  return (
    <group>
      <RoundedBox args={[2.0, 0.22, 2.1]} radius={0.03} position={[0, 0.16, 0]}>
        <Mat3d m="walnut" />
      </RoundedBox>
      {[-0.66, 0, 0.66].map((x, i) => (
        <RoundedBox key={x} args={[0.62, i === 1 ? 1.05 : 0.95, 0.14]} radius={0.05}
          position={[x, 0.72, -1.04]}>
          <Mat3d m="ivory" />
        </RoundedBox>
      ))}
      <RoundedBox args={[1.86, 0.24, 1.98]} radius={0.05} position={[0, 0.42, 0]}>
        <Mat3d m="white" />
      </RoundedBox>
      <RoundedBox args={[0.76, 0.14, 0.46]} radius={0.06} position={[-0.42, 0.6, -0.72]}>
        <Mat3d m="ivory" />
      </RoundedBox>
      <RoundedBox args={[0.76, 0.14, 0.46]} radius={0.06} position={[0.42, 0.6, -0.72]}>
        <Mat3d m="ivory" />
      </RoundedBox>
      <RoundedBox args={[1.86, 0.05, 1.05]} radius={0.02} position={[0, 0.56, 0.42]}>
        <Mat3d m="linen" />
      </RoundedBox>
    </group>
  );
}

function PlatformBed() {
  return (
    <group>
      <RoundedBox args={[1.66, 1.05, 0.09]} radius={0.03} position={[0, 0.68, -0.95]}>
        <Mat3d m="walnut" />
      </RoundedBox>
      <RoundedBox args={[1.56, 0.3, 1.95]} radius={0.04} position={[0, 0.18, 0]}>
        <Mat3d m="charcoal" />
      </RoundedBox>
      <RoundedBox args={[1.46, 0.22, 1.85]} radius={0.05} position={[0, 0.44, 0]}>
        <Mat3d m="white" />
      </RoundedBox>
      <RoundedBox args={[0.62, 0.13, 0.4]} radius={0.05} position={[-0.34, 0.6, -0.66]}>
        <Mat3d m="charcoal" />
      </RoundedBox>
      <RoundedBox args={[0.62, 0.13, 0.4]} radius={0.05} position={[0.34, 0.6, -0.66]}>
        <Mat3d m="charcoal" />
      </RoundedBox>
    </group>
  );
}

function Nightstand() {
  return (
    <group>
      {leg(-0.19, -0.14, 0.2)}
      {leg(0.19, -0.14, 0.2)}
      {leg(-0.19, 0.14, 0.2)}
      {leg(0.19, 0.14, 0.2)}
      <RoundedBox args={[0.48, 0.4, 0.4]} radius={0.02} position={[0, 0.42, 0]}>
        <Mat3d m="walnut" />
      </RoundedBox>
      {[0.32, 0.5].map((y) => (
        <RoundedBox key={y} args={[0.42, 0.15, 0.025]} radius={0.008} position={[0, y, 0.21]}>
          <Mat3d m="walnutDeep" />
        </RoundedBox>
      ))}
      {[0.32, 0.5].map((y) => (
        <Sphere key={y} args={[0.024, 16, 16]} position={[0, y, 0.24]}>
          <Mat3d m="brass" />
        </Sphere>
      ))}
      <RoundedBox args={[0.5, 0.025, 0.42]} radius={0.008} position={[0, 0.63, 0]}>
        <Mat3d m="walnutDeep" />
      </RoundedBox>
    </group>
  );
}

function Dresser() {
  return (
    <group>
      <RoundedBox args={[1.4, 0.12, 0.44]} radius={0.015} position={[0, 0.06, 0]}>
        <Mat3d m="walnutDeep" />
      </RoundedBox>
      <RoundedBox args={[1.5, 0.66, 0.45]} radius={0.02} position={[0, 0.46, 0]}>
        <Mat3d m="walnut" />
      </RoundedBox>
      <RoundedBox args={[1.52, 0.04, 0.47]} radius={0.01} position={[0, 0.81, 0]}>
        <Mat3d m="walnutDeep" />
      </RoundedBox>
      {[-0.36, 0.36].map((x) =>
        [0.22, 0.44, 0.66].map((y) => (
          <group key={`${x}${y}`}>
            <RoundedBox args={[0.68, 0.17, 0.025]} radius={0.008} position={[x, y, 0.23]}>
              <Mat3d m="walnutDeep" />
            </RoundedBox>
            <Cylinder args={[0.014, 0.014, 0.26, 10]} position={[x, y, 0.26]} rotation={[0, 0, Math.PI / 2]}>
              <Mat3d m="brass" />
            </Cylinder>
          </group>
        )),
      )}
    </group>
  );
}

function Wardrobe() {
  const doors = [-0.72, -0.24, 0.24, 0.72];
  return (
    <group>
      <RoundedBox args={[1.95, 2.1, 0.6]} radius={0.02} position={[0, 1.08, 0]}>
        <Mat3d m="smoked" />
      </RoundedBox>
      {doors.map((x) => (
        <RoundedBox key={x} args={[0.44, 1.98, 0.03]} radius={0.008} position={[x, 1.08, 0.31]}>
          <Mat3d m="smoked" />
        </RoundedBox>
      ))}
      {doors.map((x) =>
        [-0.15, -0.05, 0.05, 0.15].map((dx) => (
          <RoundedBox key={`${x}${dx}`} args={[0.014, 1.92, 0.02]} radius={0.004}
            position={[x + dx, 1.08, 0.335]}>
            <Mat3d m="ebon" />
          </RoundedBox>
        )),
      )}
      {[-0.49, 0.49].map((x) => (
        <Cylinder key={x} args={[0.012, 0.012, 0.8, 10]} position={[x, 1.15, 0.35]}>
          <Mat3d m="brass" />
        </Cylinder>
      ))}
      <RoundedBox args={[1.98, 0.04, 0.63]} radius={0.01} position={[0, 2.14, 0]}>
        <Mat3d m="ebon" />
      </RoundedBox>
    </group>
  );
}

function DiningTable() {
  return (
    <group>
      <RoundedBox args={[2.2, 0.08, 1.0]} radius={0.03} position={[0, 0.72, 0]}>
        <Mat3d m="walnut" />
      </RoundedBox>
      {[-0.85, 0.85].map((x) => (
        <RoundedBox key={x} args={[0.08, 0.7, 0.55]} radius={0.02} position={[x, 0.35, 0]}>
          <Mat3d m="steel" />
        </RoundedBox>
      ))}
      <RoundedBox args={[2.1, 0.03, 0.4]} radius={0.01} position={[0, 0.08, 0]}>
        <Mat3d m="steel" />
      </RoundedBox>
    </group>
  );
}

function CoffeeTable() {
  return (
    <group>
      <Cylinder args={[0.62, 0.62, 0.06, 40]} position={[0, 0.42, 0]} scale={[1, 1, 0.78]}>
        <Mat3d m="stone" />
      </Cylinder>
      <RoundedBox args={[1.12, 0.32, 0.09]} radius={0.03} position={[0, 0.17, 0]} rotation={[0, 0.7, 0]}>
        <Mat3d m="walnut" />
      </RoundedBox>
      <RoundedBox args={[1.12, 0.32, 0.09]} radius={0.03} position={[0, 0.17, 0]} rotation={[0, -0.7, 0]}>
        <Mat3d m="walnut" />
      </RoundedBox>
    </group>
  );
}

function Console() {
  return (
    <group>
      <Cylinder args={[0.55, 0.55, 0.05, 40]} position={[0, 0.84, 0]} scale={[1, 1, 0.55]}>
        <Mat3d m="walnut" />
      </Cylinder>
      {[-4, -3, -2, -1, 0, 1, 2, 3, 4].map((i) => (
        <RoundedBox key={i} args={[0.035, 0.2, 0.26]} radius={0.006}
          position={[i * 0.095, 0.7, 0.12]}>
          <Mat3d m="walnutDeep" />
        </RoundedBox>
      ))}
      {[-0.44, -0.2, 0.2, 0.44].map((x) => (
        <Cylinder key={x} args={[0.022, 0.016, 0.62, 12]} position={[x, 0.31, 0]}>
          <Mat3d m="brass" />
        </Cylinder>
      ))}
    </group>
  );
}

function Desk() {
  return (
    <group>
      <RoundedBox args={[1.35, 0.05, 0.62]} radius={0.015} position={[0, 0.74, 0]}>
        <Mat3d m="oak" />
      </RoundedBox>
      <RoundedBox args={[0.85, 0.02, 0.4]} radius={0.006} position={[0.1, 0.77, 0]}>
        <Mat3d m="leatherDark" />
      </RoundedBox>
      <RoundedBox args={[0.7, 0.13, 0.025]} radius={0.008} position={[-0.28, 0.61, 0.31]}>
        <Mat3d m="oak" />
      </RoundedBox>
      <Cylinder args={[0.013, 0.013, 0.2, 10]} position={[-0.28, 0.61, 0.34]} rotation={[0, 0, Math.PI / 2]}>
        <Mat3d m="brass" />
      </Cylinder>
      {leg(-0.6, -0.25, 0.72, 0.03, "oak")}
      {leg(0.6, -0.25, 0.72, 0.03, "oak")}
      {leg(-0.6, 0.25, 0.72, 0.03, "oak")}
      {leg(0.6, 0.25, 0.72, 0.03, "oak")}
    </group>
  );
}

function TvConsole() {
  return (
    <group>
      {[-0.88, 0.88].map((x) => [-0.17, 0.17].map((z) => (
        <Cylinder key={`${x}${z}`} args={[0.03, 0.026, 0.12, 12]} position={[x, 0.06, z]}>
          <Mat3d m="brass" />
        </Cylinder>
      )))}
      <RoundedBox args={[1.9, 0.4, 0.42]} radius={0.02} position={[0, 0.32, 0]}>
        <Mat3d m="ebon" />
      </RoundedBox>
      {[-7, -6, -5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
        <RoundedBox key={i} args={[0.062, 0.34, 0.02]} radius={0.006}
          position={[i * 0.125, 0.32, 0.215]}>
          <Mat3d m="ebonSoft" />
        </RoundedBox>
      ))}
      <RoundedBox args={[1.94, 0.03, 0.45]} radius={0.008} position={[0, 0.53, 0]}>
        <Mat3d m="ebonSoft" />
      </RoundedBox>
    </group>
  );
}

function Bookshelf() {
  const shelves = [0.2, 0.6, 1.0, 1.4, 1.8];
  const books: { p: [number, number, number]; s: [number, number, number]; m: Mat }[] = [
    { p: [-0.3, 0.68, 0], s: [0.045, 0.28, 0.2], m: "walnutDeep" },
    { p: [-0.24, 0.67, 0], s: [0.06, 0.26, 0.2], m: "chestnut" },
    { p: [-0.17, 0.69, 0], s: [0.05, 0.3, 0.2], m: "ebon" },
    { p: [0.22, 1.09, 0], s: [0.07, 0.32, 0.22], m: "cognac" },
    { p: [0.31, 1.08, 0], s: [0.05, 0.3, 0.22], m: "linen" },
    { p: [-0.28, 1.5, 0], s: [0.05, 0.3, 0.2], m: "smoked" },
    { p: [-0.2, 1.51, 0], s: [0.06, 0.32, 0.2], m: "terra" },
  ];
  return (
    <group>
      {shelves.map((y) => (
        <RoundedBox key={y} args={[0.95, 0.045, 0.32]} radius={0.008} position={[0, y, 0]}>
          <Mat3d m="walnut" />
        </RoundedBox>
      ))}
      {[-0.44, 0.44].map((x) => [-0.13, 0.13].map((z) => (
        <Cylinder key={`${x}${z}`} args={[0.014, 0.014, 1.66, 10]} position={[x, 1.0, z]}>
          <Mat3d m="brass" />
        </Cylinder>
      )))}
      {books.map((b, i) => (
        <RoundedBox key={i} args={b.s} radius={0.006} position={[b.p[0], b.p[1] + 0.02, b.p[2]]}>
          <Mat3d m={b.m} />
        </RoundedBox>
      ))}
    </group>
  );
}

function Sideboard() {
  return (
    <group>
      {[-0.78, 0.78].map((x) => [-0.16, 0.16].map((z) => (
        <Cylinder key={`${x}${z}`} args={[0.026, 0.02, 0.24, 12]} position={[x, 0.12, z]}>
          <Mat3d m="brass" />
        </Cylinder>
      )))}
      <RoundedBox args={[1.75, 0.55, 0.45]} radius={0.02} position={[0, 0.52, 0]}>
        <Mat3d m="ebon" />
      </RoundedBox>
      <RoundedBox args={[1.78, 0.05, 0.48]} radius={0.01} position={[0, 0.82, 0]}>
        <Mat3d m="stone" />
      </RoundedBox>
      {[-0.45, 0.45].map((x) =>
        [0.3, 0.38, 0.46, 0.54, 0.62, 0.7].map((y) => (
          <RoundedBox key={`${x}${y}`} args={[0.78, 0.03, 0.02]} radius={0.005}
            position={[x, y, 0.235]}>
            <Mat3d m="ebonSoft" />
          </RoundedBox>
        )),
      )}
    </group>
  );
}

function FloorLamp() {
  return (
    <group>
      <Cylinder args={[0.17, 0.19, 0.05, 28]} position={[-0.38, 0.025, 0]}>
        <Mat3d m="stone" />
      </Cylinder>
      <Cylinder args={[0.02, 0.02, 1.25, 12]} position={[-0.38, 0.67, 0]}>
        <Mat3d m="brass" />
      </Cylinder>
      <Cylinder args={[0.02, 0.02, 0.4, 12]} position={[-0.19, 1.28, 0]} rotation={[0, 0, Math.PI / 2]}>
        <Mat3d m="brass" />
      </Cylinder>
      <Cylinder args={[0.016, 0.016, 0.2, 12]} position={[0, 1.18, 0]}>
        <Mat3d m="brass" />
      </Cylinder>
      <Cylinder args={[0.24, 0.2, 0.34, 28, 1, true]} position={[0, 1.0, 0]}>
        <meshStandardMaterial color="#efe9dc" roughness={1} side={2} />
      </Cylinder>
      <pointLight position={[0, 0.95, 0]} intensity={2.4} color="#ffdf9e" distance={3} />
      <Cylinder args={[0.2, 0.2, 0.01, 24]} position={[0, 0.83, 0]}>
        <meshStandardMaterial color="#fff2cc" emissive="#ffdf9e" emissiveIntensity={2.2} />
      </Cylinder>
    </group>
  );
}

function Mirror() {
  return (
    <group rotation={[-0.1, 0, 0]} position={[0, 0, 0.05]}>
      <RoundedBox args={[0.74, 1.7, 0.03]} radius={0.012} position={[0, 0.9, 0]}>
        <Mat3d m="mirror" />
      </RoundedBox>
      <Torus args={[0.37, 0.016, 12, 32, Math.PI]} position={[0, 1.72, 0]}>
        <Mat3d m="brass" />
      </Torus>
      {[-0.37, 0.37].map((x) => (
        <Cylinder key={x} args={[0.016, 0.016, 1.72, 10]} position={[x, 0.87, 0]}>
          <Mat3d m="brass" />
        </Cylinder>
      ))}
      <Cylinder args={[0.016, 0.016, 0.74, 10]} position={[0, 0.02, 0]} rotation={[0, 0, Math.PI / 2]}>
        <Mat3d m="brass" />
      </Cylinder>
    </group>
  );
}

/* ---------------- registry ---------------- */
const REGISTRY: Record<ModelType, { Comp: () => JSX.Element; dist: number; target: number }> = {
  sofa: { Comp: Sofa, dist: 3.6, target: 0.55 },
  sectional: { Comp: Sectional, dist: 4.3, target: 0.6 },
  "lounge-chair": { Comp: LoungeChair, dist: 2.8, target: 0.6 },
  "cane-chair": { Comp: CaneChair, dist: 2.3, target: 0.55 },
  "office-chair": { Comp: OfficeChair, dist: 2.7, target: 0.65 },
  bed: { Comp: Bed, dist: 4.1, target: 0.55 },
  "platform-bed": { Comp: PlatformBed, dist: 3.9, target: 0.5 },
  nightstand: { Comp: Nightstand, dist: 1.7, target: 0.42 },
  dresser: { Comp: Dresser, dist: 2.7, target: 0.5 },
  wardrobe: { Comp: Wardrobe, dist: 3.8, target: 1.05 },
  "dining-table": { Comp: DiningTable, dist: 3.9, target: 0.5 },
  "coffee-table": { Comp: CoffeeTable, dist: 2.3, target: 0.3 },
  console: { Comp: Console, dist: 2.7, target: 0.55 },
  desk: { Comp: Desk, dist: 3.0, target: 0.55 },
  "tv-console": { Comp: TvConsole, dist: 3.3, target: 0.35 },
  bookshelf: { Comp: Bookshelf, dist: 3.4, target: 0.95 },
  sideboard: { Comp: Sideboard, dist: 3.1, target: 0.5 },
  "floor-lamp": { Comp: FloorLamp, dist: 3.1, target: 0.9 },
  mirror: { Comp: Mirror, dist: 3.3, target: 0.9 },
};

/* ---------------- viewer ---------------- */
export default function ProductViewer3D({ model }: { model: ModelType }) {
  const [auto, setAuto] = useState(true);
  const [resetKey, setResetKey] = useState(0);
  const cfg = REGISTRY[model];
  const { Comp } = cfg;

  return (
    <div className="relative h-full w-full">
      <Canvas dpr={1} gl={{ antialias: true, alpha: true }} className="!absolute inset-0">
        <PerspectiveCamera
          makeDefault
          position={[cfg.dist * 0.62, cfg.dist * 0.4, cfg.dist]}
          fov={36}
        />
        <ambientLight intensity={0.65} />
        <directionalLight position={[3, 5, 3]} intensity={1.1} color="#f3efe6" />
        <directionalLight position={[-4, 2, -2]} intensity={0.5} color="#c2a278" />

        <Suspense fallback={null}>
          <group key={resetKey}>
            <Comp />
          </group>
          <Environment resolution={128}>
            <Lightformer intensity={2.2} position={[0, 5, 0]} rotation-x={Math.PI / 2} scale={[8, 8, 1]} color="#fff6e6" />
            <Lightformer intensity={1.2} position={[-5, 1, 1]} rotation-y={Math.PI / 2} scale={[6, 2.5, 1]} color="#c2a278" />
            <Lightformer intensity={0.8} position={[5, 0.5, 1]} rotation-y={-Math.PI / 2} scale={[6, 2.5, 1]} color="#f3efe6" />
          </Environment>
          <ContactShadows position={[0, 0, 0]} opacity={0.45} scale={12} blur={2.2} far={3} resolution={256} frames={1} color="#000000" />
        </Suspense>

        <OrbitControls
          key={resetKey}
          makeDefault
          autoRotate={auto}
          autoRotateSpeed={1.0}
          enablePan={false}
          minDistance={cfg.dist * 0.5}
          maxDistance={cfg.dist * 1.7}
          minPolarAngle={Math.PI * 0.15}
          maxPolarAngle={Math.PI * 0.55}
          target={[0, cfg.target, 0]}
        />
      </Canvas>

      {/* overlay UI */}
      <div className="pointer-events-none absolute top-4 left-4 font-mono text-[10px] tracking-[0.28em] text-bone-dim uppercase">
        3D View — drag to rotate
      </div>
      <div className="absolute right-4 bottom-4 flex gap-2">
        <button
          type="button"
          onClick={() => setAuto((v) => !v)}
          aria-label={auto ? "Pause rotation" : "Resume rotation"}
          className="flex h-9 w-9 items-center justify-center border border-line bg-ink/80 text-bone-dim backdrop-blur transition-colors hover:border-gold hover:text-gold"
        >
          {auto ? <Pause size={14} strokeWidth={1.5} /> : <Play size={14} strokeWidth={1.5} />}
        </button>
        <button
          type="button"
          onClick={() => setResetKey((k) => k + 1)}
          aria-label="Reset view"
          className="flex h-9 w-9 items-center justify-center border border-line bg-ink/80 text-bone-dim backdrop-blur transition-colors hover:border-gold hover:text-gold"
        >
          <RotateCcw size={14} strokeWidth={1.5} />
        </button>
      </div>
    </div>
  );
}
