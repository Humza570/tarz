"use client";

import { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import {
  Float,
  Environment,
  Lightformer,
  ContactShadows,
  PerspectiveCamera,
} from "@react-three/drei";
import { EffectComposer, Bloom } from "@react-three/postprocessing";
import { useTheme } from "next-themes";
import BracketMotif from "./BracketMotif";

/**
 * Hero scene — the Tarz bracket motif floating over the studio floor.
 * Environment is built from Lightformers (fully offline, no HDR fetch),
 * tinted to the studio's warm palette in both themes.
 */
export default function HeroScene() {
  const { resolvedTheme } = useTheme();
  const isLight = resolvedTheme === "light";
  const bg = isLight ? "#f4f0e7" : "#14110d";

  return (
    <Canvas
      dpr={1}
      gl={{ antialias: false, powerPreference: "high-performance" }}
      className="!absolute inset-0"
    >
      <PerspectiveCamera makeDefault position={[0, 0.4, 6.5]} fov={40} />
      <color attach="background" args={[bg]} />
      <fog attach="fog" args={[bg, 6, 14]} />

      <ambientLight intensity={isLight ? 0.75 : 0.4} />
      <directionalLight
        position={[4, 6, 4]}
        intensity={isLight ? 1.6 : 1.2}
        color="#f3efe6"
      />
      <pointLight position={[-3, -2, 2]} intensity={0.6} color="#c2a278" />

      <Suspense fallback={null}>
        <Float speed={1.4} rotationIntensity={0.5} floatIntensity={0.5}>
          <BracketMotif isLight={isLight} />
        </Float>

        {/* offline studio environment — warm key + soft gold rim */}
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
          position={[0, -1.6, 0]}
          opacity={isLight ? 0.32 : 0.5}
          scale={10}
          blur={2.5}
          far={4}
          resolution={256}
          frames={1}
          color="#000000"
        />
      </Suspense>

      <EffectComposer multisampling={0}>
        <Bloom
          intensity={0.5}
          luminanceThreshold={0.35}
          luminanceSmoothing={0.9}
          mipmapBlur={false}
        />
      </EffectComposer>
    </Canvas>
  );
}
