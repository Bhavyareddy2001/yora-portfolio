"use client";

import { useEffect, useMemo, useRef, type MutableRefObject, type ReactNode } from "react";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";
import { RoundedBox } from "@react-three/drei";
import type { PointerState } from "@/lib/hooks";

type V3 = [number, number, number];
const { damp } = THREE.MathUtils;

/** Capsule stretched between two points. */
function Limb({ from, to, r, material }: { from: V3; to: V3; r: number; material: THREE.Material }) {
  const { pos, quat, len } = useMemo(() => {
    const a = new THREE.Vector3(...from);
    const b = new THREE.Vector3(...to);
    const d = b.clone().sub(a);
    return {
      pos: a.clone().add(b).multiplyScalar(0.5),
      quat: new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.clone().normalize()),
      len: d.length(),
    };
  }, [from, to]);
  return (
    <mesh position={pos} quaternion={quat} material={material}>
      <capsuleGeometry args={[r, Math.max(len - 2 * r, 0.001), 6, 14]} />
    </mesh>
  );
}

function Tube({ points, r, material, segs = 24 }: { points: V3[]; r: number; material: THREE.Material; segs?: number }) {
  const geo = useMemo(
    () => new THREE.TubeGeometry(new THREE.CatmullRomCurve3(points.map((p) => new THREE.Vector3(...p))), segs, r, 8, false),
    [points, r, segs],
  );
  useEffect(() => () => geo.dispose(), [geo]);
  return <mesh geometry={geo} material={material} />;
}

/** z of the face ellipsoid surface at (x, y) in head-local space. */
const fz = (x: number, y: number) => 0.46 * Math.sqrt(Math.max(0, 1 - (x / 0.45) ** 2 - (y / 0.525) ** 2));

// Stable point arrays (avoid re-creating tubes every render)
const BROW_L: V3[] = [[-0.29, 0.2, fz(-0.29, 0.2)], [-0.2, 0.27, fz(-0.2, 0.27) + 0.01], [-0.09, 0.265, fz(-0.09, 0.265) + 0.008]];
const BROW_R: V3[] = [[0.09, 0.265, fz(0.09, 0.265) + 0.008], [0.2, 0.27, fz(0.2, 0.27) + 0.01], [0.29, 0.2, fz(0.29, 0.2)]];
const MOUTH: V3[] = [[-0.095, -0.2, fz(-0.095, -0.2) + 0.006], [-0.04, -0.228, fz(-0.04, -0.228) + 0.008], [0.04, -0.228, fz(0.04, -0.228) + 0.008], [0.095, -0.2, fz(0.095, -0.2) + 0.006]];
const LASH = (sx: number): V3[] => {
  const cx = sx * 0.175;
  return [
    [cx - 0.088, 0.07, fz(cx - 0.088, 0.07) + 0.012],
    [cx, 0.124, fz(cx, 0.124) + 0.022],
    [cx + 0.088, 0.07, fz(cx + 0.088, 0.07) + 0.012],
  ];
};

export function Designer({
  pointer,
  still,
  materials,
}: {
  pointer: MutableRefObject<PointerState>;
  still: boolean;
  materials: DesignerMaterials;
}) {
  const M = materials;
  const head = useRef<THREE.Group>(null);
  const torso = useRef<THREE.Group>(null);
  const hand = useRef<THREE.Group>(null);
  const eyes = useRef<(THREE.Group | null)[]>([null, null]);
  const irises = useRef<(THREE.Group | null)[]>([null, null]);
  const blink = useRef({ next: 2.2, start: -1 });

  useFrame((state, dt) => {
    if (still) return;
    const t = state.clock.elapsedTime;
    const d = Math.min(dt, 0.05);
    const p = pointer.current;

    if (torso.current) {
      torso.current.scale.y = 1 + Math.sin(t * 1.4) * 0.006;
      torso.current.rotation.z = Math.sin(t * 0.5) * 0.008;
    }
    if (head.current) {
      const h = head.current;
      h.rotation.y = damp(h.rotation.y, p.x * 0.3, 4, d);
      h.rotation.x = damp(h.rotation.x, -p.y * 0.15 + Math.sin(t * 0.9) * 0.012, 4, d);
      h.rotation.z = damp(h.rotation.z, -p.x * 0.04 + Math.sin(t * 0.6) * 0.012, 3, d);
    }
    irises.current.forEach((g) => {
      if (!g) return;
      g.position.x = damp(g.position.x, p.x * 0.024, 8, d);
      g.position.y = damp(g.position.y, p.y * 0.016, 8, d);
    });
    // blink
    const b = blink.current;
    let s = 1;
    if (b.start < 0 && t > b.next) b.start = t;
    if (b.start >= 0) {
      const k = (t - b.start) / 0.16;
      if (k >= 1) {
        b.start = -1;
        b.next = t + 2.5 + Math.random() * 3;
      } else s = 1 - Math.sin(k * Math.PI) * 0.92;
    }
    eyes.current.forEach((g) => g && (g.scale.y = s));
    // drawing hand
    if (hand.current) {
      hand.current.rotation.y = Math.sin(t * 1.7) * 0.05;
      hand.current.rotation.x = Math.sin(t * 1.1) * 0.02;
    }
  });

  return (
    <group>
      {/* chair back */}
      <RoundedBox args={[1.6, 1.8, 0.16]} radius={0.09} smoothness={4} position={[0, 1.2, -0.66]} material={M.leather} />

      {/* long hair behind shoulders */}
      <mesh position={[0, 1.45, -0.3]} scale={[0.46, 0.85, 0.28]} material={M.hair}>
        <sphereGeometry args={[1, 32, 32]} />
      </mesh>
      <mesh position={[-0.47, 1.6, -0.12]} rotation={[0, 0, 0.1]} scale={[0.2, 0.7, 0.22]} material={M.hair}>
        <sphereGeometry args={[1, 28, 28]} />
      </mesh>
      <mesh position={[0.47, 1.6, -0.12]} rotation={[0, 0, -0.1]} scale={[0.2, 0.7, 0.22]} material={M.hair}>
        <sphereGeometry args={[1, 28, 28]} />
      </mesh>
      {/* front strands over shoulders */}
      <mesh position={[-0.5, 1.42, 0.14]} rotation={[0.08, 0, 0.08]} scale={[0.085, 0.5, 0.1]} material={M.hair}>
        <sphereGeometry args={[1, 24, 24]} />
      </mesh>
      <mesh position={[0.5, 1.42, 0.14]} rotation={[0.08, 0, -0.08]} scale={[0.085, 0.5, 0.1]} material={M.hair}>
        <sphereGeometry args={[1, 24, 24]} />
      </mesh>

      {/* body */}
      <group ref={torso}>
        <mesh scale={[1.12, 1, 0.72]} material={M.outfit}>
          <latheGeometry args={[[[0.0, 0], [0.42, 0], [0.47, 0.4], [0.45, 0.8], [0.4, 1.15], [0.46, 1.33], [0.3, 1.5], [0.12, 1.58]].map(([x, y]) => new THREE.Vector2(x, y)), 40]} />
        </mesh>
        {/* shoulders */}
        <mesh position={[-0.6, 1.3, 0]} scale={[1, 0.85, 0.9]} material={M.outfit}>
          <sphereGeometry args={[0.2, 24, 24]} />
        </mesh>
        <mesh position={[0.6, 1.3, 0]} scale={[1, 0.85, 0.9]} material={M.outfit}>
          <sphereGeometry args={[0.2, 24, 24]} />
        </mesh>
        {/* inner top (v-neck) + lapels */}
        <mesh position={[0, 1.38, 0.375]} rotation={[0, 0, Math.PI]} scale={[1.05, 1.1, 1]} material={M.inner}>
          <circleGeometry args={[0.2, 3, Math.PI / 2]} />
        </mesh>
        <mesh position={[-0.21, 1.29, 0.372]} rotation={[0.05, 0, 0.42]} scale={[0.075, 0.42, 0.035]} material={M.outfitLight}>
          <boxGeometry args={[1, 1, 1]} />
        </mesh>
        <mesh position={[0.21, 1.29, 0.372]} rotation={[0.05, 0, -0.42]} scale={[0.075, 0.42, 0.035]} material={M.outfitLight}>
          <boxGeometry args={[1, 1, 1]} />
        </mesh>
        {/* pendant */}
        <mesh position={[0, 1.24, 0.395]} material={M.gold}>
          <sphereGeometry args={[0.022, 16, 16]} />
        </mesh>
      </group>

      {/* neck */}
      <mesh position={[0, 1.7, 0.02]} material={M.skin}>
        <cylinderGeometry args={[0.15, 0.175, 0.5, 24]} />
      </mesh>

      {/* arms */}
      <Limb from={[-0.6, 1.3, 0]} to={[-0.76, 0.95, 0.22]} r={0.125} material={M.outfit} />
      <mesh position={[-0.76, 0.95, 0.22]} material={M.outfit}>
        <sphereGeometry args={[0.125, 18, 18]} />
      </mesh>
      <group ref={hand} position={[-0.76, 0.95, 0.22]}>
        <Limb from={[0, 0, 0]} to={[0.34, -0.03, 0.68]} r={0.105} material={M.outfit} />
        <mesh position={[0.36, -0.03, 0.78]} scale={[1, 0.62, 1.3]} material={M.skin}>
          <sphereGeometry args={[0.085, 18, 18]} />
        </mesh>
        {/* stylus */}
        <Limb from={[0.38, -0.02, 0.84]} to={[0.4, -0.06, 1.08]} r={0.011} material={M.gold} />
      </group>
      <Limb from={[0.6, 1.3, 0]} to={[0.76, 0.95, 0.22]} r={0.125} material={M.outfit} />
      <mesh position={[0.76, 0.95, 0.22]} material={M.outfit}>
        <sphereGeometry args={[0.125, 18, 18]} />
      </mesh>
      <Limb from={[0.76, 0.95, 0.22]} to={[0.98, 0.93, 0.86]} r={0.105} material={M.outfit} />
      <mesh position={[1.0, 0.93, 0.96]} scale={[1, 0.62, 1.3]} material={M.skin}>
        <sphereGeometry args={[0.085, 18, 18]} />
      </mesh>

      {/* head */}
      <group ref={head} position={[0, 2.25, 0.04]} scale={1.08}>
        {/* skull + jaw */}
        <mesh scale={[0.9, 1.05, 0.92]} material={M.skin}>
          <sphereGeometry args={[0.5, 48, 48]} />
        </mesh>
        <mesh position={[0, -0.27, 0.07]} scale={[0.5, 0.42, 0.56]} material={M.skin}>
          <sphereGeometry args={[0.5, 40, 40]} />
        </mesh>
        {/* cheeks blush */}
        {[-1, 1].map((s) => (
          <mesh key={s} position={[s * 0.25, -0.1, fz(0.25, -0.1) - 0.005]} scale={[1.2, 0.8, 0.25]} material={M.blush}>
            <sphereGeometry args={[0.075, 16, 16]} />
          </mesh>
        ))}
        {/* nose */}
        <mesh position={[0, -0.075, fz(0, -0.075) + 0.012]} scale={[0.85, 1.05, 0.9]} material={M.skin}>
          <sphereGeometry args={[0.048, 20, 20]} />
        </mesh>
        {/* mouth */}
        <Tube points={MOUTH} r={0.0105} material={M.lip} segs={16} />
        <mesh position={[0, -0.243, fz(0, -0.243) + 0.004]} scale={[1.7, 0.55, 0.5]} material={M.lip}>
          <sphereGeometry args={[0.03, 16, 16]} />
        </mesh>
        {/* brows */}
        <Tube points={BROW_L} r={0.0095} material={M.hairDark} segs={12} />
        <Tube points={BROW_R} r={0.0095} material={M.hairDark} segs={12} />

        {/* eyes */}
        {[-1, 1].map((s, i) => (
          <group key={s}>
            <group
              ref={(g) => {
                eyes.current[i] = g;
              }}
              position={[s * 0.175, 0.04, fz(0.175, 0.04) - 0.03]}
            >
              <mesh scale={[1, 1, 0.55]} material={M.eyeWhite}>
                <sphereGeometry args={[0.074, 24, 24]} />
              </mesh>
              <group
                ref={(g) => {
                  irises.current[i] = g;
                }}
              >
                <mesh position={[0, 0, 0.03]} scale={[1, 1, 0.4]} material={M.iris}>
                  <sphereGeometry args={[0.046, 24, 24]} />
                </mesh>
                <mesh position={[0, 0, 0.044]} scale={[1, 1, 0.3]} material={M.pupil}>
                  <sphereGeometry args={[0.022, 16, 16]} />
                </mesh>
                <mesh position={[0.016, 0.018, 0.05]} material={M.eyeWhite}>
                  <sphereGeometry args={[0.0105, 12, 12]} />
                </mesh>
              </group>
            </group>
            <Tube points={LASH(s)} r={0.0065} material={M.lash} segs={12} />
          </group>
        ))}

        {/* glasses */}
        {[-1, 1].map((s) => (
          <group key={s} position={[s * 0.175, 0.04, fz(0.175, 0.04) + 0.02]}>
            <mesh scale={[1.1, 0.92, 1]} material={M.gold}>
              <torusGeometry args={[0.108, 0.0075, 12, 48]} />
            </mesh>
            <mesh position={[0, 0, -0.004]} scale={[1.1, 0.92, 1]} material={M.lens}>
              <circleGeometry args={[0.108, 32]} />
            </mesh>
          </group>
        ))}
        <mesh position={[0, 0.07, fz(0, 0.07) + 0.025]} rotation={[0, 0, 0]} material={M.gold}>
          <torusGeometry args={[0.028, 0.006, 8, 16, Math.PI]} />
        </mesh>
        <Limb from={[-0.29, 0.05, 0.37]} to={[-0.52, 0.07, 0.05]} r={0.006} material={M.gold} />
        <Limb from={[0.29, 0.05, 0.37]} to={[0.52, 0.07, 0.05]} r={0.006} material={M.gold} />

        {/* hair: back volume, top cap, side-swept fringe */}
        <mesh position={[0, 0.02, -0.04]} scale={[1.02, 1.1, 1.02]} material={M.hair}>
          <sphereGeometry args={[0.52, 40, 40, Math.PI * 0.88, Math.PI * 1.24]} />
        </mesh>
        <mesh scale={[0.93, 1.09, 0.95]} position={[0, 0.0, 0.0]} material={M.hair}>
          <sphereGeometry args={[0.52, 40, 24, 0, Math.PI * 2, 0, 1.12]} />
        </mesh>
        <mesh position={[-0.14, 0.31, fz(-0.14, 0.3) - 0.02]} rotation={[0.2, 0, 0.42]} scale={[0.34, 0.15, 0.16]} material={M.hair}>
          <sphereGeometry args={[1, 24, 24]} />
        </mesh>
        <mesh position={[0.16, 0.33, fz(0.16, 0.32) - 0.03]} rotation={[0.2, 0, -0.3]} scale={[0.3, 0.14, 0.15]} material={M.hair}>
          <sphereGeometry args={[1, 24, 24]} />
        </mesh>
        <mesh position={[-0.34, 0.1, fz(-0.34, 0.1) - 0.04]} rotation={[0, 0.3, 0.1]} scale={[0.1, 0.3, 0.1]} material={M.hair}>
          <sphereGeometry args={[1, 20, 20]} />
        </mesh>

        {/* headphones */}
        <mesh position={[0, 0, -0.02]} rotation={[0, 0, 0]} material={M.phone}>
          <torusGeometry args={[0.6, 0.034, 14, 64, Math.PI]} />
        </mesh>
        {[-1, 1].map((s) => (
          <group key={s} position={[s * 0.6, -0.02, -0.02]} rotation={[0, 0, Math.PI / 2]}>
            <mesh material={M.phone}>
              <cylinderGeometry args={[0.17, 0.17, 0.11, 40]} />
            </mesh>
            <mesh position={[0, s * 0.06, 0]} material={M.cushion}>
              <torusGeometry args={[0.12, 0.05, 14, 32]} />
            </mesh>
            <mesh position={[0, s * -0.058, 0]} rotation={[Math.PI / 2, 0, 0]} material={M.gold}>
              <torusGeometry args={[0.135, 0.012, 10, 48]} />
            </mesh>
            <mesh position={[0, s * -0.06, 0]} rotation={[Math.PI / 2, 0, 0]} material={M.gold}>
              <circleGeometry args={[0.04, 24]} />
            </mesh>
          </group>
        ))}
      </group>
    </group>
  );
}

export type DesignerMaterials = ReturnType<typeof createDesignerMaterials>;

export function createDesignerMaterials() {
  const std = (color: string, roughness: number, metalness = 0, extra: THREE.MeshStandardMaterialParameters = {}) =>
    new THREE.MeshStandardMaterial({ color, roughness, metalness, ...extra });
  return {
    skin: new THREE.MeshPhysicalMaterial({ color: "#d9a27f", roughness: 0.55, sheen: 0.7, sheenRoughness: 0.5, sheenColor: new THREE.Color("#ff9f80") }),
    blush: new THREE.MeshBasicMaterial({ color: "#e07a6a", transparent: true, opacity: 0.22, depthWrite: false }),
    lip: std("#a8504a", 0.4),
    hair: new THREE.MeshPhysicalMaterial({ color: "#130d0b", roughness: 0.34, sheen: 1, sheenRoughness: 0.4, sheenColor: new THREE.Color("#6b4a3a"), side: THREE.DoubleSide }),
    hairDark: std("#0e0908", 0.5),
    lash: std("#070504", 0.6),
    eyeWhite: std("#f6f1ea", 0.3),
    iris: std("#3b2318", 0.25, 0, { emissive: new THREE.Color("#2a140c"), emissiveIntensity: 0.3 }),
    pupil: std("#050303", 0.2),
    gold: std("#C5A77B", 0.26, 1, { envMapIntensity: 1.3 }),
    lens: new THREE.MeshBasicMaterial({ color: "#f2dfc3", transparent: true, opacity: 0.1, side: THREE.DoubleSide, depthWrite: false }),
    outfit: std("#1f1a18", 0.78),
    outfitLight: std("#2d2622", 0.7),
    inner: std("#E8B99B", 0.85),
    phone: std("#14110f", 0.42, 0.2),
    cushion: std("#38251F", 0.9),
    leather: std("#2a1f1a", 0.5, 0.05),
  };
}
