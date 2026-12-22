import React, { useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import { Canvas, useFrame } from '@react-three/fiber';
import { Html, RoundedBox } from '@react-three/drei';

const BLOCK_CONFIG = [
  { id: 'projects', label: 'PROJECTS', sub: 'CODE & APPS', pos: [-3.2, 0.22, -1.6] },
  { id: 'skills', label: 'SKILLS', sub: 'TECH MATRIX', pos: [3.2, 0.22, -1.6] },
  { id: 'experience', label: 'EXPERIENCE', sub: 'NH INTERN', pos: [-3.2, 0.22, 1.8] },
  { id: 'education', label: 'EDUCATION', sub: 'BCA 8.22 CGPA', pos: [3.2, 0.22, 1.8] },
  { id: 'contact', label: 'CONTACT', sub: 'CONNECT', pos: [0, 0.22, 3.3] }
];

const CAMERA_VIEWS = {
  about: { pos: [7.4, 7.2, 8.6], target: [0, 0.15, 0.45] },
  hub: { pos: [7.4, 7.2, 8.6], target: [0, 0.15, 0.45] },
  projects: { pos: [-0.2, 4.9, 3.3], target: [-2.4, 0.22, -1.1] },
  skills: { pos: [5.8, 4.9, 3.3], target: [2.3, 0.22, -1.1] },
  experience: { pos: [-0.3, 4.7, 6.2], target: [-2.4, 0.22, 1.4] },
  education: { pos: [5.8, 4.7, 6.2], target: [2.3, 0.22, 1.4] },
  contact: { pos: [2.2, 4.5, 7.7], target: [0, 0.22, 2.4] }
};

function createChipTopTexture(theme) {
  const berserk = theme === 'berserk';
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = berserk ? '#0a0405' : '#09071a';
  ctx.fillRect(0, 0, 512, 512);

  ctx.strokeStyle = berserk ? 'rgba(226, 232, 240, 0.35)' : 'rgba(0, 216, 255, 0.35)';
  ctx.lineWidth = 4;
  ctx.strokeRect(24, 24, 464, 464);

  ctx.strokeStyle = berserk ? 'rgba(220, 38, 38, 0.92)' : 'rgba(168, 85, 247, 0.85)';
  ctx.lineWidth = 5;
  ctx.strokeRect(42, 42, 428, 428);

  ctx.fillStyle = berserk ? '#ef4444' : '#00d8ff';
  [
    [54, 54],
    [444, 54],
    [54, 444],
    [444, 444]
  ].forEach(([x, y]) => ctx.fillRect(x, y, 14, 14));

  ctx.fillStyle = '#F8FAFC';
  ctx.font = 'bold 118px "Space Grotesk", Arial, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('SCB', 256, 224);

  ctx.fillStyle = berserk ? '#f87171' : '#2dd4bf';
  ctx.font = '600 28px "JetBrains Mono", monospace';
  ctx.fillText('SYSTEM_HUB // 2026', 256, 326);

  const tex = new THREE.CanvasTexture(canvas);
  tex.anisotropy = 4;
  return tex;
}

function ProcessorChip({ reducedMotion, theme }) {
  const berserk = theme === 'berserk';
  const chipRef = useRef();
  const topTex = useMemo(() => createChipTopTexture(theme), [theme]);

  const pins = useMemo(() => {
    const items = [];
    for (let i = -3; i <= 3; i++) {
      const offset = i * 0.24;
      items.push([offset, 0.08, 1.04]);
      items.push([offset, 0.08, -1.04]);
      items.push([1.04, 0.08, offset]);
      items.push([-1.04, 0.08, offset]);
    }
    return items;
  }, []);

  useFrame((state, delta) => {
    if (!chipRef.current || reducedMotion) return;
    const targetRotX = -state.pointer.y * 0.08;
    const targetRotZ = -state.pointer.x * 0.08;
    chipRef.current.rotation.x = THREE.MathUtils.damp(chipRef.current.rotation.x, targetRotX, 5, delta);
    chipRef.current.rotation.z = THREE.MathUtils.damp(chipRef.current.rotation.z, targetRotZ, 5, delta);
  });

  return (
    <group ref={chipRef} position={[0, 0.18, 0]}>
      <RoundedBox args={[2.1, 0.18, 2.1]} radius={0.05} smoothness={3}>
        <meshStandardMaterial color={berserk ? '#12080a' : '#0b081f'} roughness={0.75} metalness={0.25} />
      </RoundedBox>
      <RoundedBox args={[1.82, 0.08, 1.82]} radius={0.03} smoothness={2} position={[0, 0.12, 0]}>
        <meshStandardMaterial
          color={berserk ? '#dc2626' : '#7042f8'}
          emissive={berserk ? '#dc2626' : '#7042f8'}
          emissiveIntensity={0.9}
          roughness={0.35}
        />
      </RoundedBox>
      <RoundedBox args={[1.7, 0.24, 1.7]} radius={0.05} smoothness={3} position={[0, 0.24, 0]}>
        <meshStandardMaterial color={berserk ? '#1a0c10' : '#120e2e'} roughness={0.6} metalness={0.35} />
      </RoundedBox>
      <mesh position={[0, 0.365, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[1.56, 1.56]} />
        <meshStandardMaterial map={topTex} roughness={0.45} metalness={0.2} />
      </mesh>
      {pins.map((p, idx) => (
        <mesh key={idx} position={p}>
          <boxGeometry args={[0.08, 0.05, 0.08]} />
          <meshStandardMaterial
            color={berserk ? '#f87171' : '#00d8ff'}
            emissive={berserk ? '#ef4444' : '#00d8ff'}
            emissiveIntensity={0.5}
            metalness={0.6}
            roughness={0.25}
          />
        </mesh>
      ))}
    </group>
  );
}

function CableWithPulses({ endPos, isLit, reducedMotion, theme }) {
  const berserk = theme === 'berserk';
  const pulse1Ref = useRef();
  const pulse2Ref = useRef();

  const { curve, geometry } = useMemo(() => {
    const start = new THREE.Vector3(0, 0.12, 0);
    const end = new THREE.Vector3(endPos[0], 0.12, endPos[2]);
    const mid1 = new THREE.Vector3(endPos[0] * 0.45, 0.12, 0);
    const mid2 = new THREE.Vector3(endPos[0] * 0.75, 0.12, endPos[2] * 0.72);
    const c = new THREE.CatmullRomCurve3([start, mid1, mid2, end]);
    const g = new THREE.TubeGeometry(c, 36, 0.045, 8, false);
    return { curve: c, geometry: g };
  }, [endPos]);

  useFrame(({ clock }) => {
    if (reducedMotion) return;
    const speed = isLit ? 0.55 : 0.28;
    const t1 = (clock.elapsedTime * speed) % 1;
    const t2 = (clock.elapsedTime * speed + 0.5) % 1;
    if (pulse1Ref.current) pulse1Ref.current.position.copy(curve.getPointAt(t1));
    if (pulse2Ref.current) pulse2Ref.current.position.copy(curve.getPointAt(t2));
  });

  const cableColor = berserk ? (isLit ? '#f87171' : '#991b1b') : (isLit ? '#00d8ff' : '#2dd4bf');

  return (
    <group>
      <mesh geometry={geometry}>
        <meshStandardMaterial
          color={cableColor}
          emissive={cableColor}
          emissiveIntensity={isLit ? 1.7 : 0.5}
          roughness={0.4}
          metalness={0.3}
        />
      </mesh>
      {!reducedMotion && (
        <>
          <mesh ref={pulse1Ref}>
            <sphereGeometry args={[isLit ? 0.095 : 0.075, 10, 10]} />
            <meshStandardMaterial color="#ffffff" emissive={berserk ? '#ef4444' : '#00d8ff'} emissiveIntensity={2.5} />
          </mesh>
          <mesh ref={pulse2Ref}>
            <sphereGeometry args={[isLit ? 0.085 : 0.065, 10, 10]} />
            <meshStandardMaterial color="#ffffff" emissive={berserk ? '#f59e0b' : '#a855f7'} emissiveIntensity={2.2} />
          </mesh>
        </>
      )}
    </group>
  );
}

function CircuitBlock({ block, isActive, isHovered, onHover, onSelect, showLabels, theme }) {
  const berserk = theme === 'berserk';
  const lit = isActive || isHovered;
  const baseTrim = berserk ? '#dc2626' : '#a855f7';
  const trimColor = lit ? (berserk ? '#fca5a5' : '#00d8ff') : baseTrim;

  return (
    <group position={block.pos}>
      <RoundedBox
        args={[1.65, 0.34, 1.15]}
        radius={0.06}
        smoothness={3}
        onPointerOver={(e) => {
          e.stopPropagation();
          document.body.style.cursor = 'pointer';
          onHover(block.id);
        }}
        onPointerOut={(e) => {
          e.stopPropagation();
          document.body.style.cursor = 'auto';
          onHover(null);
        }}
        onClick={(e) => {
          e.stopPropagation();
          onSelect(block.id);
        }}
      >
        <meshStandardMaterial color={berserk ? '#160b0e' : '#120e2e'} roughness={0.68} metalness={0.32} />
      </RoundedBox>

      <RoundedBox args={[1.7, 0.07, 1.2]} radius={0.03} smoothness={2} position={[0, -0.11, 0]}>
        <meshStandardMaterial
          color={trimColor}
          emissive={trimColor}
          emissiveIntensity={lit ? 1.5 : 0.45}
          roughness={0.4}
        />
      </RoundedBox>

      {showLabels && (
        <Html position={[0, 0.52, 0]} center distanceFactor={10} style={{ pointerEvents: 'none' }}>
          <div
            className={`whitespace-nowrap rounded-md border px-2.5 py-1 text-center font-mono text-[10px] tracking-wider shadow-lg ${
              lit
                ? berserk
                  ? 'border-red-400 bg-[#090304]/95 text-red-200'
                  : 'border-[#00d8ff] bg-[#030014]/95 text-[#00d8ff]'
                : berserk
                  ? 'border-red-600/55 bg-[#120609]/92 text-slate-100'
                  : 'border-[#7042f8]/50 bg-[#0d0a24]/90 text-slate-100'
            }`}
          >
            <div className="font-bold">{block.label}</div>
            <div className={`text-[9px] ${berserk ? 'text-red-400' : 'text-[#2dd4bf]'}`}>{block.sub}</div>
          </div>
        </Html>
      )}
    </group>
  );
}

function CameraRig({ activeSection, hoveredId, reducedMotion }) {
  const targetLook = useRef(new THREE.Vector3(0, 0.15, 0.45));

  useFrame((state, delta) => {
    const viewKey = hoveredId || activeSection || 'hub';
    const view = CAMERA_VIEWS[viewKey] || CAMERA_VIEWS.hub;
    const speed = reducedMotion ? 10 : 3.2;

    state.camera.position.x = THREE.MathUtils.damp(state.camera.position.x, view.pos[0], speed, delta);
    state.camera.position.y = THREE.MathUtils.damp(state.camera.position.y, view.pos[1], speed, delta);
    state.camera.position.z = THREE.MathUtils.damp(state.camera.position.z, view.pos[2], speed, delta);

    targetLook.current.x = THREE.MathUtils.damp(targetLook.current.x, view.target[0], speed, delta);
    targetLook.current.y = THREE.MathUtils.damp(targetLook.current.y, view.target[1], speed, delta);
    targetLook.current.z = THREE.MathUtils.damp(targetLook.current.z, view.target[2], speed, delta);

    state.camera.lookAt(targetLook.current);
  });

  return null;
}

function DotGridPoints({ compact, theme }) {
  const positions = useMemo(() => {
    const step = compact ? 1.2 : 0.85;
    const range = compact ? 6 : 8.5;
    const pts = [];
    for (let x = -range; x <= range; x += step) {
      for (let z = -range; z <= range; z += step) {
        pts.push(x, 0.01, z);
      }
    }
    return new Float32Array(pts);
  }, [compact]);

  return (
    <points>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={positions.length / 3} array={positions} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial size={0.045} color={theme === 'berserk' ? '#ef4444' : '#a855f7'} transparent opacity={0.42} />
    </points>
  );
}

export default function CircuitScene({ activeSection, onSelectSection, reducedMotion, compact, theme = 'berserk' }) {
  const [hoveredId, setHoveredId] = useState(null);
  const berserk = theme === 'berserk';
  const bg = berserk ? '#070204' : '#050318';

  return (
    <div className="relative h-full w-full" aria-label="Interactive 3D system architecture hub">
      <Canvas
        dpr={compact ? [1, 1.5] : [1, 2]}
        camera={{ position: [7.4, 7.2, 8.6], fov: compact ? 48 : 42 }}
        gl={{ antialias: true, powerPreference: 'high-performance' }}
      >
        <color attach="background" args={[bg]} />
        <fog attach="fog" args={[bg, 11, 24]} />

        <ambientLight intensity={0.85} />
        <directionalLight position={[6, 10, 6]} intensity={1.15} color="#E8EDF5" />
        <pointLight position={[0, 3.2, 0]} intensity={3.2} distance={11} color={berserk ? '#dc2626' : '#7042f8'} />
        <pointLight position={[-4, 2.2, 3]} intensity={2.0} distance={10} color={berserk ? '#f59e0b' : '#00d8ff'} />

        <mesh rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[28, 28]} />
          <meshStandardMaterial color={bg} roughness={0.95} metalness={0.08} />
        </mesh>
        <DotGridPoints compact={compact} theme={theme} />

        <ProcessorChip reducedMotion={reducedMotion} theme={theme} />
        {berserk && (
          <mesh position={[0, 0.3, 0]} rotation={[-Math.PI / 2, 0, 0]}>
            <ringGeometry args={[1.52, 1.62, 64]} />
            <meshBasicMaterial color="#dc2626" transparent opacity={0.45} side={THREE.DoubleSide} />
          </mesh>
        )}

        {BLOCK_CONFIG.map((block) => {
          const isLit = hoveredId === block.id || activeSection === block.id;
          return (
            <React.Fragment key={block.id}>
              <CableWithPulses endPos={block.pos} isLit={isLit} reducedMotion={reducedMotion} theme={theme} />
              <CircuitBlock
                block={block}
                isActive={activeSection === block.id}
                isHovered={hoveredId === block.id}
                onHover={setHoveredId}
                onSelect={onSelectSection}
                showLabels={!compact}
                theme={theme}
              />
            </React.Fragment>
          );
        })}

        <CameraRig activeSection={activeSection} hoveredId={hoveredId} reducedMotion={reducedMotion} />
      </Canvas>
    </div>
  );
}
