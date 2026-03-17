import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

const darkMetal = new THREE.MeshStandardMaterial({
  color: '#111111',
  metalness: 0.9,
  roughness: 0.2,
});

const greenNeon = new THREE.MeshStandardMaterial({
  color: '#00E676',
  emissive: '#00E676',
  emissiveIntensity: 2,
  toneMapped: false,
});

export function Barbell(props: any) {
  const ref = useRef<THREE.Group>(null);
  useFrame((state) => {
    if (ref.current && props.animate !== false) {
      ref.current.rotation.y += 0.005;
      ref.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.5) * 0.1;
    }
  });
  return (
    <group ref={ref} {...props}>
      <mesh rotation={[0, 0, Math.PI / 2]} material={darkMetal}>
        <cylinderGeometry args={[0.05, 0.05, 4, 16]} />
      </mesh>
      <mesh position={[-1.2, 0, 0]} rotation={[0, 0, Math.PI / 2]} material={darkMetal}>
        <cylinderGeometry args={[0.1, 0.1, 0.1, 16]} />
      </mesh>
      <mesh position={[1.2, 0, 0]} rotation={[0, 0, Math.PI / 2]} material={darkMetal}>
        <cylinderGeometry args={[0.1, 0.1, 0.1, 16]} />
      </mesh>
      {[-1.3, -1.4, -1.5, 1.3, 1.4, 1.5].map((x, i) => (
        <mesh key={i} position={[x, 0, 0]} rotation={[0, 0, Math.PI / 2]} material={darkMetal}>
          <cylinderGeometry args={[0.6, 0.6, 0.08, 32]} />
        </mesh>
      ))}
      {[-1.3, 1.3].map((x, i) => (
        <mesh key={`neon-${i}`} position={[x, 0, 0]} rotation={[0, 0, Math.PI / 2]} material={greenNeon}>
          <ringGeometry args={[0.4, 0.45, 32]} />
        </mesh>
      ))}
    </group>
  );
}

export function Bench(props: any) {
  return (
    <group {...props}>
      <mesh position={[0, 0.5, 0]} material={new THREE.MeshStandardMaterial({ color: '#0a0a0a', roughness: 0.8 })}>
        <boxGeometry args={[0.6, 0.1, 2]} />
      </mesh>
      <mesh position={[0, 0.25, -0.8]} material={darkMetal}>
        <boxGeometry args={[0.4, 0.5, 0.1]} />
      </mesh>
      <mesh position={[0, 0.25, 0.8]} material={darkMetal}>
        <boxGeometry args={[0.4, 0.5, 0.1]} />
      </mesh>
      <mesh position={[0, 0.1, 0]} material={darkMetal}>
        <boxGeometry args={[0.1, 0.1, 1.6]} />
      </mesh>
      <mesh position={[0, 0.45, 0]} material={greenNeon}>
        <boxGeometry args={[0.62, 0.02, 2.02]} />
      </mesh>
    </group>
  );
}

export function SquatRack(props: any) {
  return (
    <group {...props}>
      <mesh position={[-0.6, 1.5, 0]} material={darkMetal}>
        <boxGeometry args={[0.1, 3, 0.1]} />
      </mesh>
      <mesh position={[0.6, 1.5, 0]} material={darkMetal}>
        <boxGeometry args={[0.1, 3, 0.1]} />
      </mesh>
      <mesh position={[-0.6, 1.5, -1]} material={darkMetal}>
        <boxGeometry args={[0.1, 3, 0.1]} />
      </mesh>
      <mesh position={[0.6, 1.5, -1]} material={darkMetal}>
        <boxGeometry args={[0.1, 3, 0.1]} />
      </mesh>
      <mesh position={[0, 2.9, 0]} material={darkMetal}>
        <boxGeometry args={[1.2, 0.1, 0.1]} />
      </mesh>
      <mesh position={[0, 2.9, -1]} material={darkMetal}>
        <boxGeometry args={[1.2, 0.1, 0.1]} />
      </mesh>
      <mesh position={[-0.6, 0.1, -0.5]} material={darkMetal}>
        <boxGeometry args={[0.1, 0.1, 1]} />
      </mesh>
      <mesh position={[0.6, 0.1, -0.5]} material={darkMetal}>
        <boxGeometry args={[0.1, 0.1, 1]} />
      </mesh>
      <mesh position={[-0.65, 1.5, 0]} material={greenNeon}>
        <boxGeometry args={[0.02, 3, 0.02]} />
      </mesh>
      <mesh position={[0.65, 1.5, 0]} material={greenNeon}>
        <boxGeometry args={[0.02, 3, 0.02]} />
      </mesh>
    </group>
  );
}

export function Dumbbell(props: any) {
  return (
    <group {...props}>
      <mesh rotation={[0, 0, Math.PI / 2]} material={darkMetal}>
        <cylinderGeometry args={[0.05, 0.05, 0.6, 16]} />
      </mesh>
      <mesh position={[-0.3, 0, 0]} rotation={[0, 0, Math.PI / 2]} material={darkMetal}>
        <cylinderGeometry args={[0.2, 0.2, 0.15, 32]} />
      </mesh>
      <mesh position={[0.3, 0, 0]} rotation={[0, 0, Math.PI / 2]} material={darkMetal}>
        <cylinderGeometry args={[0.2, 0.2, 0.15, 32]} />
      </mesh>
      <mesh position={[-0.3, 0, 0]} rotation={[0, 0, Math.PI / 2]} material={greenNeon}>
        <ringGeometry args={[0.1, 0.12, 32]} />
      </mesh>
      <mesh position={[0.3, 0, 0]} rotation={[0, 0, Math.PI / 2]} material={greenNeon}>
        <ringGeometry args={[0.1, 0.12, 32]} />
      </mesh>
    </group>
  );
}

export function WeightPlate(props: any) {
  const ref = useRef<THREE.Group>(null);
  useFrame((state) => {
    if (ref.current && props.animate !== false) {
      ref.current.rotation.y += 0.01;
      ref.current.rotation.x = Math.sin(state.clock.elapsedTime) * 0.2;
    }
  });
  return (
    <group ref={ref} {...props}>
      <mesh rotation={[Math.PI / 2, 0, 0]} material={darkMetal}>
        <cylinderGeometry args={[1.5, 1.5, 0.3, 32]} />
      </mesh>
      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 0.16, 0]} material={greenNeon}>
        <ringGeometry args={[0.4, 0.6, 32]} />
      </mesh>
    </group>
  );
}

export function Kettlebell(props: any) {
  const ref = useRef<THREE.Group>(null);
  useFrame((state) => {
    if (ref.current && props.animate !== false) {
      ref.current.rotation.y += 0.005;
      ref.current.position.y = Math.sin(state.clock.elapsedTime * 2) * 0.1;
    }
  });
  return (
    <group ref={ref} {...props}>
      <mesh position={[0, -0.5, 0]} material={darkMetal}>
        <sphereGeometry args={[0.8, 32, 32]} />
      </mesh>
      <mesh position={[0, 0.5, 0]} rotation={[Math.PI / 2, 0, 0]} material={darkMetal}>
        <torusGeometry args={[0.5, 0.15, 16, 32, Math.PI]} />
      </mesh>
      <mesh position={[0, -0.5, 0]} rotation={[Math.PI / 2, 0, 0]} material={greenNeon}>
        <ringGeometry args={[0.81, 0.85, 32]} />
      </mesh>
    </group>
  );
}

export function PunchingBag(props: any) {
  const ref = useRef<THREE.Group>(null);
  useFrame((state) => {
    if (ref.current && props.animate !== false) {
      ref.current.rotation.z = Math.sin(state.clock.elapsedTime * 2) * 0.05;
      ref.current.rotation.y += 0.005;
    }
  });
  return (
    <group ref={ref} {...props}>
      <mesh position={[0, -1, 0]} material={new THREE.MeshStandardMaterial({ color: '#111111', roughness: 0.8, metalness: 0.1 })}>
        <cylinderGeometry args={[0.6, 0.6, 2.5, 32]} />
      </mesh>
      <mesh position={[0, -0.2, 0]} material={greenNeon}>
        <cylinderGeometry args={[0.61, 0.61, 0.2, 32]} />
      </mesh>
      <mesh position={[0, 0.8, 0]} material={new THREE.MeshStandardMaterial({ color: '#888888', metalness: 0.9, roughness: 0.1 })}>
        <cylinderGeometry args={[0.05, 0.05, 1, 8]} />
      </mesh>
    </group>
  );
}

export function CyberGymScene() {
  const stripRef = useRef<THREE.Group>(null);
  
  useFrame((state) => {
    if (stripRef.current) {
      // Smooth ambient motion for the neon strips
      stripRef.current.position.z = (state.clock.elapsedTime * 2) % 20;
    }
  });

  const darkMatte = <meshStandardMaterial color="#020202" roughness={0.9} metalness={0.2} />;
  const neonGreen = <meshBasicMaterial color="#00E676" />;
  const neonGreenDim = <meshBasicMaterial color="#00B259" />;

  return (
    <group>
      {/* Left Wall */}
      <mesh position={[-8, 2, -50]}>
        <boxGeometry args={[1, 10, 120]} />
        {darkMatte}
      </mesh>
      {/* Right Wall */}
      <mesh position={[8, 2, -50]}>
        <boxGeometry args={[1, 10, 120]} />
        {darkMatte}
      </mesh>
      {/* Ceiling */}
      <mesh position={[0, 7, -50]}>
        <boxGeometry args={[16, 1, 120]} />
        {darkMatte}
      </mesh>

      {/* Floor Edge Trims */}
      <mesh position={[-7.4, -2.48, -50]}>
        <boxGeometry args={[0.2, 0.05, 120]} />
        <meshStandardMaterial color="#111" roughness={0.2} metalness={0.8} />
      </mesh>
      <mesh position={[7.4, -2.48, -50]}>
        <boxGeometry args={[0.2, 0.05, 120]} />
        <meshStandardMaterial color="#111" roughness={0.2} metalness={0.8} />
      </mesh>

      {/* Moving Wall & Floor Strips */}
      <group ref={stripRef}>
        {[...Array(10)].map((_, i) => (
          <group key={i}>
            {/* Left Wall Strip */}
            <mesh position={[-7.45, 2, -120 + i * 20]}>
              <boxGeometry args={[0.05, 6, 0.2]} />
              {neonGreen}
            </mesh>
            {/* Right Wall Strip */}
            <mesh position={[7.45, 2, -120 + i * 20]}>
              <boxGeometry args={[0.05, 6, 0.2]} />
              {neonGreen}
            </mesh>
            {/* Ceiling Strip */}
            <mesh position={[0, 6.45, -120 + i * 20]}>
              <boxGeometry args={[14, 0.05, 0.2]} />
              {neonGreenDim}
            </mesh>
          </group>
        ))}
      </group>
    </group>
  );
}
