"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { Environment, Lightformer, Sparkles } from "@react-three/drei";
import { useIsMobile, usePointerRef, usePrefersReducedMotion } from "@/lib/hooks";
import { loadTextureFonts, laptopScreen } from "./three/textures";
import { Designer, createDesignerMaterials } from "./three/designer";
import { Desk, FloatingStudio, createFloatingTextures } from "./three/studio-props";

function Studio({ still, simple }: { still: boolean; simple: boolean }) {
  const pointer = usePointerRef();
  const M = useMemo(() => createDesignerMaterials(), []);
  const T = useMemo(() => createFloatingTextures(), []);
  const screen = useMemo(() => laptopScreen(), []);

  useEffect(
    () => () => {
      Object.values(M).forEach((m) => m.dispose());
      Object.values(T).forEach((t) => t.dispose());
      screen.dispose();
    },
    [M, T, screen],
  );

  return (
    <>
      <ambientLight intensity={0.45} />
      <directionalLight position={[-3, 4, 5]} intensity={2.1} color="#ffd7b0" />
      <directionalLight position={[4, 3, -4]} intensity={2.4} color="#C5A77B" />
      <pointLight position={[0.5, 0.6, 4.5]} intensity={9} color="#ffe6cc" decay={2} />
      <Environment resolution={256} frames={1}>
        <Lightformer form="rect" intensity={2.2} color="#ffd9b0" position={[-4, 3, 4]} scale={[6, 4, 1]} />
        <Lightformer form="rect" intensity={1.4} color="#C5A77B" position={[5, 2, -3]} scale={[4, 6, 1]} />
        <Lightformer form="ring" intensity={1.5} color="#fff2e0" position={[0, 5, 2]} scale={4} />
      </Environment>

      <group position={[0, -2.15, 0]} scale={1.08}>
        <Designer pointer={pointer} still={still} materials={M} />
        <Desk M={M} screen={screen} />
      </group>

      <FloatingStudio T={T} M={M} pointer={pointer} still={still} simple={simple} />

      {!simple && !still && (
        <Sparkles
          count={12}
          scale={[6, 4, 2]}
          size={1.2}
          speed={0.12}
          opacity={0.25}
          color="#C5A77B"
        />
      )}
    </>
  );
}

export default function HeroScene() {
  const [ready, setReady] = useState(false);
  const [visible, setVisible] = useState(true);
  const wrap = useRef<HTMLDivElement>(null);
  const reduced = usePrefersReducedMotion();
  const mobile = useIsMobile();

  useEffect(() => {
    setReady(true);

    loadTextureFonts().catch((error) => {
      console.warn("Texture fonts could not be loaded:", error);
    });
  }, []);

  // Pause rendering while the hero is off-screen.
  useEffect(() => {
    const el = wrap.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={wrap} className="absolute inset-0" aria-hidden="true">
      {ready && (
        <Canvas
          dpr={[1, 1.25]}
          frameloop={visible && !reduced ? "always" : "demand"}
          camera={{
  position: [0, 0.35, mobile ? 12 : 8.6],
  fov: mobile ? 42 : 34,
  near: 0.1,
  far: 50,
}}
          gl={{ antialias: false, alpha: true, powerPreference: "high-performance" }}
          onCreated={({ camera }) => camera.lookAt(0, mobile ? 0.05 : -0.5, 0)}
        >
          <Studio still={reduced} simple={mobile} />
        </Canvas>
      )}
    </div>
  );
}
