import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import * as THREE from 'three';

function AnimatedShape() {
  const ref = useRef<THREE.Mesh | null>(null);
  useFrame((state, delta) => {
    if (!ref.current) return;
    ref.current.rotation.y += delta * 0.3;
    ref.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.3) * 0.1;
  });
  return (
    <mesh ref={ref} scale={1.25} position={[0, 0, 0]}>
      <icosahedronGeometry args={[1.2, 2]} />
      <meshStandardMaterial color="#14b8a6" roughness={0.2} metalness={0.6} />
    </mesh>
  );
}

export default function Hero3D({ className = 'h-72 md:h-96 rounded-xl overflow-hidden' }: { className?: string }) {
  return (
    <div className={className}>
      <Canvas camera={{ position: [0, 0, 4], fov: 50 }}>
        <ambientLight intensity={0.6} />
        <directionalLight position={[5, 5, 5]} intensity={0.8} />
        <AnimatedShape />
        <OrbitControls enablePan={false} enableZoom={false} rotateSpeed={0.4} />
      </Canvas>
    </div>
  );
}
