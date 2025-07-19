import { useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Float } from '@react-three/drei';
import { Mesh, Group, Shape, ExtrudeGeometry } from 'three';
import * as THREE from 'three';

const LogoGeometry = () => {
  const groupRef = useRef<Group>(null);
  const [hovered, setHovered] = useState(false);

  useFrame((state) => {
    if (groupRef.current) {
      // Gentle rotation animation
      groupRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.1;
      groupRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.3) * 0.05;
      
      // Scale animation on hover
      const targetScale = hovered ? 1.1 : 1;
      groupRef.current.scale.lerp({ x: targetScale, y: targetScale, z: targetScale } as any, 0.1);
    }
  });

  return (
    <Float speed={2} rotationIntensity={0.2} floatIntensity={0.5}>
      <group 
        ref={groupRef}
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
      >
        {/* Main arrow shape - blue part */}
        <mesh position={[0, 0, 0.1]}>
          <extrudeGeometry
            args={[
              new THREE.Shape()
                .moveTo(-1, -1)
                .lineTo(1.5, 0)
                .lineTo(-1, 1)
                .lineTo(-0.5, 0)
                .closePath(),
              { depth: 0.3, bevelEnabled: true, bevelSize: 0.02, bevelThickness: 0.01 }
            ]}
          />
          <meshStandardMaterial color="#4F46E5" metalness={0.3} roughness={0.4} />
        </mesh>

        {/* White/light part */}
        <mesh position={[-0.2, 0, 0.2]}>
          <extrudeGeometry
            args={[
              new THREE.Shape()
                .moveTo(-0.8, -0.8)
                .lineTo(-0.2, 0)
                .lineTo(-0.8, 0.8)
                .lineTo(-1.2, 0.4)
                .lineTo(-1.2, -0.4)
                .closePath(),
              { depth: 0.2, bevelEnabled: true, bevelSize: 0.01, bevelThickness: 0.005 }
            ]}
          />
          <meshStandardMaterial color="#E5E7EB" metalness={0.1} roughness={0.6} />
        </mesh>

        {/* Circle element */}
        <mesh position={[-0.3, 0, 0.3]}>
          <cylinderGeometry args={[0.15, 0.15, 0.1, 32]} />
          <meshStandardMaterial color="#4F46E5" metalness={0.4} roughness={0.3} />
        </mesh>

        {/* Inner circle */}
        <mesh position={[-0.3, 0, 0.35]}>
          <cylinderGeometry args={[0.08, 0.08, 0.02, 32]} />
          <meshStandardMaterial color="#FFFFFF" metalness={0.0} roughness={0.8} />
        </mesh>
      </group>
    </Float>
  );
};

interface Logo3DProps {
  className?: string;
  size?: 'small' | 'medium' | 'large';
  enableControls?: boolean;
}

export const Logo3D = ({ className = "", size = "medium", enableControls = false }: Logo3DProps) => {
  const getSize = () => {
    switch (size) {
      case 'small': return { width: 120, height: 120 };
      case 'large': return { width: 200, height: 200 };
      default: return { width: 150, height: 150 };
    }
  };

  const { width, height } = getSize();

  return (
    <div className={`${className}`} style={{ width, height }}>
      <Canvas
        camera={{ position: [0, 0, 5], fov: 50 }}
        style={{ background: 'transparent' }}
      >
        {/* Lighting setup */}
        <ambientLight intensity={0.4} />
        <directionalLight 
          position={[10, 10, 5]} 
          intensity={1.2} 
          castShadow
          shadow-mapSize-width={2048}
          shadow-mapSize-height={2048}
        />
        <pointLight position={[-10, -10, -10]} intensity={0.3} color="#4F46E5" />
        
        {/* Logo geometry */}
        <LogoGeometry />
        
        {/* Optional orbit controls */}
        {enableControls && (
          <OrbitControls 
            enableZoom={false} 
            enablePan={false}
            autoRotate
            autoRotateSpeed={1}
          />
        )}
      </Canvas>
    </div>
  );
};