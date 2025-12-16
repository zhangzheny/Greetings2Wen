import React, { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, PerspectiveCamera, Environment, ContactShadows } from '@react-three/drei';
import { EffectComposer, Bloom, Vignette } from '@react-three/postprocessing';
import Tree from './Tree';
import Decorations from './Decorations';

interface SceneProps {
  onOpenCard: () => void;
}

const Scene: React.FC<SceneProps> = ({ onOpenCard }) => {
  return (
    <Canvas shadows dpr={[1, 2]}>
      <PerspectiveCamera makeDefault position={[0, 2, 8]} fov={50} />
      
      {/* Cinematic Lighting */}
      <ambientLight intensity={0.5} color="#ffffff" />
      <spotLight 
        position={[5, 5, 5]} 
        angle={0.5} 
        penumbra={1} 
        intensity={2} 
        castShadow 
        shadow-mapSize={1024} 
        color="#FDE68A"
      />
      <pointLight position={[-5, 5, -5]} intensity={1} color="#064E3B" />
      
      {/* Environment for Reflections */}
      <Environment preset="sunset" blur={0.8} background={false} />

      <group position={[0, -1, 0]}>
        <Tree />
        <Decorations onOpenCard={onOpenCard} />
        <ContactShadows opacity={0.5} scale={10} blur={2.5} far={4} color="#000" />
      </group>

      {/* Post Processing for Cinematic Feel */}
      <EffectComposer disableNormalPass>
        <Bloom 
          luminanceThreshold={1} 
          mipmapBlur 
          intensity={1.5} 
          radius={0.4}
        />
        <Vignette eskil={false} offset={0.1} darkness={0.4} />
      </EffectComposer>

      <OrbitControls 
        minPolarAngle={Math.PI / 4} 
        maxPolarAngle={Math.PI / 2}
        enablePan={false}
        minDistance={4}
        maxDistance={12}
        autoRotate
        autoRotateSpeed={0.5}
      />
    </Canvas>
  );
};

export default Scene;