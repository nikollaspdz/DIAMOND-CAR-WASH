import React, { useRef } from 'react';
import { Canvas, useFrame, useLoader } from '@react-three/fiber';
import { Float, useTexture } from '@react-three/drei';
import * as THREE from 'three';

function RotatingLogo3D() {
  const texture = useTexture('https://i.imgur.com/OLH58MJ.png');
  const meshRef = useRef<THREE.Mesh>(null!);

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    // Slow rotation on its own axis
    meshRef.current.rotation.y = time * 0.1;
  });

  return (
    <Float speed={1.5} rotationIntensity={0.2} floatIntensity={0.5}>
      <mesh ref={meshRef} scale={[8, 8, 1]}>
        <planeGeometry args={[1, 1]} />
        <meshBasicMaterial 
          map={texture} 
          transparent={true} 
          opacity={0.04} 
          side={THREE.DoubleSide}
          depthWrite={false}
        />
      </mesh>
    </Float>
  );
}

export default function BackgroundLogo() {
  return (
    <div className="fixed inset-0 -z-20 pointer-events-none overflow-hidden">
      <Canvas camera={{ position: [0, 0, 10], fov: 75 }}>
        <RotatingLogo3D />
      </Canvas>
      {/* Subtle overlay to ensure readability */}
      <div className="absolute inset-0 bg-luxury-black/10" />
    </div>
  );
}
