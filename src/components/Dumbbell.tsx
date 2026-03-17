import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export function Dumbbell(props: any) {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += 0.002;
      groupRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.5) * 0.1;
      groupRef.current.position.y = Math.sin(state.clock.elapsedTime) * 0.1;
    }
  });

  const accentMaterial = (
    <meshStandardMaterial
      color="#00E676"
      metalness={0.6}
      roughness={0.2}
      envMapIntensity={1}
    />
  );

  const darkMetalMaterial = (
    <meshStandardMaterial
      color="#111111"
      metalness={0.8}
      roughness={0.2}
      envMapIntensity={0.5}
    />
  );

  return (
    <group ref={groupRef} {...props}>
      {/* Handle */}
      <mesh rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.15, 0.15, 2.5, 32]} />
        {accentMaterial}
      </mesh>

      {/* Left Weights */}
      <mesh position={[-1.25, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.8, 0.8, 0.5, 32]} />
        {darkMetalMaterial}
      </mesh>
      <mesh position={[-1.6, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.6, 0.6, 0.4, 32]} />
        {darkMetalMaterial}
      </mesh>

      {/* Right Weights */}
      <mesh position={[1.25, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.8, 0.8, 0.5, 32]} />
        {darkMetalMaterial}
      </mesh>
      <mesh position={[1.6, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.6, 0.6, 0.4, 32]} />
        {darkMetalMaterial}
      </mesh>
    </group>
  );
}
