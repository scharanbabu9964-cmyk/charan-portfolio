import React, { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { Canvas, useFrame } from '@react-three/fiber';
import { RoundedBox } from '@react-three/drei';

function GlossyCubeCluster({ paused, theme }) {
  const groupRef = useRef();
  const berserk = theme === 'berserk';

  const cubePositions = useMemo(() => {
    const pts = [];
    for (let x = -1; x <= 1; x++) {
      for (let y = -1; y <= 1; y++) {
        for (let z = -1; z <= 1; z++) {
          if (x === 1 && y === 1 && z === 1) continue;
          if (x === -1 && y === -1 && z === -1) continue;
          if (x === 1 && y === -1 && z === 1) continue;
          if (x === 0 && y === 1 && z === 1) continue;
          pts.push([x * 0.62, y * 0.62, z * 0.62]);
        }
      }
    }
    return pts;
  }, []);

  useFrame((state, delta) => {
    if (!groupRef.current || paused) return;
    groupRef.current.rotation.y += delta * 0.28;
    groupRef.current.rotation.x = THREE.MathUtils.damp(
      groupRef.current.rotation.x,
      0.38 - state.pointer.y * 0.2,
      4,
      delta
    );
  });

  return (
    <group ref={groupRef} rotation={[0.38, 0.55, 0.15]}>
      {cubePositions.map((pos, idx) => (
        <RoundedBox key={idx} args={[0.52, 0.52, 0.52]} radius={0.07} smoothness={3} position={pos}>
          <meshStandardMaterial
            color={
              berserk
                ? idx % 4 === 0
                  ? '#3b1018'
                  : '#1d181c'
                : idx % 4 === 0
                  ? '#312361'
                  : '#231d47'
            }
            roughness={0.28}
            metalness={0.42}
            emissive={
              berserk
                ? idx % 5 === 0
                  ? '#dc2626'
                  : idx % 7 === 0
                    ? '#7f1d1d'
                    : '#14090c'
                : idx % 5 === 0
                  ? '#6d28d9'
                  : idx % 7 === 0
                    ? '#0e7490'
                    : '#120d2b'
            }
            emissiveIntensity={idx % 5 === 0 ? 0.65 : 0.28}
          />
        </RoundedBox>
      ))}
      {berserk && (
        <mesh rotation={[Math.PI / 2.6, 0.35, 0]}>
          <torusGeometry args={[1.45, 0.02, 12, 72]} />
          <meshStandardMaterial color="#ef4444" emissive="#dc2626" emissiveIntensity={1.6} />
        </mesh>
      )}
    </group>
  );
}

export function CubeCluster3D({ paused, theme = 'berserk' }) {
  const berserk = theme === 'berserk';
  return (
    <div className="h-56 w-full sm:h-64" aria-label="3D isometric metallic cube cluster">
      <Canvas dpr={[1, 1.5]} camera={{ position: [0, 0, 4.1], fov: 40 }}>
        <ambientLight intensity={0.85} />
        <directionalLight position={[4, 5, 4]} intensity={2.2} color={berserk ? '#e2e8f0' : '#ddd6fe'} />
        <directionalLight position={[-4, -3, 2]} intensity={1.2} color={berserk ? '#ef4444' : '#38bdf8'} />
        <pointLight position={[-3, 2, 3]} intensity={4.0} color={berserk ? '#dc2626' : '#8b5cf6'} />
        <pointLight position={[3, -2, 2]} intensity={2.4} color={berserk ? '#f59e0b' : '#00d8ff'} />
        <GlossyCubeCluster paused={paused} theme={theme} />
      </Canvas>
    </div>
  );
}

function DottedGlobePoints({ paused, theme }) {
  const pointsRef = useRef();
  const berserk = theme === 'berserk';

  const positions = useMemo(() => {
    const count = 680;
    const pts = [];
    const golden = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < count; i++) {
      const y = 1 - (i / (count - 1)) * 2;
      const r = Math.sqrt(1 - y * y) * 1.35;
      const theta = golden * i;
      pts.push(Math.cos(theta) * r, y * 1.35, Math.sin(theta) * r);
    }
    return new Float32Array(pts);
  }, []);

  useFrame((_, delta) => {
    if (!pointsRef.current || paused) return;
    pointsRef.current.rotation.y += delta * 0.22;
  });

  return (
    <points ref={pointsRef} rotation={[0.22, 0, 0.1]}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={positions.length / 3} array={positions} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial size={0.044} color={berserk ? '#ef4444' : '#a855f7'} transparent opacity={0.9} />
    </points>
  );
}

export function DottedGlobe3D({ paused, theme = 'berserk' }) {
  return (
    <div className="h-48 w-full sm:h-52" aria-label="3D dotted wireframe globe">
      <Canvas dpr={[1, 1.5]} camera={{ position: [0, 0, 3.6], fov: 42 }}>
        <DottedGlobePoints paused={paused} theme={theme} />
      </Canvas>
    </div>
  );
}
