import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Points, PointMaterial } from '@react-three/drei';
import * as THREE from 'three';

function Particles({ count = 1000 }) {
  const points = useMemo(() => {
    const p = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      p[i * 3] = (Math.random() - 0.5) * 10;
      p[i * 3 + 1] = (Math.random() - 0.5) * 10;
      p[i * 3 + 2] = (Math.random() - 0.5) * 10;
    }
    return p;
  }, [count]);

  const pointsRef = useRef<THREE.Points>(null!);

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    pointsRef.current.rotation.y = time * 0.05;
    pointsRef.current.rotation.x = time * 0.02;
  });

  return (
    <Points ref={pointsRef} positions={points} stride={3} frustumCulled={false}>
      <PointMaterial
        transparent
        color="#007FFF"
        size={0.02}
        sizeAttenuation={true}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </Points>
  );
}

function FloatingCar() {
  // Simple representation of a "car" or glossy object since we don't have a model
  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={1}>
      <mesh>
        <boxGeometry args={[2, 0.5, 4]} />
        <meshStandardMaterial 
          color="#1A1A1A" 
          metalness={1} 
          roughness={0.1} 
          emissive="#007FFF"
          emissiveIntensity={0.2}
        />
      </mesh>
      <mesh position={[0, 0.4, -0.5]}>
        <boxGeometry args={[1.8, 0.6, 2]} />
        <meshStandardMaterial 
          color="#1A1A1A" 
          metalness={1} 
          roughness={0.05}
          emissive="#007FFF"
          emissiveIntensity={0.1}
        />
      </mesh>
    </Float>
  );
}

export default function ThreeBackground() {
  return (
    <div className="absolute inset-0 -z-10 bg-luxury-black">
      <Canvas camera={{ position: [0, 0, 5], fov: 75 }}>
        <ambientLight intensity={0.5} />
        <pointLight position={[10, 10, 10]} intensity={1} color="#007FFF" />
        <pointLight position={[-10, -10, -10]} intensity={0.5} color="#D4AF37" />
        <spotLight position={[0, 5, 0]} intensity={2} color="#FFFFFF" />
        <Particles count={2000} />
        <FloatingCar />
      </Canvas>
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-luxury-black/50 to-luxury-black" />
    </div>
  );
}
