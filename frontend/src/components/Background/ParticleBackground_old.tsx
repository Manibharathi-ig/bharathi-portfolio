"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Float, Html } from "@react-three/drei";
import * as THREE from "three";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { NODES, EDGES, PHASES } from "./networkConfig";
import type { NodeId } from "./networkConfig";
import { getDeviceTier, prefersReducedMotion, TIER_SETTINGS } from "../../lib/performanceTier";

if (typeof window !== "undefined") gsap.registerPlugin(ScrollTrigger);

// Shared mutable scene state — updated by GSAP/scroll/cursor listeners,
// read every frame by the R3F scene. Avoids React re-renders on scroll.
type SceneState = {
  targetRadius: number;
  currentRadius: number;
  targetSpin: number;
  emphasize: Set<NodeId>;
  pointer: { x: number; y: number };
  introProgress: number; // 0 -> 1 during the hero assembly animation
};

function useSceneState(): SceneState {
  return useMemo(
    () => ({
      targetRadius: PHASES.hero.radius,
      currentRadius: PHASES.hero.radius,
      targetSpin: PHASES.hero.spin,
      emphasize: new Set(PHASES.hero.emphasize),
      pointer: { x: 0, y: 0 },
      introProgress: 0,
    }),
    []
  );
}

function basePosition(index: number, total: number, radius: number) {
  // First node is core (center); remaining spread on a ring.
  if (index === 0) return new THREE.Vector3(0, 0, 0);
  const ringIndex = index - 1;
  const ringTotal = total - 1;
  const angle = (ringIndex / ringTotal) * Math.PI * 2;
  return new THREE.Vector3(Math.cos(angle) * radius * 6, Math.sin(angle * 0.6) * (radius * 0.5), Math.sin(angle) * radius* 1.6);
}

function Node({
  id,
  color,
  label,
  index,
  total,
  scene,
  reduceMotion,
}: {
  id: NodeId;
  color: string;
  label: string;
  index: number;
  total: number;
  scene: SceneState;
  reduceMotion: boolean;
}) {
  const meshRef = useRef<THREE.Mesh>(null);
  const glowRef = useRef<THREE.PointLight>(null);
  const basePos = useRef(basePosition(index, total, scene.currentRadius));

  useFrame(({ clock }) => {
    if (!meshRef.current) return;
    const t = clock.getElapsedTime();
    const pos = basePosition(index, total, scene.currentRadius);

    // gentle float/breathe — skipped (or minimal) if reduced motion
    const breathe = reduceMotion ? 0 : Math.sin(t * 0.6 + index) * 0.12;
    const bob = reduceMotion ? 0 : Math.sin(t * 0.4 + index * 1.3) * 0.15;

    // hero assembly: nodes fly in from scattered positions to their slot
    const assembled = pos.clone().add(new THREE.Vector3(0, bob, breathe));
    const scatterOffset = new THREE.Vector3(
      Math.sin(index * 12.9) * 6,
      Math.cos(index * 7.2) * 6,
      Math.sin(index * 3.4) * 6
    );
    const scattered = pos.clone().add(scatterOffset);
    const lerped = scattered.clone().lerp(assembled, scene.introProgress);

    meshRef.current.position.copy(lerped);

    const isEmphasized = scene.emphasize.has(id);
    const targetScale = isEmphasized ? 1.35 : 1;
    meshRef.current.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 0.06);

    const mat = meshRef.current.material as THREE.MeshStandardMaterial;
    mat.emissiveIntensity = THREE.MathUtils.lerp(
      mat.emissiveIntensity,
      isEmphasized ? 1.6 : 0.6,
      0.06
    );

    if (glowRef.current) {
      glowRef.current.position.copy(lerped);
      glowRef.current.intensity = THREE.MathUtils.lerp(
        glowRef.current.intensity,
        isEmphasized ? 3.2 : 1.2,
        0.06
      );
    }
  });

//   const size = id === "core" ? 0.28 : 0.16;
const size = 0.18;

  return (
    <group>
      <Float speed={reduceMotion ? 0 : 1.1} floatIntensity={reduceMotion ? 0 : 0.6} rotationIntensity={0}>
        <mesh ref={meshRef}>
          <icosahedronGeometry args={[size, 32, 32]} />
          <meshStandardMaterial
            color={color}
            emissive={color}
            emissiveIntensity={2.5}
            roughness={0.25}
            metalness={0.4}
            transparent
            opacity={0.9}
          />
        </mesh>
      </Float>
      {/* <pointLight ref={glowRef} color={color} intensity={1.2} distance={4} /> */}
      <pointLight
    intensity={4}
    distance={8}
    color={color}
/>
      {/* <Html
        position={[0, size + 0.35, 0]}
        center
        distanceFactor={10}
        occlude={false}
        style={{ pointerEvents: "none" }}
      >
        <div
          style={{
            fontSize: "10px",
            letterSpacing: "0.08em",
            color: "rgba(255,255,255,0.55)",
            fontFamily: "monospace",
            whiteSpace: "nowrap",
            textTransform: "uppercase",
            transform: "translateY(18px)",
          }}
        >
          {label}
        </div>
      </Html> */}
    </group>
  );
}

function DataPackets({ scene, tierCount }: { scene: SceneState; tierCount: number }) {
  const groupRef = useRef<THREE.Group>(null);
  const packets = useMemo(() => {
    const arr: { edge: [NodeId, NodeId]; offset: number; speed: number }[] = [];
    for (let i = 0; i < tierCount; i++) {
      const edge = EDGES[i % EDGES.length];
      arr.push({ edge, offset: Math.random(), speed: 0.15 + Math.random() * 0.25 });
    }
    return arr;
  }, [tierCount]);

  const nodeIndex = useMemo(() => {
    const map = new Map<NodeId, number>();
    NODES.forEach((n, i) => map.set(n.id, i));
    return map;
  }, []);

  useFrame((_, delta) => {
    if (!groupRef.current) return;
    groupRef.current.children.forEach((child, i) => {
      const p = packets[i];
      if (!p) return;
      p.offset = (p.offset + delta * p.speed) % 1;
      const from = basePosition(nodeIndex.get(p.edge[0])!, NODES.length, scene.currentRadius);
      const to = basePosition(nodeIndex.get(p.edge[1])!, NODES.length, scene.currentRadius);
      child.position.lerpVectors(from, to, p.offset);
      const mat = (child as THREE.Mesh).material as THREE.MeshBasicMaterial;
      mat.opacity = scene.introProgress; // fade in with the intro
    });
  });

  return (
   <group
    ref={groupRef}
    position={[2.5,3,3.5]}
>
      {packets.map((p, i) => (
        <mesh key={i}>
          <sphereGeometry args={[0.08, 16, 16]} />
          <meshBasicMaterial color="#bfe8ff" transparent opacity={0.9} />
        </mesh>
      ))}
    </group>
  );
}

function Connections({ scene }: { scene: SceneState }) {
  const lineRefs = useRef<THREE.Line[]>([]);
  const nodeIndex = useMemo(() => {
    const map = new Map<NodeId, number>();
    NODES.forEach((n, i) => map.set(n.id, i));
    return map;
  }, []);

  useFrame(() => {
    EDGES.forEach((edge, i) => {
      const line = lineRefs.current[i];
      if (!line) return;
      const from = basePosition(nodeIndex.get(edge[0])!, NODES.length, scene.currentRadius);
      const to = basePosition(nodeIndex.get(edge[1])!, NODES.length, scene.currentRadius);
      const geom = line.geometry as THREE.BufferGeometry;
      geom.setFromPoints([from, to]);
      const mat = line.material as THREE.LineBasicMaterial;
      mat.opacity = 0.15 * scene.introProgress;
    });
  });

  return (
    <>
      {EDGES.map((_, i) => (
        <line key={i} ref={(el) => {
  if (el) {
    lineRefs.current[i] = el as unknown as THREE.Line;
  }
}}>
          <bufferGeometry />
          <lineBasicMaterial color="#3fa9ff" transparent opacity={0} />
        </line>
      ))}
    </>
  );
}

function Rig({ scene }: { scene: SceneState }) {
  const { camera, pointer } = useThree();
  useFrame(() => {
    scene.pointer.x = THREE.MathUtils.lerp(scene.pointer.x, pointer.x, 0.04);
    scene.pointer.y = THREE.MathUtils.lerp(scene.pointer.y, pointer.y, 0.04);
    scene.currentRadius = THREE.MathUtils.lerp(scene.currentRadius, scene.targetRadius, 0.03);

    camera.position.x = THREE.MathUtils.lerp(camera.position.x, scene.pointer.x * 0.8, 0.03);
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, scene.pointer.y * 0.5, 0.03);
    camera.lookAt(0, 0, 0);
  });
  return null;
}

function SceneRoot({ scene, reduceMotion, tier }: { scene: SceneState; reduceMotion: boolean; tier: "low" | "mid" | "high" }) {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((_, delta) => {
    if (groupRef.current && !reduceMotion) {
      groupRef.current.rotation.y += delta * scene.targetSpin * 0.1;
    }
  });

  return (
    <>
      <ambientLight intensity={0.25} />
      <directionalLight position={[5, 5, 5]} intensity={0.4} color="#8fd0ff" />
      <group ref={groupRef}>
        <Connections scene={scene} />
        <DataPackets scene={scene} tierCount={TIER_SETTINGS[tier].packetParticles} />
        {NODES
  .filter((n) => n.id !== "core")
  .map((n, i) => (
    <Node
      key={n.id}
      id={n.id}
      color={n.color}
      label={n.label}
      index={i}
      total={NODES.length - 1}
      scene={scene}
      reduceMotion={reduceMotion}
    />
))}
      </group>
      <Rig scene={scene} />
    </>
  );
}

export const ParticleBackground: React.FC = () => {
  const scene = useSceneState();
  const [reduceMotion] = useState(prefersReducedMotion);
  const [tier] = useState(getDeviceTier);
  const introRef = useRef({ progress: 0 });

  useEffect(() => {
    // Cinematic assembly on first load, ~3.2s, then idle.
    const obj = introRef.current;
    gsap.to(obj, {
      progress: 1,
      duration: reduceMotion ? 0.6 : 3.2,
      ease: "power2.out",
      onUpdate: () => {
        scene.introProgress = obj.progress;
      },
    });
  }, [reduceMotion, scene]);

  useEffect(() => {
    // Scroll-driven morphing: each section id gets its own phase target.
    const triggers: ScrollTrigger[] = [];
    Object.entries(PHASES).forEach(([sectionId, phase]) => {
      const el = document.getElementById(sectionId);
      if (!el) return;
      const st = ScrollTrigger.create({
        trigger: el,
        start: "top center",
        end: "bottom center",
        onEnter: () => {
          scene.targetRadius = phase.radius;
          scene.targetSpin = phase.spin;
          scene.emphasize = new Set(phase.emphasize);
        },
        onEnterBack: () => {
          scene.targetRadius = phase.radius;
          scene.targetSpin = phase.spin;
          scene.emphasize = new Set(phase.emphasize);
        },
      });
      triggers.push(st);
    });
    return () => triggers.forEach((t) => t.kill());
  }, [scene]);

  return (
    <div
      aria-hidden
      className="fixed inset-0 -z-0 pointer-events-none"
      style={{ background: "#000" }}
    >
      <Canvas
        camera={{
position:[0,0,12],
fov:38
}}
        dpr={TIER_SETTINGS[tier].dpr}
        gl={{ antialias: tier !== "low", alpha: true, powerPreference: "high-performance" }}
      >
        <SceneRoot scene={scene} reduceMotion={reduceMotion} tier={tier} />
      </Canvas>
    </div>
  );
};

export default ParticleBackground;