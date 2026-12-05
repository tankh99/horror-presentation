"use client";

import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { MeshDistortMaterial } from "@react-three/drei";

function Looming() {
  const group = useRef(null);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    const g = group.current;
    if (!g) return;
    g.position.z = -6 + Math.sin(t * 0.2) * 2.2;
    g.position.y = Math.sin(t * 0.5) * 0.12;
    g.rotation.y = Math.sin(t * 0.1) * 0.25;
  });

  return (
    <group ref={group} position={[0, 0, -6]}>
      <mesh scale={[2.2, 6.4, 1.8]}>
        <sphereGeometry args={[1, 96, 96]} />
        <MeshDistortMaterial
          color="#000000"
          distort={0.42}
          speed={1.1}
          roughness={1}
          metalness={0}
        />
      </mesh>
      <pointLight position={[0, 3, -1.5]} intensity={6} color="#5d7ab0" distance={14} />
    </group>
  );
}

export default function ShadowFigure() {
  return (
    <Canvas camera={{ position: [0, 0, 4], fov: 50 }} dpr={[1, 1.5]}>
      <color attach="background" args={["#020304"]} />
      <fog attach="fog" args={["#020304", 4, 14]} />
      <ambientLight intensity={0.05} />
      <Looming />
    </Canvas>
  );
}
