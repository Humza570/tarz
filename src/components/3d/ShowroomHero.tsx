"use client";

import { Suspense, useEffect, useRef, useState, useSyncExternalStore, type ReactNode } from "react";
import Link from "next/link";
import { Canvas, useFrame } from "@react-three/fiber";
import {
  RoundedBox,
  Cylinder,
  Environment,
  Lightformer,
  ContactShadows,
  Sparkles,
} from "@react-three/drei";
import { EffectComposer, Bloom } from "@react-three/postprocessing";
import { useTheme } from "next-themes";
import type { Group } from "three";
import { Stage, StagePiece } from "./ShowroomStage";

/* ---------------- material tokens (subset for hero pieces) ---------------- */
const M = {
  walnut: { color: "#5b3a24", roughness: 0.55 },
  cognac: { color: "#9a5632", roughness: 0.45 },
  brass: { color: "#c2a278", roughness: 0.28, metalness: 0.9 },
  stone: { color: "#d8cfc0", roughness: 0.95 },
  boucle: { color: "#e8e2d4", roughness: 1 },
};
type Mat = keyof typeof M;
const Mat3d = ({ m }: { m: Mat }) => <meshStandardMaterial {...M[m]} />;

const leg = (x: number, z: number, h = 0.16, r = 0.04, m: Mat = "walnut") => (
  <Cylinder key={`${x}${z}`} args={[r, r * 0.66, h, 12]} position={[x, h / 2, z]}>
    <Mat3d m={m} />
  </Cylinder>
);

/* ---------------- hero display models (adapted from the product viewer) ---------------- */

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

/* ---------------- the rotating showcase pieces ---------------- */

const PIECES = [
  {
    slug: "aura-sofa",
    name: "Aura Three-Seater Sofa",
    code: "TZ-101",
    price: 185000,
    scale: 0.92,
    Comp: Sofa,
  },
  {
    slug: "nordic-lounge",
    name: "Nordic Lounge & Ottoman",
    code: "TZ-105",
    price: 72000,
    scale: 1.05,
    Comp: LoungeChair,
  },
  {
    slug: "asher-coffee",
    name: "Asher Coffee Table",
    code: "TZ-302",
    price: 32500,
    scale: 1.15,
    Comp: CoffeeTable,
  },
  {
    slug: "halo-lamp",
    name: "Halo Arch Floor Lamp",
    code: "TZ-404",
    price: 18500,
    scale: 1.0,
    Comp: FloorLamp,
  },
];

const formatPKR = (n: number) =>
  `PKR ${n.toLocaleString("en-PK")}`;

const CYCLE_MS = 7000;

/* ---------------- scene ---------------- */

function Scene({ isLight, active }: { isLight: boolean; active: number }) {
  const bg = isLight ? "#f4f0e7" : "#12100c";

  return (
    <>
      <color attach="background" args={[bg]} />
      <fog attach="fog" args={[bg, 7, 15]} />

      <ambientLight intensity={isLight ? 0.7 : 0.35} />
      <directionalLight
        position={[4, 6, 3]}
        intensity={isLight ? 1.5 : 1.1}
        color="#f3efe6"
      />
      <pointLight position={[-3, 2, 3]} intensity={0.5} color="#c2a278" />

      <Suspense fallback={null}>
        {/* floor disc catching the studio light */}
        <mesh position={[0, -0.001, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <circleGeometry args={[9, 48]} />
          <meshStandardMaterial
            color={isLight ? "#eae4d6" : "#161310"}
            roughness={0.95}
          />
        </mesh>

        <Stage isLight={isLight}>
          {PIECES.map((p, i) => (
            <StagePiece key={p.slug} active={i === active} pieceScale={p.scale}>
              <p.Comp />
            </StagePiece>
          ))}
        </Stage>

        {/* warm gold dust drifting through the light */}
        <Sparkles
          count={70}
          scale={[7, 4.5, 7]}
          size={2.6}
          speed={0.25}
          color="#c2a278"
          position={[0, 1.7, 0]}
          opacity={isLight ? 0.35 : 0.55}
        />

        <Environment resolution={128}>
          <Lightformer
            intensity={isLight ? 2.4 : 2}
            position={[0, 5, 0]}
            rotation-x={Math.PI / 2}
            scale={[9, 9, 1]}
            color="#fff6e6"
          />
          <Lightformer
            intensity={1.4}
            position={[-5, 1, -1]}
            rotation-y={Math.PI / 2}
            scale={[7, 3, 1]}
            color="#c2a278"
          />
          <Lightformer
            intensity={0.9}
            position={[5, 0, 1]}
            rotation-y={-Math.PI / 2}
            scale={[7, 3, 1]}
            color="#f3efe6"
          />
        </Environment>

        <ContactShadows
          position={[0, 0.185, 0]}
          opacity={isLight ? 0.3 : 0.45}
          scale={4.5}
          blur={1.8}
          far={1.6}
          resolution={256}
          frames={1}
          color="#000000"
        />
      </Suspense>

      <EffectComposer multisampling={0}>
        <Bloom
          intensity={0.55}
          luminanceThreshold={0.5}
          luminanceSmoothing={0.9}
          mipmapBlur={false}
        />
      </EffectComposer>
    </>
  );
}

/* ---------------- component ---------------- */

const subscribeNoop = () => () => {};
const useMounted = () =>
  useSyncExternalStore(
    subscribeNoop,
    () => true,
    () => false,
  );

export default function ShowroomHero() {
  const [active, setActive] = useState(0);
  const { resolvedTheme } = useTheme();
  const mounted = useMounted();
  const isLight = mounted && resolvedTheme === "light";
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    timer.current = setInterval(() => {
      setActive((i) => (i + 1) % PIECES.length);
    }, CYCLE_MS);
    return () => {
      if (timer.current) clearInterval(timer.current);
    };
  }, []);

  const piece = PIECES[active];
  const textCls = isLight ? "text-ink" : "text-bone";
  const dimCls = isLight ? "text-ink/60" : "text-bone-dim";

  return (
    <section className="relative h-screen w-full overflow-hidden bg-ink">
      <Canvas
        dpr={1}
        gl={{ antialias: false, powerPreference: "high-performance" }}
        camera={{ position: [4.4, 2.1, 5.4], fov: 38 }}
        onCreated={({ camera }) => camera.lookAt(0, 0.75, 0)}
        className="!absolute inset-0"
      >
        <Scene isLight={isLight} active={active} />
      </Canvas>

      {/* ---- overlay ---- */}
      <div className="pointer-events-none absolute inset-0 flex flex-col justify-between">
        {/* eyebrow */}
        <div className="pt-24 px-6 md:px-10">
          <p className={`font-mono text-xs tracking-[0.35em] uppercase ${isLight ? "text-ink/70" : "text-gold"}`}>
            Tarz Furniture Studio · Lahore
          </p>
        </div>

        {/* headline block, left */}
        <div className="px-6 pb-[13.5rem] md:px-10 md:pb-24 max-w-2xl">
          <h1
            className={`font-display text-5xl md:text-7xl leading-[1.04] italic transition-colors duration-300 ${textCls}`}
          >
            The showroom,
            <br />
            before the showroom.
          </h1>
          <p className={`mt-5 max-w-md text-sm md:text-base ${dimCls}`}>
            Four signature pieces, lit and rotating like they were already in
            your living room. Every price listed. Every piece built to order.
          </p>
          <div className="pointer-events-auto mt-8 flex flex-wrap items-center gap-6">
            <Link
              href="/shop"
              className="inline-flex items-center gap-3 border-b border-gold pb-1 font-mono text-xs tracking-[0.25em] text-gold uppercase transition hover:gap-4"
            >
              Explore the collection
              <span aria-hidden>→</span>
            </Link>
            <Link
              href="/catalogue"
              className={`font-mono text-xs tracking-[0.25em] uppercase underline-offset-4 hover:underline ${dimCls}`}
            >
              Browse the catalogue
            </Link>
          </div>
        </div>
      </div>

      {/* ---- piece card, bottom right ---- */}
      <div className="absolute inset-x-6 bottom-20 border border-line bg-ink/85 p-5 backdrop-blur-md md:inset-x-auto md:right-10 md:bottom-10 md:w-64 md:p-6">
        <p className="font-mono text-[10px] tracking-[0.3em] text-gold uppercase">
          Now on the floor
        </p>
        <div key={piece.slug} className="mt-3">
          <p className={`font-display text-xl leading-tight italic ${textCls}`}>
            {piece.name}
          </p>
          <p className={`mt-1 font-mono text-[10px] tracking-[0.2em] ${dimCls}`}>
            {piece.code} · {formatPKR(piece.price)}
          </p>
        </div>
        <Link
          href={`/shop/${piece.slug}`}
          className="mt-4 inline-flex items-center gap-2 font-mono text-[10px] tracking-[0.25em] text-gold uppercase transition hover:gap-3"
        >
          View piece <span aria-hidden>→</span>
        </Link>

        {/* manual switcher dots */}
        <div className="mt-5 flex items-center gap-2">
          {PIECES.map((p, i) => (
            <button
              key={p.slug}
              type="button"
              onClick={() => {
                setActive(i);
                if (timer.current) clearInterval(timer.current);
              }}
              aria-label={`Show ${p.name}`}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                i === active ? "w-6 bg-gold" : `w-1.5 ${isLight ? "bg-ink/30" : "bg-bone/30"} hover:bg-gold/60`
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}