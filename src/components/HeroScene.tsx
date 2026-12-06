import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Float, MeshDistortMaterial } from "@react-three/drei";
import { useRef } from "react";
import * as THREE from "three";

function Sculpture() {
  const group = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (group.current) {
      group.current.rotation.y =
        Math.sin(state.clock.elapsedTime * 0.25) * 0.25;
      group.current.rotation.x =
        Math.sin(state.clock.elapsedTime * 0.2) * 0.08;
    }
  });

  return (
    <group ref={group}>
      <Float speed={1.3} rotationIntensity={0.25} floatIntensity={0.6}>
        <mesh position={[0, 0.35, 0]}>
          <torusGeometry args={[1.05, 0.22, 32, 100]} />
          <meshStandardMaterial
            color="#bd9863"
            metalness={0.85}
            roughness={0.2}
          />
        </mesh>

        <mesh position={[0, 0.35, 0]} rotation={[1.1, 0.4, 0.3]}>
          <torusGeometry args={[0.82, 0.12, 32, 100]} />
          <meshStandardMaterial
            color="#e7d4b1"
            metalness={0.9}
            roughness={0.16}
          />
        </mesh>

        <mesh position={[0, -0.15, 0.15]}>
          <sphereGeometry args={[0.68, 64, 64]} />
          <MeshDistortMaterial
            color="#8e6248"
            metalness={0.7}
            roughness={0.22}
            distort={0.22}
            speed={1.4}
          />
        </mesh>

        <mesh position={[0.8, 0.95, -0.2]} scale={0.16}>
          <icosahedronGeometry args={[1, 2]} />
          <meshStandardMaterial
            color="#e9c99a"
            metalness={1}
            roughness={0.15}
          />
        </mesh>

        <mesh position={[-0.85, -0.85, 0.1]} scale={0.12}>
          <icosahedronGeometry args={[1, 2]} />
          <meshStandardMaterial
            color="#c7a06e"
            metalness={0.9}
            roughness={0.2}
          />
        </mesh>
      </Float>
    </group>
  );
}

export default function HeroScene() {
  return (
    <div className="scene-container">
      <Canvas
        camera={{ position: [0, 0, 4.8], fov: 42 }}
        dpr={[1, 1.5]}
        gl={{ alpha: true, antialias: true }}
      >
        <ambientLight intensity={1.2} />
        <directionalLight position={[4, 5, 4]} intensity={3} color="#fff0d8" />
        <pointLight position={[-3, -2, 2]} intensity={2} color="#a66d43" />
        <pointLight position={[2, 2, -2]} intensity={1.5} color="#e5c69d" />

        <Sculpture />

        <Environment preset="studio" />
      </Canvas>
    </div>
  );
}
