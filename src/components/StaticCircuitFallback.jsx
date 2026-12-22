import React from 'react';

export default function StaticCircuitFallback({ activeSection, onSelectSection }) {
  const nodes = [
    { id: 'projects', label: 'Projects', x: 110, y: 60 },
    { id: 'skills', label: 'Skills', x: 450, y: 60 },
    { id: 'experience', label: 'Experience', x: 110, y: 260 },
    { id: 'education', label: 'Education', x: 450, y: 260 },
    { id: 'contact', label: 'Contact', x: 280, y: 310 }
  ];

  return (
    <div className="hardware-card rounded-xl p-4 sm:p-6" aria-label="Interactive circuit board map">
      <div className="mb-3 flex items-center justify-between">
        <span className="font-mono text-xs tracking-wider text-[#2DD4BF]">
          CIRCUIT MAP // HARDWARE FALLBACK
        </span>
        <span className="font-mono text-xs text-[#FFB020]">SCB_CORE_ONLINE</span>
      </div>

      <svg viewBox="0 0 560 360" className="h-auto w-full" role="img" aria-labelledby="fallback-circuit-title">
        <title id="fallback-circuit-title">SCB Developer Circuit Board Map</title>
        <rect width="560" height="360" rx="10" fill="#0A0E17" />

        {nodes.map((node) => {
          const active = activeSection === node.id;
          return (
            <line
              key={`line-${node.id}`}
              x1="280"
              y1="165"
              x2={node.x}
              y2={node.y}
              stroke={active ? '#FFB020' : '#2DD4BF'}
              strokeWidth={active ? 3 : 2}
              strokeOpacity={active ? 0.95 : 0.45}
              strokeDasharray="6 4"
            />
          );
        })}

        {/* Central SCB Processor */}
        <g transform="translate(220, 120)">
          <rect
            width="120"
            height="90"
            rx="10"
            fill="#141B2A"
            stroke="#FFB020"
            strokeWidth="2.5"
          />
          <text
            x="60"
            y="44"
            textAnchor="middle"
            fill="#E8EDF5"
            fontFamily="Space Grotesk, sans-serif"
            fontSize="22"
            fontWeight="700"
          >
            SCB
          </text>
          <text
            x="60"
            y="66"
            textAnchor="middle"
            fill="#2DD4BF"
            fontFamily="JetBrains Mono, monospace"
            fontSize="10"
          >
            CORE // 2026
          </text>
        </g>

        {/* Peripheral Blocks */}
        {nodes.map((node) => {
          const active = activeSection === node.id;
          return (
            <g
              key={node.id}
              transform={`translate(${node.x - 62}, ${node.y - 24})`}
              onClick={() => onSelectSection(node.id)}
              style={{ cursor: 'pointer' }}
            >
              <rect
                width="124"
                height="48"
                rx="8"
                fill="#141B2A"
                stroke={active ? '#FFB020' : '#2DD4BF'}
                strokeWidth={active ? 2.2 : 1.4}
              />
              <text
                x="62"
                y="29"
                textAnchor="middle"
                fill="#E8EDF5"
                fontFamily="Space Grotesk, sans-serif"
                fontSize="13"
                fontWeight="600"
              >
                {node.label}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}
