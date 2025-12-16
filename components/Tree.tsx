import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { Sparkles } from '@react-three/drei';

const TreeLayer = ({ 
  position, 
  scale, 
  radius 
}: { 
  position: [number, number, number]; 
  scale: [number, number, number];
  radius: number;
}) => {
  return (
    <mesh position={position} scale={scale} castShadow receiveShadow>
      <coneGeometry args={[radius, 1.5, 32, 1, true]} />
      <meshStandardMaterial 
        color="#034932" 
        roughness={0.3}
        metalness={0.1}
        side={THREE.DoubleSide}
      />
    </mesh>
  );
};

const Tree = () => {
  const groupRef = useRef<THREE.Group>(null);

  // Subtle breathing animation for the tree
  useFrame((state) => {
    if (groupRef.current) {
      const t = state.clock.getElapsedTime();
      groupRef.current.rotation.y = Math.sin(t * 0.1) * 0.05;
    }
  });

  return (
    <group ref={groupRef} position={[0, -2, 0]}>
      {/* Tree Layers */}
      <TreeLayer position={[0, 0.5, 0]} scale={[1.5, 1.2, 1.5]} radius={2.2} />
      <TreeLayer position={[0, 1.5, 0]} scale={[1.3, 1.2, 1.3]} radius={1.8} />
      <TreeLayer position={[0, 2.5, 0]} scale={[1.1, 1.2, 1.1]} radius={1.4} />
      <TreeLayer position={[0, 3.4, 0]} scale={[0.9, 1.2, 0.9]} radius={1.0} />
      <TreeLayer position={[0, 4.2, 0]} scale={[0.7, 1.2, 0.7]} radius={0.6} />

      {/* Trunk */}
      <mesh position={[0, -0.5, 0]} receiveShadow>
        <cylinderGeometry args={[0.4, 0.6, 2, 16]} />
        <meshStandardMaterial color="#3E2723" roughness={0.9} />
      </mesh>

      {/* Internal Glow for magical effect */}
      <pointLight position={[0, 2, 0]} intensity={2} color="#FBBF24" distance={5} decay={2} />

      {/* Floating Sparkles around the tree */}
      <Sparkles 
        count={100} 
        scale={8} 
        size={4} 
        speed={0.4} 
        opacity={0.5} 
        color="#FDE68A"
      />
    </group>
  );
};

export default Tree;