"use client";

import { Float, RoundedBox } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useRef } from "react";
import * as THREE from "three";

const BODY = "#1b1b1d";
const BODY_DARK = "#0e0e10";
const GRIP = "#2a2a2e";
const METAL = "#8f949b";
const ORANGE = "#ff6500";

type Props = {
  /** Normalised pointer position, -1 → 1 on both axes. */
  pointer: React.RefObject<{ x: number; y: number }>;
  /** Normalised scroll progress through the hero, 0 → 1. */
  scroll: React.RefObject<number>;
  reducedMotion?: boolean;
  quality?: "high" | "low";
};

export function CinemaCamera({ pointer, scroll, reducedMotion = false, quality = "high" }: Props) {
  const root = useRef<THREE.Group>(null);
  const rig = useRef<THREE.Group>(null);
  const recLight = useRef<THREE.MeshStandardMaterial>(null);

  useFrame((state, delta) => {
    const g = root.current;
    const r = rig.current;
    if (!g || !r) return;

    const p = pointer.current ?? { x: 0, y: 0 };
    const s = scroll.current ?? 0;
    const k = reducedMotion ? 0 : 1;
    const lerp = 1 - Math.pow(0.0015, delta);

    // Mouse parallax
    const targetY = -0.42 + p.x * 0.42 * k + s * 0.75;
    const targetX = 0.06 + p.y * 0.2 * k + s * 0.22;
    g.rotation.y += (targetY - g.rotation.y) * lerp;
    g.rotation.x += (targetX - g.rotation.x) * lerp;

    // Scroll push-back
    const targetZ = -s * 1.6;
    const targetPY = -s * 0.9;
    r.position.z += (targetZ - r.position.z) * lerp;
    r.position.y += (targetPY - r.position.y) * lerp;

    // Breathing record tally
    if (recLight.current && !reducedMotion) {
      const t = state.clock.elapsedTime;
      recLight.current.emissiveIntensity = 1.6 + Math.sin(t * 2.6) * 1.1;
    }
  });

  const body = (
    <group ref={root} rotation={[0.06, -0.42, 0]}>
      {/* ---------- main body ---------- */}
      <RoundedBox args={[2.55, 1.5, 1.72]} radius={0.14} smoothness={4} castShadow receiveShadow>
        <meshStandardMaterial color={BODY} metalness={0.78} roughness={0.34} />
      </RoundedBox>

      {/* side vent detail */}
      <mesh position={[-1.29, 0.1, 0]} rotation={[0, -Math.PI / 2, 0]}>
        <planeGeometry args={[1.1, 0.72]} />
        <meshStandardMaterial color={BODY_DARK} metalness={0.5} roughness={0.75} />
      </mesh>

      {/* orange accent stripe */}
      <mesh position={[0, -0.56, 0.87]}>
        <planeGeometry args={[1.5, 0.07]} />
        <meshStandardMaterial
          color={ORANGE}
          emissive={ORANGE}
          emissiveIntensity={1.1}
          toneMapped={false}
        />
      </mesh>

      {/* ---------- top cheese plate + handle ---------- */}
      <mesh position={[0, 0.8, 0]} castShadow>
        <boxGeometry args={[2.1, 0.1, 1.2]} />
        <meshStandardMaterial color={GRIP} metalness={0.85} roughness={0.42} />
      </mesh>
      {[-0.55, 0.55].map((z) => (
        <mesh key={z} position={[0.1, 1.08, z]} castShadow>
          <cylinderGeometry args={[0.055, 0.055, 0.46, 12]} />
          <meshStandardMaterial color={METAL} metalness={1} roughness={0.28} />
        </mesh>
      ))}
      <RoundedBox
        args={[1.25, 0.16, 0.22]}
        radius={0.07}
        smoothness={3}
        position={[0.1, 1.33, 0]}
        castShadow
      >
        <meshStandardMaterial color={GRIP} metalness={0.5} roughness={0.6} />
      </RoundedBox>

      {/* shotgun mic */}
      <mesh position={[0.15, 1.52, 0]} rotation={[Math.PI / 2, 0, 0]} castShadow>
        <cylinderGeometry args={[0.075, 0.075, 1.0, 16]} />
        <meshStandardMaterial color={BODY_DARK} metalness={0.6} roughness={0.5} />
      </mesh>

      {/* ---------- lens assembly (points +Z, toward viewer) ---------- */}
      <group position={[0, -0.02, 0]}>
        <mesh position={[0, 0, 0.92]} rotation={[Math.PI / 2, 0, 0]} castShadow>
          <cylinderGeometry args={[0.46, 0.46, 0.16, 36]} />
          <meshStandardMaterial color={METAL} metalness={1} roughness={0.25} />
        </mesh>

        <mesh position={[0, 0, 1.3]} rotation={[Math.PI / 2, 0, 0]} castShadow>
          <cylinderGeometry args={[0.4, 0.43, 0.62, 36]} />
          <meshStandardMaterial color={BODY} metalness={0.7} roughness={0.38} />
        </mesh>

        {/* focus ring */}
        <mesh position={[0, 0, 1.68]} rotation={[Math.PI / 2, 0, 0]} castShadow>
          <cylinderGeometry args={[0.44, 0.44, 0.26, 44]} />
          <meshStandardMaterial color="#232327" metalness={0.45} roughness={0.85} />
        </mesh>

        {/* aperture ring with orange index */}
        <mesh position={[0, 0, 1.9]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.45, 0.45, 0.07, 44]} />
          <meshStandardMaterial color={ORANGE} metalness={0.4} roughness={0.5} />
        </mesh>

        {/* front barrel */}
        <mesh position={[0, 0, 2.06]} rotation={[Math.PI / 2, 0, 0]} castShadow>
          <cylinderGeometry args={[0.47, 0.46, 0.26, 36]} />
          <meshStandardMaterial color={BODY_DARK} metalness={0.8} roughness={0.3} />
        </mesh>

        {/* front element */}
        <mesh position={[0, 0, 2.18]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.37, 0.37, 0.06, 36]} />
          <meshStandardMaterial
            color="#0a141f"
            metalness={1}
            roughness={0.06}
            emissive="#0b2238"
            emissiveIntensity={0.5}
          />
        </mesh>

        {/* lens hood */}
        <mesh position={[0, 0, 2.52]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.62, 0.5, 0.62, 36, 1, true]} />
          <meshStandardMaterial
            color="#121214"
            metalness={0.3}
            roughness={0.92}
            side={THREE.DoubleSide}
          />
        </mesh>
      </group>

      {/* ---------- flip-out monitor ---------- */}
      <group position={[-1.3, 0.22, 0.25]} rotation={[0, 0.62, 0]}>
        <RoundedBox args={[1.22, 0.86, 0.08]} radius={0.05} smoothness={3} castShadow>
          <meshStandardMaterial color={BODY} metalness={0.6} roughness={0.45} />
        </RoundedBox>
        <mesh position={[0, 0, -0.05]}>
          <planeGeometry args={[1.04, 0.68]} />
          <meshStandardMaterial
            color="#07090d"
            emissive="#123247"
            emissiveIntensity={0.9}
            toneMapped={false}
          />
        </mesh>
        <mesh position={[-0.36, 0.24, -0.055]}>
          <planeGeometry args={[0.22, 0.05]} />
          <meshStandardMaterial
            color={ORANGE}
            emissive={ORANGE}
            emissiveIntensity={2}
            toneMapped={false}
          />
        </mesh>
      </group>

      {/* ---------- side handle ---------- */}
      <group position={[1.36, -0.18, 0.1]} rotation={[0, 0, -0.14]}>
        <RoundedBox args={[0.3, 1.0, 0.42]} radius={0.12} smoothness={3} castShadow>
          <meshStandardMaterial color="#1f1f23" metalness={0.35} roughness={0.8} />
        </RoundedBox>
        <mesh position={[0, 0.58, 0]} castShadow>
          <cylinderGeometry args={[0.07, 0.07, 0.4, 14]} />
          <meshStandardMaterial color={METAL} metalness={1} roughness={0.3} />
        </mesh>
      </group>

      {/* ---------- rails + baseplate ---------- */}
      {[-0.4, 0.4].map((x) => (
        <mesh key={x} position={[x, -0.95, 0.55]} rotation={[Math.PI / 2, 0, 0]} castShadow>
          <cylinderGeometry args={[0.07, 0.07, 3.0, 16]} />
          <meshStandardMaterial color={METAL} metalness={1} roughness={0.22} />
        </mesh>
      ))}
      <RoundedBox
        args={[1.7, 0.2, 1.5]}
        radius={0.06}
        smoothness={3}
        position={[0, -0.85, 0]}
        castShadow
        receiveShadow
      >
        <meshStandardMaterial color="#232327" metalness={0.7} roughness={0.5} />
      </RoundedBox>

      {/* follow focus */}
      <group position={[0.62, -0.95, 1.62]} rotation={[0, 0, Math.PI / 2]}>
        <mesh castShadow>
          <cylinderGeometry args={[0.28, 0.28, 0.16, 28]} />
          <meshStandardMaterial color="#2b2b30" metalness={0.6} roughness={0.5} />
        </mesh>
        <mesh position={[0, 0.1, 0]}>
          <cylinderGeometry args={[0.1, 0.1, 0.1, 18]} />
          <meshStandardMaterial color={ORANGE} metalness={0.3} roughness={0.45} />
        </mesh>
      </group>

      {/* record tally */}
      <mesh position={[0.78, 0.42, 0.88]}>
        <sphereGeometry args={[0.07, 16, 16]} />
        <meshStandardMaterial
          ref={recLight}
          color={ORANGE}
          emissive={ORANGE}
          emissiveIntensity={2}
          toneMapped={false}
        />
      </mesh>

      {/* control knobs */}
      {[-0.45, 0, 0.45].map((x) => (
        <mesh key={x} position={[x, 0.18, 0.88]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.1, 0.1, 0.05, 18]} />
          <meshStandardMaterial color="#35353b" metalness={0.5} roughness={0.6} />
        </mesh>
      ))}
    </group>
  );

  return (
    <group ref={rig} position={[0, 0, 0]} scale={quality === "low" ? 0.82 : 0.92}>
      {reducedMotion ? (
        body
      ) : (
        <Float speed={1.35} rotationIntensity={0.18} floatIntensity={0.55} floatingRange={[-0.12, 0.12]}>
          {body}
        </Float>
      )}
    </group>
  );
}
