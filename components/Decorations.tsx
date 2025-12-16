import React, { useRef, useState, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { Text, Html, Float, Sparkles } from '@react-three/drei';
import * as THREE from 'three';
import { OrnamentData } from '../types';

// --- Shared Materials ---
const GoldMaterial = <meshStandardMaterial color="#C5A059" metalness={0.8} roughness={0.2} />;
const BlackMaterial = <meshStandardMaterial color="#1a1a1a" metalness={0.5} roughness={0.2} />;
const WhiteMaterial = <meshStandardMaterial color="#f0f0f0" metalness={0.1} roughness={0.5} />;
const RedMaterial = <meshStandardMaterial color="#D32F2F" metalness={0.4} roughness={0.2} />;
const EmeraldMaterial = <meshStandardMaterial color="#064E3B" metalness={0.6} roughness={0.2} />;

// --- Ornament Shape Components ---

const Hanger = ({ height = 0.5 }: { height?: number }) => (
  <group position={[0, height, 0]}>
    <mesh position={[0, 0.1, 0]}>
      <cylinderGeometry args={[0.02, 0.02, 0.2, 8]} />
      {GoldMaterial}
    </mesh>
    <mesh position={[0, 0.2, 0]} rotation={[0, 0, Math.PI / 2]}>
      <torusGeometry args={[0.05, 0.01, 8, 16]} />
      {GoldMaterial}
    </mesh>
  </group>
);

const ShapePlane = () => (
  <group>
    <Hanger height={0.3} />
    <group rotation={[0, 0, Math.PI / 8]} scale={0.6}>
      {/* Body */}
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <capsuleGeometry args={[0.15, 0.8, 4, 8]} />
        {GoldMaterial}
      </mesh>
      {/* Wings */}
      <mesh position={[0, 0, 0.1]}>
        <boxGeometry args={[1.2, 0.05, 0.3]} />
        {GoldMaterial}
      </mesh>
      {/* Tail */}
      <mesh position={[0, 0, -0.35]}>
        <boxGeometry args={[0.4, 0.05, 0.2]} />
        {GoldMaterial}
      </mesh>
      <mesh position={[0, 0.15, -0.35]}>
        <boxGeometry args={[0.05, 0.3, 0.2]} />
        {GoldMaterial}
      </mesh>
    </group>
  </group>
);

const ShapePen = () => (
  <group>
    <Hanger height={0.5} />
    <group rotation={[0, 0, -Math.PI / 6]} scale={0.7}>
      {/* Body */}
      <mesh position={[0, 0, 0]}>
        <cylinderGeometry args={[0.08, 0.08, 0.8, 16]} />
        {BlackMaterial}
      </mesh>
      {/* Tip */}
      <mesh position={[0, -0.5, 0]}>
        <coneGeometry args={[0.08, 0.2, 16]} />
        {GoldMaterial}
      </mesh>
      {/* Cap/Clip */}
      <mesh position={[0, 0.3, 0]}>
        <cylinderGeometry args={[0.09, 0.09, 0.25, 16]} />
        {GoldMaterial}
      </mesh>
      <mesh position={[0.1, 0.25, 0]} rotation={[0, 0, -0.1]}>
        <boxGeometry args={[0.05, 0.3, 0.02]} />
        {GoldMaterial}
      </mesh>
    </group>
  </group>
);

const ShapeHeadphones = () => (
  <group>
    <Hanger height={0.4} />
    <group scale={0.5}>
      {/* Headband */}
      <mesh position={[0, 0.2, 0]}>
        <torusGeometry args={[0.4, 0.05, 8, 24, Math.PI]} />
        <meshStandardMaterial color="#1a1a1a" />
      </mesh>
      {/* Cups */}
      <mesh position={[-0.42, 0.1, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.15, 0.15, 0.1, 16]} />
        {GoldMaterial}
      </mesh>
      <mesh position={[0.42, 0.1, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.15, 0.15, 0.1, 16]} />
        {GoldMaterial}
      </mesh>
      {/* Pads */}
      <mesh position={[-0.38, 0.1, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.12, 0.15, 0.05, 16]} />
        {BlackMaterial}
      </mesh>
      <mesh position={[0.38, 0.1, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.12, 0.15, 0.05, 16]} />
        {BlackMaterial}
      </mesh>
    </group>
  </group>
);

const ShapeHeart = () => {
  const shape = useMemo(() => {
    const s = new THREE.Shape();
    const x = 0, y = 0;
    s.moveTo(x + 0.25, y + 0.25);
    s.bezierCurveTo(x + 0.25, y + 0.25, x + 0.20, y, x, y);
    s.bezierCurveTo(x - 0.30, y, x - 0.30, y + 0.35, x - 0.30, y + 0.35);
    s.bezierCurveTo(x - 0.30, y + 0.55, x - 0.10, y + 0.77, x + 0.25, y + 0.95);
    s.bezierCurveTo(x + 0.60, y + 0.77, x + 0.80, y + 0.55, x + 0.80, y + 0.35);
    s.bezierCurveTo(x + 0.80, y + 0.35, x + 0.80, y, x + 0.50, y);
    s.bezierCurveTo(x + 0.35, y, x + 0.25, y + 0.25, x + 0.25, y + 0.25);
    return s;
  }, []);

  return (
    <group>
      <Hanger height={0.35} />
      <group position={[-0.12, -0.4, 0]} scale={0.5}>
         <mesh rotation={[0, 0, Math.PI]}>
            <extrudeGeometry args={[shape, { depth: 0.1, bevelEnabled: true, bevelThickness: 0.02, bevelSize: 0.02, bevelSegments: 3 }]} />
            {RedMaterial}
         </mesh>
      </group>
    </group>
  );
};

const ShapePiano = () => (
  <group>
    <Hanger height={0.4} />
    <group scale={0.5} position={[0, -0.1, 0]}>
        {/* Main Body */}
        <mesh position={[0, 0.3, -0.1]}>
            <boxGeometry args={[0.8, 0.6, 0.3]} />
            {BlackMaterial}
        </mesh>
        {/* Keybed */}
        <mesh position={[0, 0.1, 0.15]}>
            <boxGeometry args={[0.8, 0.1, 0.2]} />
            {WhiteMaterial}
        </mesh>
        {/* Black Keys (Simulated as one strip with texture or just simple blocks) */}
        <mesh position={[0, 0.18, 0.15]}>
            <boxGeometry args={[0.7, 0.05, 0.1]} />
            {BlackMaterial}
        </mesh>
    </group>
  </group>
);

const ShapeBook = () => (
  <group>
    <Hanger height={0.4} />
    <group rotation={[0, Math.PI / 4, Math.PI / 6]} scale={0.6}>
      {/* Cover */}
      <mesh>
        <boxGeometry args={[0.6, 0.8, 0.12]} />
        {EmeraldMaterial}
      </mesh>
      {/* Pages */}
      <mesh position={[0.02, 0, 0]}>
        <boxGeometry args={[0.55, 0.75, 0.13]} />
        <meshStandardMaterial color="#FFF8E1" metalness={0.1} />
      </mesh>
      {/* Spine Detail */}
      <mesh position={[-0.28, 0, 0]}>
        <boxGeometry args={[0.05, 0.8, 0.14]} />
        {GoldMaterial}
      </mesh>
    </group>
  </group>
);

const ShapeCrafts = () => (
  <group>
    <Hanger height={0.4} />
    <group scale={0.6}>
      {/* Yarn Ball */}
      <mesh>
        <sphereGeometry args={[0.35, 16, 16]} />
        <meshStandardMaterial color="#E57373" roughness={0.8} />
      </mesh>
      {/* Texture Rings */}
      <mesh rotation={[1, 1, 0]}>
        <torusGeometry args={[0.34, 0.02, 8, 16]} />
        <meshStandardMaterial color="#EF9A9A" />
      </mesh>
       <mesh rotation={[0, 2, 1]}>
        <torusGeometry args={[0.34, 0.02, 8, 16]} />
        <meshStandardMaterial color="#EF9A9A" />
      </mesh>
      {/* Needles */}
      <mesh rotation={[0, 0, Math.PI / 4]} position={[0, 0, 0.2]}>
        <cylinderGeometry args={[0.02, 0.02, 1.2, 8]} />
        {GoldMaterial}
      </mesh>
      <mesh rotation={[0, 0, -Math.PI / 4]} position={[0, 0, -0.2]}>
        <cylinderGeometry args={[0.02, 0.02, 1.2, 8]} />
        {GoldMaterial}
      </mesh>
    </group>
  </group>
);

const ShapeArt = () => {
    const shape = useMemo(() => {
        const s = new THREE.Shape();
        // Kidney palette shape roughly
        s.moveTo(0, 0);
        s.bezierCurveTo(0.5, 0.1, 0.5, 0.8, 0, 0.8);
        s.bezierCurveTo(-0.5, 0.8, -0.5, 0.3, -0.2, 0.3); // thumb hole area
        s.bezierCurveTo(-0.3, 0.1, -0.2, 0, 0, 0);
        return s;
    }, []);
    return (
        <group>
            <Hanger height={0.5} />
            <group scale={0.7} rotation={[0, 0, -0.2]}>
                <mesh position={[0, 0, 0]}>
                    <extrudeGeometry args={[shape, { depth: 0.05, bevelEnabled: true, bevelThickness: 0.01, bevelSize: 0.01, bevelSegments: 2 }]} />
                    <meshStandardMaterial color="#D7CCC8" roughness={0.6} />
                </mesh>
                {/* Paint blobs */}
                <mesh position={[0.1, 0.6, 0.05]}>
                    <sphereGeometry args={[0.08, 16, 16]} />
                    <meshStandardMaterial color="#F44336" roughness={0.2} />
                </mesh>
                <mesh position={[-0.1, 0.65, 0.05]}>
                    <sphereGeometry args={[0.08, 16, 16]} />
                    <meshStandardMaterial color="#2196F3" roughness={0.2} />
                </mesh>
                <mesh position={[0.2, 0.4, 0.05]}>
                    <sphereGeometry args={[0.08, 16, 16]} />
                    <meshStandardMaterial color="#FFEB3B" roughness={0.2} />
                </mesh>
            </group>
        </group>
    );
}

const ORNAMENT_COMPONENTS: Record<string, React.FC> = {
  'plane': ShapePlane,
  'pen': ShapePen,
  'headphones': ShapeHeadphones,
  'heart': ShapeHeart,
  'piano': ShapePiano,
  'book': ShapeBook,
  'crafts': ShapeCrafts,
  'paint': ShapeArt,
};

// Themed Item Types
const ORNAMENT_TYPES = [
  { id: 'plane', icon: '✈️', label: 'Flight' },
  { id: 'pen', icon: '🖊️', label: 'Writing' },
  { id: 'headphones', icon: '🎧', label: 'Music' },
  { id: 'heart', icon: '❤️', label: 'Love' },
  { id: 'piano', icon: '🎹', label: 'Piano' },
  { id: 'book', icon: '📖', label: 'Reading' },
  { id: 'crafts', icon: '🧶', label: 'Craft' },
  { id: 'paint', icon: '🎨', label: 'Art' },
];

interface SpecialOrnamentProps {
  data: OrnamentData;
  delay?: number;
}

const SpecialOrnament: React.FC<SpecialOrnamentProps> = ({ data, delay = 0 }) => {
  const [hovered, setHovered] = useState(false);
  const meshRef = useRef<THREE.Group>(null);
  
  const ShapeComponent = ORNAMENT_COMPONENTS[data.id] || ShapePlane;

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = Math.sin(state.clock.getElapsedTime() * 0.5 + delay) * 0.2;
    }
  });

  return (
    <group position={data.position} scale={data.scale || 1}>
        <Float speed={2} rotationIntensity={0.2} floatIntensity={0.2} floatingRange={[-0.05, 0.05]}>
            <group 
                ref={meshRef}
                onPointerOver={(e) => { e.stopPropagation(); document.body.style.cursor = 'pointer'; setHovered(true); }}
                onPointerOut={(e) => { e.stopPropagation(); document.body.style.cursor = 'auto'; setHovered(false); }}
            >
                {/* The 3D Shape */}
                <ShapeComponent />

                {/* Hover Effect Light */}
                {hovered && <pointLight distance={1} intensity={2} color="#FDE68A" />}

                {/* Hover Label */}
                <Html position={[0, 0.7, 0]} center transform sprite distanceFactor={6} style={{ pointerEvents: 'none' }}>
                    <div className={`px-2 py-0.5 bg-black/60 text-gold-100 rounded text-[10px] font-serif tracking-widest uppercase transition-opacity duration-300 ${hovered ? 'opacity-100' : 'opacity-0'}`}>
                        {data.label}
                    </div>
                </Html>
            </group>
        </Float>
    </group>
  );
};

interface EnvelopeTriggerProps {
  onOpen: () => void;
}

const EnvelopeTrigger: React.FC<EnvelopeTriggerProps> = ({ onOpen }) => {
  const ref = useRef<THREE.Group>(null);
  const [hovered, setHovered] = useState(false);

  // Define Heart Shape for the seal
  const heartShape = useMemo(() => {
    const s = new THREE.Shape();
    s.moveTo(0, -0.08);
    s.bezierCurveTo(0.08, -0.03, 0.13, 0.05, 0.06, 0.10); 
    s.bezierCurveTo(0.03, 0.12, 0, 0.08, 0, 0.04); 
    s.bezierCurveTo(0, 0.08, -0.03, 0.12, -0.06, 0.10); 
    s.bezierCurveTo(-0.13, 0.05, -0.08, -0.03, 0, -0.08); 
    return s;
  }, []);

  useFrame((state) => {
    if (ref.current) {
      ref.current.rotation.y += 0.02;
      ref.current.position.y = 1.8 + Math.sin(state.clock.getElapsedTime() * 1.5) * 0.1;
    }
  });

  return (
    <group position={[0, 0, 2.8]}> 
       <Float speed={4} rotationIntensity={0.5} floatIntensity={1}>
        <group 
          ref={ref}
          onClick={(e) => { e.stopPropagation(); onOpen(); }}
          onPointerOver={() => { document.body.style.cursor = 'pointer'; setHovered(true); }}
          onPointerOut={() => { document.body.style.cursor = 'auto'; setHovered(false); }}
        >
          {/* Transparent Glass Envelope Body */}
          <mesh castShadow receiveShadow>
            <boxGeometry args={[0.8, 0.5, 0.05]} />
            <meshPhysicalMaterial 
              color={hovered ? "#FFFFFF" : "#F8FAFC"} 
              transmission={0.95} 
              opacity={1}
              metalness={0.1} 
              roughness={0.05}
              thickness={0.2} 
              ior={1.5}
            />
          </mesh>
          
          {/* Red Heart Seal */}
          <mesh position={[0, 0, 0.03]}>
            <extrudeGeometry args={[heartShape, { depth: 0.02, bevelEnabled: true, bevelThickness: 0.01, bevelSize: 0.005, bevelSegments: 3 }]} />
            <meshStandardMaterial color="#EF4444" metalness={0.3} roughness={0.3} />
          </mesh>
          
          {/* "Open Me" Text Hint */}
          <Html position={[0, 0.5, 0]} center transform sprite distanceFactor={5}>
            <div className={`px-2 py-1 bg-black/70 text-gold-300 rounded text-xs whitespace-nowrap font-serif transition-opacity ${hovered ? 'opacity-100' : 'opacity-0'}`}>
              Tap to Open
            </div>
          </Html>
        </group>
       </Float>
    </group>
  );
};

const Decorations = ({ onOpenCard }: { onOpenCard: () => void }) => {
  // Procedurally generate positions for the specific ornaments
  const ornaments = useMemo(() => {
    const count = 35; // Total number of ornaments to populate the tree
    return Array.from({ length: count }).map((_, i) => {
      // Pick a type cyclically
      const type = ORNAMENT_TYPES[i % ORNAMENT_TYPES.length];
      
      // Spiral positioning logic
      // Height from bottom (-1) to top (3.5)
      const t = i / count;
      const height = -1.2 + t * 5.0; 
      
      // Radius tapers as height increases (cone shape)
      // Base radius ~2.0, Top radius ~0.5
      const maxRadius = 2.2;
      const minRadius = 0.4;
      const radius = maxRadius * (1 - t) + minRadius * t * 0.5 + (Math.random() * 0.2); // slight random offset
      
      const angle = t * Math.PI * 10; // 5 full rotations
      
      const x = Math.sin(angle) * radius;
      const z = Math.cos(angle) * radius;

      return {
        ...type,
        // Unique ID for React key
        instanceId: `${type.id}-${i}`,
        position: [x, height, z] as [number, number, number],
        scale: 0.8 + Math.random() * 0.2, // Slight size variation
      };
    });
  }, []);

  return (
    <group position={[0, -2, 0]}>
      {ornaments.map((item, i) => (
        <SpecialOrnament key={item.instanceId} data={item} delay={i * 0.1} />
      ))}
      
      <EnvelopeTrigger onOpen={onOpenCard} />
      
      {/* The Star Topper */}
      <mesh position={[0, 4.8, 0]}>
        <octahedronGeometry args={[0.3, 0]} />
        <meshStandardMaterial 
            color="#FCD34D" 
            emissive="#FCD34D" 
            emissiveIntensity={2} 
            toneMapped={false} 
        />
        <pointLight intensity={1.5} color="#FCD34D" distance={4} decay={2} />
        <Sparkles count={20} scale={2} size={2} speed={0.4} opacity={1} color="#FFF" />
      </mesh>
    </group>
  );
};

export default Decorations;