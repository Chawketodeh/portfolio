"use client";

import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Line } from "@react-three/drei";
import * as THREE from "three";

const nodes: [number, number, number][] = [
  [-2.15, 0.9, -0.3],
  [-1.65, -1.25, 0.25],
  [0.25, 2.05, -0.5],
  [1.85, 1.05, 0.3],
  [2.1, -0.9, -0.15],
  [0.2, -2, 0.45],
];

function EngineeringCore({ animate }: { animate: boolean }) {
  const group = useRef<THREE.Group>(null);
  const inner = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    if (!animate || !group.current) return;
    group.current.rotation.y += delta * 0.12;
    group.current.rotation.x = THREE.MathUtils.lerp(
      group.current.rotation.x,
      state.pointer.y * 0.12,
      0.035,
    );
    group.current.rotation.z = THREE.MathUtils.lerp(
      group.current.rotation.z,
      -state.pointer.x * 0.08,
      0.035,
    );
    if (inner.current) inner.current.rotation.z -= delta * 0.18;
  });

  return (
    <group ref={group} rotation={[0.14, -0.28, 0.04]}>
      <mesh>
        <icosahedronGeometry args={[1.12, 2]} />
        <meshPhysicalMaterial
          color="#0b2036"
          emissive="#0e7490"
          emissiveIntensity={0.36}
          metalness={0.65}
          roughness={0.25}
          transparent
          opacity={0.84}
        />
      </mesh>
      <mesh scale={1.22}>
        <icosahedronGeometry args={[1.12, 1]} />
        <meshBasicMaterial color="#38bdf8" wireframe transparent opacity={0.34} />
      </mesh>
      <mesh ref={inner} scale={0.56}>
        <octahedronGeometry args={[1, 0]} />
        <meshBasicMaterial color="#c4b5fd" wireframe transparent opacity={0.76} />
      </mesh>

      {nodes.map((position, index) => (
        <group key={position.join("-")}>
          <Line
            points={[[0, 0, 0], position]}
            color={index % 2 === 0 ? "#38bdf8" : "#8b5cf6"}
            transparent
            opacity={0.26}
            lineWidth={0.55}
          />
          <mesh position={position}>
            <sphereGeometry args={[index % 3 === 0 ? 0.105 : 0.075, 16, 16]} />
            <meshStandardMaterial
              color={index % 2 === 0 ? "#67e8f9" : "#a78bfa"}
              emissive={index % 2 === 0 ? "#0891b2" : "#7c3aed"}
              emissiveIntensity={1.25}
            />
          </mesh>
        </group>
      ))}

      <mesh rotation={[1.1, 0.3, 0.2]}>
        <torusGeometry args={[1.74, 0.008, 8, 96]} />
        <meshBasicMaterial color="#38bdf8" transparent opacity={0.4} />
      </mesh>
      <mesh rotation={[0.45, -0.5, 1.1]}>
        <torusGeometry args={[2.12, 0.006, 8, 96]} />
        <meshBasicMaterial color="#8b5cf6" transparent opacity={0.26} />
      </mesh>
    </group>
  );
}

export default function HeroScene({
  active = true,
  reducedMotion = false,
}: {
  active?: boolean;
  reducedMotion?: boolean;
}) {
  const animate = active && !reducedMotion;

  return (
    <Canvas
      className="hero-canvas"
      dpr={[1, 1.5]}
      camera={{ position: [0, 0, 6.8], fov: 42 }}
      frameloop={animate ? "always" : "demand"}
      gl={{ alpha: true, antialias: true, powerPreference: "low-power" }}
      aria-hidden="true"
    >
      <ambientLight intensity={0.62} />
      <pointLight position={[3, 3, 5]} color="#38bdf8" intensity={14} distance={9} />
      <pointLight position={[-3, -2, 3]} color="#8b5cf6" intensity={11} distance={8} />
      <EngineeringCore animate={animate} />
    </Canvas>
  );
}
