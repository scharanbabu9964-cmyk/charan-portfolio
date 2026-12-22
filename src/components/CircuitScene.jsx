import React, { useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import { Canvas, useFrame } from '@react-three/fiber';
import { Html, RoundedBox } from '@react-three/drei';

const BLOCK_CONFIG = [
  {
    id: 'projects',
    label: 'PROJECTS',
    sub: '03 DEVICES',
    pos: [-3.2, 0.22, -1.6],
    accent: '#FFB020'
  },
  {
    id: 'skills',
    label: 'SKILLS',
    sub: 'KEYCAP MATRIX',
    pos: [3.2, 0.22, -1.6],
    accent: '#2DD4BF'
  },
  {
    id: 'experience',
    label: 'EXPERIENCE',
    sub: 'NH INTERN',
    pos: [-3.2, 0.22, 1.8],
    accent: '#2DD4BF'
  },
  {
    id: 'education',
    label: 'EDUCATION',
    sub: 'BCA 2023-26',
    pos: [3.2, 0.22, 1.8],
    accent: '#FFB020'
  },
  {
    id: 'contact',
    label: 'CONTACT',
    sub: 'I/O BUS',
    pos: [0, 0.22, 3.3],
    accent: '#2DD4BF'
  }
];

const CAMERA_VIEWS = {
  hero: { pos: [7.2, 7.0, 8.4], target: [0, 0.15, 0.45] },
  projects: { pos: [-0.2, 4.8, 3.2], target: [-2.4, 0.22, -1.1] },
  skills: { pos: [5.8, 4.8, 3.2], target: [2.3, 0.22, -1.1] },
  experience: { pos: [-0.3, 4.6, 6.2], target: [-2.4, 0.22, 1.4] },
  education: { pos: [5.8, 4.6, 6.2], target: [2.3, 0.22, 1.4] },
  contact: { pos: [2.2, 4.4, 7.6], target: [0, 0.22, 2.4] }
};

function createChipTopTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = '#141B2A';
  ctx.fillRect(0, 0, 512, 512);

  // Subtle circuit traces
  ctx.strokeStyle = 'rgba(45, 212, 191, 0.25)';
  ctx.lineWidth = 4;
  ctx.strokeRect(24, 24, 464, 464);

  ctx.strokeStyle = 'rgba(255, 176, 32, 0.75)';
  ctx.lineWidth = 5;
  ctx.strokeRect(42, 42, 428, 428);

  // Corner pin marks
  ctx.fillStyle = '#FFB020';
  [
    [54, 54],
    [444, 54],
    [54, 444],
    [444, 444]
  ].forEach(([x, y]) => {
    ctx.fillRect(x, y, 14, 14);
  });

  ctx.fillStyle = '#E8EDF5';
  ctx.font = 'bold 116px "Space Grotesk", Arial, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('SCB', 256, 224);

  ctx.fillStyle = '#2DD4BF';
  ctx.font = '600 28px "JetBrains Mono", monospace';
  ctx.fillText('DEV_CORE // 2026', 256, 326);

  const tex = new THREE.CanvasTexture(canvas);
  tex.anisotropy = 4;
  return tex;
}

function ProcessorChip({ reducedMotion }) {
  const chipRef = useRef();
  const topTex = useMemo(() => createChipTopTexture(), []);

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
      {/* Matte PCB Base Socket */}
      <RoundedBox args={[2.1, 0.18, 2.1]} radius={0.05} smoothness={3} position={[0, 0, 0]}>
        <meshStandardMaterial color="#0f172a" roughness={0.78} metalness={0.22} />
      </RoundedBox>

      {/* Amber Power Collar */}
      <RoundedBox args={[1.82, 0.08, 1.82]} radius={0.03} smoothness={2} position={[0, 0.12, 0]}>
        <meshStandardMaterial
          color="#FFB020"
          emissive="#FFB020"
          emissiveIntensity={0.65}
          roughness={0.4}
          metalness={0.4}
        />
      </RoundedBox>

      {/* Main SCB Silicon Die */}
      <RoundedBox args={[1.7, 0.24, 1.7]} radius={0.05} smoothness={3} position={[0, 0.24, 0]}>
        <meshStandardMaterial color="#141B2A" roughness={0.65} metalness={0.35} />
      </RoundedBox>

      {/* Top Labelled Plate */}
      <mesh position={[0, 0.365, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[1.56, 1.56]} />
        <meshStandardMaterial map={topTex} roughness={0.5} metalness={0.2} />
      </mesh>

      {/* Gold / Amber Hardware Pins */}
      {pins.map((p, idx) => (
        <mesh key={idx} position={p}>
          <boxGeometry args={[0.08, 0.05, 0.08]} />
          <meshStandardMaterial color="#FFB020" metalness={0.7} roughness={0.25} />
        </mesh>
      ))}
    </group>
  );
}

function CableWithPulses({ endPos, isLit, reducedMotion }) {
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
    const speed = isLit ? 0.52 : 0.28;
    const t1 = (clock.elapsedTime * speed) % 1;
    const t2 = (clock.elapsedTime * speed + 0.5) % 1;
    if (pulse1Ref.current) {
      pulse1Ref.current.position.copy(curve.getPointAt(t1));
    }
    if (pulse2Ref.current) {
      pulse2Ref.current.position.copy(curve.getPointAt(t2));
    }
  });

  const cableColor = isLit ? '#FFB020' : '#2DD4BF';

  return (
    <group>
      <mesh geometry={geometry}>
        <meshStandardMaterial
          color={cableColor}
          emissive={cableColor}
          emissiveIntensity={isLit ? 1.55 : 0.45}
          roughness={0.4}
          metalness={0.3}
        />
      </mesh>
      {!reducedMotion && (
        <>
          <mesh ref={pulse1Ref}>
            <sphereGeometry args={[isLit ? 0.095 : 0.075, 10, 10]} />
            <meshStandardMaterial color="#E8EDF5" emissive={cableColor} emissiveIntensity={2.4} />
          </mesh>
          <mesh ref={pulse2Ref}>
            <sphereGeometry args={[isLit ? 0.085 : 0.065, 10, 10]} />
            <meshStandardMaterial color="#E8EDF5" emissive="#2DD4BF" emissiveIntensity={2.0} />
          </mesh>
        </>
      )}
    </group>
  );
}

function CircuitBlock({ block, isActive, isHovered, onHover, onSelect, showLabels }) {
  const lit = isActive || isHovered;
  const trimColor = lit ? '#FFB020' : block.accent;

  return (
    <group position={block.pos}>
      {/* Matte Hardware Base */}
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
        <meshStandardMaterial color="#141B2A" roughness={0.72} metalness={0.28} />
      </RoundedBox>

      {/* Glowing Rim */}
      <RoundedBox args={[1.7, 0.07, 1.2]} radius={0.03} smoothness={2} position={[0, -0.11, 0]}>
        <meshStandardMaterial
          color={trimColor}
          emissive={trimColor}
          emissiveIntensity={lit ? 1.4 : 0.35}
          roughness={0.4}
        />
      </RoundedBox>

      {/* Miniature Hardware Detail on Top */}
      {block.id === 'projects' && (
        <group position={[0, 0.24, 0]}>
          {[-0.45, 0, 0.45].map((x, idx) => (
            <RoundedBox key={idx} args={[0.32, 0.16, 0.56]} radius={0.03} position={[x, 0, 0]}>
              <meshStandardMaterial
                color="#1f2937"
                emissive={idx === 0 ? '#FFB020' : '#2DD4BF'}
                emissiveIntensity={lit ? 0.65 : 0.2}
              />
            </RoundedBox>
          ))}
        </group>
      )}

      {block.id === 'skills' && (
        <group position={[0, 0.22, 0]}>
          {[-0.45, 0, 0.45].map((x) =>
            [-0.22, 0.22].map((z) => (
              <RoundedBox key={`${x}-${z}`} args={[0.3, 0.12, 0.3]} radius={0.03} position={[x, 0, z]}>
                <meshStandardMaterial color="#1e293b" emissive="#2DD4BF" emissiveIntensity={lit ? 0.55 : 0.16} />
              </RoundedBox>
            ))
          )}
        </group>
      )}

      {showLabels && (
        <Html position={[0, 0.52, 0]} center distanceFactor={10} style={{ pointerEvents: 'none' }}>
          <div
            className={`whitespace-nowrap rounded border px-2.5 py-1 text-center font-mono text-[10px] tracking-wider shadow-lg transition-colors ${
              lit
                ? 'border-[#FFB020] bg-[#0A0E17]/95 text-[#FFB020]'
                : 'border-[#2DD4BF]/40 bg-[#141B2A]/90 text-[#E8EDF5]'
            }`}
          >
            <div className="font-bold">{block.label}</div>
            <div className="text-[9px] text-[#2DD4BF]">{block.sub}</div>
          </div>
        </Html>
      )}
    </group>
  );
}

function CameraRig({ activeSection, hoveredId, reducedMotion }) {
  const targetLook = useRef(new THREE.Vector3(0, 0.15, 0.35));

  useFrame((state, delta) => {
    const viewKey = hoveredId || activeSection || 'hero';
    const view = CAMERA_VIEWS[viewKey] || CAMERA_VIEWS.hero;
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

function DotGridPoints({ compact }) {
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
      <pointsMaterial size={0.045} color="#2DD4BF" transparent opacity={0.35} />
    </points>
  );
}

export default function CircuitScene({ activeSection, onSelectSection, reducedMotion, compact }) {
  const [hoveredId, setHoveredId] = useState(null);

  return (
    <div className="relative h-full w-full" aria-label="Interactive 3D developer circuit board">
      <Canvas
        dpr={compact ? [1, 1.5] : [1, 2]}
        camera={{ position: [7.2, 7.0, 8.4], fov: compact ? 48 : 42 }}
        gl={{ antialias: true, powerPreference: 'high-performance' }}
      >
        <color attach="background" args={['#0A0E17']} />
        <fog attach="fog" args={['#0A0E17', 10, 22]} />

        <ambientLight intensity={0.75} />
        <directionalLight position={[6, 10, 6]} intensity={1.1} color="#E8EDF5" />
        <pointLight position={[0, 3.2, 0]} intensity={2.6} distance={10} color="#FFB020" />
        <pointLight position={[-4, 2.2, 3]} intensity={1.6} distance={9} color="#2DD4BF" />

        {/* Matte Hardware Board Surface + Faint Dot Grid */}
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]}>
          <planeGeometry args={[28, 28]} />
          <meshStandardMaterial color="#0A0E17" roughness={0.95} metalness={0.08} />
        </mesh>
        <DotGridPoints compact={compact} />

        {/* Central SCB Processor */}
        <ProcessorChip reducedMotion={reducedMotion} />

        {/* Glowing Cables & Hardware Blocks */}
        {BLOCK_CONFIG.map((block) => {
          const isLit = hoveredId === block.id || activeSection === block.id;
          return (
            <React.Fragment key={block.id}>
              <CableWithPulses endPos={block.pos} isLit={isLit} reducedMotion={reducedMotion} />
              <CircuitBlock
                block={block}
                isActive={activeSection === block.id}
                isHovered={hoveredId === block.id}
                onHover={setHoveredId}
                onSelect={onSelectSection}
                showLabels={!compact}
              />
            </React.Fragment>
          );
        })}

        <CameraRig activeSection={activeSection} hoveredId={hoveredId} reducedMotion={reducedMotion} />
      </Canvas>
    </div>
  );
}
