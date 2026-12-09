"use client";

import { useEffect, useMemo, useRef, type MutableRefObject, type ReactNode } from "react";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";
import { Float, RoundedBox } from "@react-three/drei";
import type { PointerState } from "@/lib/hooks";
import * as tx from "./textures";
import type { DesignerMaterials } from "./designer";

type V3 = [number, number, number];

/** Moves its children subtly with the cursor; deeper (closer) objects move more. */
export function Parallax({
  pointer,
  depth,
  still,
  children,
  position,
}: {
  pointer: MutableRefObject<PointerState>;
  depth: number;
  still: boolean;
  children: ReactNode;
  position: V3;
}) {
  const ref = useRef<THREE.Group>(null);
  useFrame((_, dt) => {
    if (still || !ref.current) return;
    const d = Math.min(dt, 0.05);
    ref.current.position.x = THREE.MathUtils.damp(ref.current.position.x, position[0] + pointer.current.x * depth, 3, d);
    ref.current.position.y = THREE.MathUtils.damp(ref.current.position.y, position[1] + pointer.current.y * depth * 0.6, 3, d);
  });
  return (
    <group ref={ref} position={position}>
      {children}
    </group>
  );
}

function Poster({
  texture,
  size,
  frame = "#1a1511",
}: {
  texture: THREE.Texture;
  size: [number, number];
  frame?: string;
}) {
  return (
    <group>
      <mesh>
        <boxGeometry args={[size[0] + 0.05, size[1] + 0.05, 0.03]} />
        <meshStandardMaterial color={frame} roughness={0.4} metalness={0.4} />
      </mesh>
      <mesh position={[0, 0, 0.0165]}>
        <planeGeometry args={size} />
        <meshStandardMaterial map={texture} roughness={0.75} />
      </mesh>
    </group>
  );
}

function BentSheet({ texture, size }: { texture: THREE.Texture; size: [number, number] }) {
  const geo = useMemo(() => {
    const g = new THREE.PlaneGeometry(size[0], size[1], 14, 18);
    const p = g.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i);
      const y = p.getY(i);
      p.setZ(i, Math.sin(x * 3.2) * 0.05 + Math.cos(y * 2.2) * 0.03);
    }
    g.computeVertexNormals();
    return g;
  }, [size]);
  useEffect(() => () => geo.dispose(), [geo]);
  return (
    <mesh geometry={geo}>
      <meshStandardMaterial map={texture} roughness={0.9} side={THREE.DoubleSide} />
    </mesh>
  );
}

function SpinRing({ r, tube, speed, material }: { r: number; tube: number; speed: number; material: THREE.Material }) {
  const ref = useRef<THREE.Mesh>(null);
  useFrame((_, dt) => {
    if (!ref.current) return;
    ref.current.rotation.x += dt * speed;
    ref.current.rotation.y += dt * speed * 0.6;
  });
  return (
    <mesh ref={ref} material={material}>
      <torusGeometry args={[r, tube, 24, 72]} />
    </mesh>
  );
}

export function Desk({ M, screen }: { M: DesignerMaterials; screen: THREE.Texture }) {
  return (
    <group>
      {/* desk top */}
      <RoundedBox args={[5.2, 0.09, 2.1]} radius={0.03} smoothness={3} position={[0, 0.8, 1.35]}>
        <meshStandardMaterial color="#2c1d17" roughness={0.45} metalness={0.1} />
      </RoundedBox>
      <mesh position={[0, 0.755, 2.4]}>
        <boxGeometry args={[5.2, 0.012, 0.012]} />
        <primitive object={M.gold} attach="material" />
      </mesh>
      <mesh position={[0, -0.1, 2.38]}>
        <boxGeometry args={[5.1, 1.7, 0.05]} />
        <meshStandardMaterial color="#1a110d" roughness={0.6} />
      </mesh>
      {/* drawing tablet */}
      <mesh position={[-0.28, 0.86, 1.18]} rotation={[0, 0.05, 0]}>
        <boxGeometry args={[1.0, 0.03, 0.66]} />
        <meshStandardMaterial color="#0f0d0c" roughness={0.35} metalness={0.3} />
      </mesh>
      <mesh position={[-0.28, 0.877, 1.18]} rotation={[-Math.PI / 2, 0, 0.05]}>
        <planeGeometry args={[0.88, 0.54]} />
        <meshStandardMaterial color="#1c1917" roughness={0.3} />
      </mesh>
      {/* laptop */}
      <group position={[1.5, 0.86, 1.0]} rotation={[0, -0.5, 0]}>
        <mesh position={[0, 0.015, 0]}>
          <boxGeometry args={[1.1, 0.03, 0.75]} />
          <meshStandardMaterial color="#3a342f" roughness={0.3} metalness={0.8} />
        </mesh>
        <group position={[0, 0.03, -0.37]} rotation={[-0.22, 0, 0]}>
          <mesh position={[0, 0.36, 0]}>
            <boxGeometry args={[1.1, 0.72, 0.025]} />
            <meshStandardMaterial color="#2b2622" roughness={0.3} metalness={0.8} />
          </mesh>
          <mesh position={[0, 0.36, 0.0135]}>
            <planeGeometry args={[1.02, 0.64]} />
            <meshBasicMaterial map={screen} toneMapped={false} />
          </mesh>
        </group>
      </group>
      {/* mug */}
      <group position={[-1.85, 0.85, 1.35]}>
        <mesh position={[0, 0.12, 0]}>
          <cylinderGeometry args={[0.12, 0.1, 0.24, 32]} />
          <meshStandardMaterial color="#E8B99B" roughness={0.5} />
        </mesh>
        <mesh position={[0, 0.241, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.12, 0.007, 8, 32]} />
          <primitive object={M.gold} attach="material" />
        </mesh>
        <mesh position={[0.14, 0.12, 0]} rotation={[0, 0, 0]}>
          <torusGeometry args={[0.065, 0.012, 8, 20, Math.PI]} />
          <meshStandardMaterial color="#E8B99B" roughness={0.5} />
        </mesh>
      </group>
      {/* pencil cup */}
      <group position={[-1.5, 0.85, 0.75]}>
        <mesh position={[0, 0.1, 0]}>
          <cylinderGeometry args={[0.09, 0.08, 0.2, 24]} />
          <meshStandardMaterial color="#14110f" roughness={0.4} metalness={0.3} />
        </mesh>
        {[-0.03, 0.01, 0.04].map((x, i) => (
          <mesh key={x} position={[x, 0.28, (i - 1) * 0.015]} rotation={[0, 0, (i - 1) * 0.12]}>
            <cylinderGeometry args={[0.009, 0.009, 0.3, 8]} />
            <primitive object={i === 1 ? M.gold : M.inner} attach="material" />
          </mesh>
        ))}
      </group>
    </group>
  );
}

export type FloatingTextures = {
  form: THREE.Texture;
  create: THREE.Texture;
  yora: THREE.Texture;
  ideas: THREE.Texture;
  brand: THREE.Texture;
  palette: THREE.Texture;
  type: THREE.Texture;
  sketch1: THREE.Texture;
  sketch2: THREE.Texture;
};

export function createFloatingTextures(): FloatingTextures {
  return {
    form: tx.posterFORM(),
    create: tx.posterCREATE(),
    yora: tx.posterYORA(),
    ideas: tx.posterIDEAS(),
    brand: tx.brandBoard(),
    palette: tx.paletteCard(),
    type: tx.typeComp(),
    sketch1: tx.sketchSheet(7),
    sketch2: tx.sketchSheet(19),
  };
}

type Item = {
  key: string;
  pos: V3;
  rot: V3;
  depth: number;
  render: () => ReactNode;
  mobile?: boolean;
};

export function FloatingStudio({
  T,
  M,
  pointer,
  still,
  simple,
}: {
  T: FloatingTextures;
  M: DesignerMaterials;
  pointer: MutableRefObject<PointerState>;
  still: boolean;
  simple: boolean;
}) {
  const speed = still ? 0 : 1;
  const items: Item[] = [
    { key: "yora", pos: [-2.15, 0.75, -1.1], rot: [0, 0.32, 0.05], depth: 0.1, mobile: true, render: () => <Poster texture={T.yora} size={[1.15, 1.6]} /> },
    { key: "create", pos: [2.35, 1.1, -0.9], rot: [0, -0.3, -0.05], depth: 0.14, mobile: true, render: () => <Poster texture={T.create} size={[1.0, 1.4]} /> },
    { key: "form", pos: [-2.4, -0.55, 0.1], rot: [0, 0.4, 0.06], depth: 0.26, render: () => <Poster texture={T.form} size={[0.82, 1.15]} /> },
    { key: "ideas", pos: [2.5, 0.5, -0.3], rot: [0, -0.4, -0.04], depth: 0.24, render: () => <Poster texture={T.ideas} size={[0.8, 1.12]} /> },
    { key: "brand", pos: [-1.0, 1.6, -0.7], rot: [0.05, 0.22, 0.04], depth: 0.16, mobile: true, render: () => <Poster texture={T.brand} size={[1.35, 0.93]} /> },
    { key: "palette", pos: [1.15, 1.7, -0.3], rot: [0, -0.25, -0.12], depth: 0.2, render: () => <Poster texture={T.palette} size={[0.5, 0.88]} frame="#C5A77B" /> },
    { key: "sk1", pos: [-1.75, 0.2, 0.8], rot: [0.1, 0.5, -0.18], depth: 0.34, render: () => <BentSheet texture={T.sketch1} size={[0.62, 0.85]} /> },
    { key: "sk2", pos: [1.45, 1.0, 1.0], rot: [-0.1, -0.5, 0.2], depth: 0.36, render: () => <BentSheet texture={T.sketch2} size={[0.56, 0.78]} /> },
    {
      key: "ring1",
      pos: [-1.55, 1.2, 1.0],
      rot: [0, 0, 0],
      depth: 0.38,
      mobile: true,
      render: () => <SpinRing r={0.26} tube={0.045} speed={still ? 0 : 0.5} material={M.gold} />,
    },
    {
      key: "ring2",
      pos: [1.25, -0.55, 1.6],
      rot: [0, 0, 0],
      depth: 0.4,
      render: () => <SpinRing r={0.15} tube={0.03} speed={still ? 0 : -0.7} material={M.gold} />,
    },
    {
      key: "orb",
      pos: [-2.0, 1.6, 0.4],
      rot: [0, 0, 0],
      depth: 0.3,
      render: () => (
        <mesh material={M.gold}>
          <sphereGeometry args={[0.09, 32, 32]} />
        </mesh>
      ),
    },
    {
      key: "pencil",
      pos: [-1.1, -0.55, 1.6],
      rot: [0.4, 0.3, 1.1],
      depth: 0.42,
      render: () => (
        <group>
          <mesh material={M.gold}>
            <cylinderGeometry args={[0.022, 0.022, 0.55, 12]} />
          </mesh>
          <mesh position={[0, -0.33, 0]} rotation={[Math.PI, 0, 0]} material={M.inner}>
            <coneGeometry args={[0.022, 0.1, 12]} />
          </mesh>
        </group>
      ),
    },
  ];

  return (
    <>
      {/* large halo ring behind the designer */}
      <mesh position={[0, 0.45, -2.2]} rotation={[0.1, 0.15, 0]}>
        <torusGeometry args={[1.95, 0.011, 16, 160]} />
        <meshStandardMaterial color="#C5A77B" emissive="#C5A77B" emissiveIntensity={0.35} metalness={1} roughness={0.3} />
      </mesh>
      {items
  .filter((it) =>
    ["yora", "create", "form", "ideas", "ring1"].includes(it.key)
  )
  .filter((it) => !simple || it.mobile)
  .map((it) => (
          <Parallax key={it.key} pointer={pointer} depth={it.depth} still={still} position={it.pos}>
            <Float
  speed={0.55 * speed}
  rotationIntensity={still ? 0 : 0.12}
  floatIntensity={still ? 0 : 0.18}
  floatingRange={[-0.025, 0.025]}
>
              <group rotation={it.rot}>{it.render()}</group>
            </Float>
          </Parallax>
        ))}
    </>
  );
}
