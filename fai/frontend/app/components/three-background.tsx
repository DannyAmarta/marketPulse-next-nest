'use client';

import { Canvas, useFrame } from '@react-three/fiber';
import { useRef, useMemo, useState, useEffect } from 'react';
import * as THREE from 'three';

function Particles() {
  const meshRef = useRef<THREE.Points>(null);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  
  // Track mouse position
  useEffect(() => {
    const handleMouseMove = (event: MouseEvent) => {
      setMousePosition({
        x: (event.clientX / window.innerWidth) * 2 - 1,
        y: -(event.clientY / window.innerHeight) * 2 + 1,
      });
    };
    
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // Create particles
  const particlesData = useMemo(() => {
    const count = 1500;
    const positions = new Float32Array(count * 3);
    const scales = new Float32Array(count);
    const velocities = new Float32Array(count * 3);
    
    for (let i = 0; i < count; i++) {
      const i3 = i * 3;
      
      // Random positions in a larger space
      positions[i3] = (Math.random() - 0.5) * 50;
      positions[i3 + 1] = (Math.random() - 0.5) * 50;
      positions[i3 + 2] = (Math.random() - 0.5) * 30;
      
      // Random scales
      scales[i] = Math.random() * 0.5 + 0.2;
      
      // Random velocities for floating effect
      velocities[i3] = (Math.random() - 0.5) * 0.02;
      velocities[i3 + 1] = (Math.random() - 0.5) * 0.02;
      velocities[i3 + 2] = (Math.random() - 0.5) * 0.01;
    }
    
    return { positions, scales, velocities, count };
  }, []);

  // Animation loop
  useFrame((state) => {
    if (!meshRef.current) return;
    
    const positions = meshRef.current.geometry.attributes.position.array as Float32Array;
    const time = state.clock.getElapsedTime();
    
    for (let i = 0; i < particlesData.count; i++) {
      const i3 = i * 3;
      
      // Floating animation
      positions[i3] += particlesData.velocities[i3];
      positions[i3 + 1] += particlesData.velocities[i3 + 1];
      positions[i3 + 2] += particlesData.velocities[i3 + 2];
      
      // Add wave effect
      positions[i3 + 1] += Math.sin(time + positions[i3] * 0.1) * 0.002;
      
      // Mouse interaction - particles move away from cursor
      const dx = positions[i3] / 10 - mousePosition.x * 5;
      const dy = positions[i3 + 1] / 10 - mousePosition.y * 5;
      const distance = Math.sqrt(dx * dx + dy * dy);
      
      if (distance < 3) {
        const force = (3 - distance) * 0.01;
        positions[i3] += dx * force;
        positions[i3 + 1] += dy * force;
      }
      
      // Boundary wrapping
      if (positions[i3] > 25) positions[i3] = -25;
      if (positions[i3] < -25) positions[i3] = 25;
      if (positions[i3 + 1] > 25) positions[i3 + 1] = -25;
      if (positions[i3 + 1] < -25) positions[i3 + 1] = 25;
      if (positions[i3 + 2] > 15) positions[i3 + 2] = -15;
      if (positions[i3 + 2] < -15) positions[i3 + 2] = 15;
    }
    
    meshRef.current.geometry.attributes.position.needsUpdate = true;
    
    // Slow rotation
    meshRef.current.rotation.y = time * 0.05;
  });

  return (
    <points ref={meshRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={particlesData.count}
          array={particlesData.positions}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-scale"
          count={particlesData.count}
          array={particlesData.scales}
          itemSize={1}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.15}
        color="#34d399"
        transparent
        opacity={0.6}
        sizeAttenuation
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </points>
  );
}

function AnimatedSphere() {
  const meshRef = useRef<THREE.Mesh>(null);
  
  useFrame((state) => {
    if (!meshRef.current) return;
    const time = state.clock.getElapsedTime();
    
    meshRef.current.rotation.x = time * 0.1;
    meshRef.current.rotation.y = time * 0.15;
    meshRef.current.scale.setScalar(1 + Math.sin(time * 0.5) * 0.1);
  });
  
  return (
    <mesh ref={meshRef} position={[0, 0, -10]}>
      <icosahedronGeometry args={[3, 1]} />
      <meshBasicMaterial
        color="#10b981"
        wireframe
        transparent
        opacity={0.1}
      />
    </mesh>
  );
}

export function ThreeBackground() {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden">
      {/* Gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-zinc-950 via-emerald-950/20 to-zinc-950" />
      
      {/* Three.js Canvas */}
      <Canvas
        camera={{ position: [0, 0, 10], fov: 75 }}
        className="absolute inset-0"
        style={{ background: 'transparent' }}
      >
        <Particles />
        <AnimatedSphere />
      </Canvas>
      
      {/* Overlay gradient for depth */}
      <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-transparent to-transparent pointer-events-none" />
    </div>
  );
}
