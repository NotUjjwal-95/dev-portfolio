import React from 'react';
import { FeaturedProject } from '../data/portfolioData';

interface ProjectDiagramPreviewProps {
  project: FeaturedProject;
  mode?: 'schematic' | 'terminal';
}

export const ProjectDiagramPreview: React.FC<ProjectDiagramPreviewProps> = ({
  project,
  mode = 'schematic',
}) => {
  if (mode === 'terminal') {
    return (
      <div className="w-full h-full bg-[#09090b] p-5 flex flex-col justify-between font-mono text-xs">
        <div className="flex items-center justify-between pb-3 mb-3 border-b border-[#27272a] text-zinc-500">
          <span className="truncate">{project.terminalSnippet.header}</span>
          <span className="text-[11px] text-zinc-400 shrink-0">{project.year}</span>
        </div>
        <div className="space-y-2.5 my-auto">
          {project.terminalSnippet.lines.map((line) => (
            <div
              key={line.label}
              className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 py-1 border-b border-zinc-900/80 last:border-none"
            >
              <span className="text-zinc-500 text-[11px]">{line.label}</span>
              <span
                className={`text-[11px] tabular-nums ${
                  line.accent ? 'text-zinc-100 font-semibold' : 'text-zinc-300'
                }`}
              >
                {line.value}
              </span>
            </div>
          ))}
        </div>
        <div className="pt-3 mt-3 border-t border-[#27272a] flex items-center justify-between text-[11px] text-zinc-500">
          <span>{project.metricLabel}</span>
          <span className="text-zinc-300">{project.metricValue}</span>
        </div>
      </div>
    );
  }

  return (
    <div className="relative w-full h-full bg-[#09090b] flex flex-col justify-between p-5 select-none overflow-hidden">
      {/* Subtle architectural grid background */}
      <svg
        className="absolute inset-0 w-full h-full opacity-[0.14] pointer-events-none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern
            id={`grid-${project.id}`}
            width="24"
            height="24"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 24 0 L 0 0 0 24"
              fill="none"
              stroke="#52525b"
              strokeWidth="0.75"
            />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#grid-${project.id})`} />
      </svg>

      {/* Top Schematic Bar */}
      <div className="relative z-10 flex items-center justify-between text-[11px] font-mono text-zinc-500 pb-3 border-b border-[#27272a]/80">
        <span>{project.terminalSnippet.header}</span>
        <span className="text-zinc-300 tabular-nums">{project.metricValue}</span>
      </div>

      {/* Custom Domain SVG Schematic per Project */}
      <div className="relative z-10 my-auto py-3">
        {project.id === 'chronicle' && (
          <svg
            viewBox="0 0 520 150"
            className="w-full h-auto max-h-[145px]"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* Input Nodes */}
            <rect x="8" y="16" width="128" height="36" rx="6" fill="#121215" stroke="#27272a" />
            <text x="20" y="32" fill="#e4e4e7" fontSize="10" fontFamily="JetBrains Mono, monospace" fontWeight="600">
              ADR &amp; Commit Tree
            </text>
            <text x="20" y="44" fill="#71717a" fontSize="8.5" fontFamily="JetBrains Mono, monospace">
              Canonical JSON
            </text>

            <rect x="8" y="62" width="128" height="36" rx="6" fill="#121215" stroke="#27272a" />
            <text x="20" y="78" fill="#e4e4e7" fontSize="10" fontFamily="JetBrains Mono, monospace" fontWeight="600">
              Schema &amp; Env State
            </text>
            <text x="20" y="90" fill="#71717a" fontSize="8.5" fontFamily="JetBrains Mono, monospace">
              Normalized AST
            </text>

            <rect x="8" y="108" width="128" height="30" rx="6" fill="#121215" stroke="#27272a" />
            <text x="20" y="126" fill="#a1a1aa" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
              Runbook Context
            </text>

            {/* Connector lines to SHA-256 Engine */}
            <path d="M136 34 H168 V78 H192" stroke="#52525b" strokeWidth="1.2" />
            <path d="M136 80 H192" stroke="#71717a" strokeWidth="1.2" />
            <path d="M136 123 H168 V82 H192" stroke="#52525b" strokeWidth="1.2" />

            {/* Central SHA-256 Digest Verification Core */}
            <rect x="192" y="42" width="144" height="74" rx="8" fill="#18181b" stroke="#52525b" strokeWidth="1.25" />
            <text x="206" y="64" fill="#fafafa" fontSize="10.5" fontFamily="JetBrains Mono, monospace" fontWeight="600">
              SHA-256 Verifier
            </text>
            <text x="206" y="80" fill="#a1a1aa" fontSize="8.5" fontFamily="JetBrains Mono, monospace">
              Canonical Digest
            </text>
            <rect x="206" y="90" width="116" height="16" rx="3" fill="#09090b" stroke="#27272a" />
            <text x="214" y="101" fill="#d4d4d8" fontSize="8" fontFamily="JetBrains Mono, monospace">
              INTEGRITY :: MATCH
            </text>

            {/* Connector to Output */}
            <path d="M336 79 H376" stroke="#a1a1aa" strokeWidth="1.2" strokeDasharray="3 3" />

            {/* Output Node */}
            <rect x="376" y="28" width="136" height="100" rx="8" fill="#121215" stroke="#3f3f46" />
            <text x="390" y="50" fill="#fafafa" fontSize="10" fontFamily="JetBrains Mono, monospace" fontWeight="600">
              Handover Graph
            </text>
            <text x="390" y="66" fill="#a1a1aa" fontSize="8.5" fontFamily="JetBrains Mono, monospace">
              · Supabase RLS
            </text>
            <text x="390" y="81" fill="#a1a1aa" fontSize="8.5" fontFamily="JetBrains Mono, monospace">
              · AI Onboarding Brief
            </text>
            <text x="390" y="96" fill="#a1a1aa" fontSize="8.5" fontFamily="JetBrains Mono, monospace">
              · Audit Trail Locked
            </text>
            <text x="390" y="114" fill="#e4e4e7" fontSize="8" fontFamily="JetBrains Mono, monospace">
              Verified Snapshot
            </text>
          </svg>
        )}

        {project.id === 'udbhav-rag' && (
          <svg
            viewBox="0 0 520 150"
            className="w-full h-auto max-h-[145px]"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* Query Decomposer */}
            <rect x="8" y="45" width="110" height="60" rx="6" fill="#121215" stroke="#27272a" />
            <text x="18" y="68" fill="#fafafa" fontSize="9.5" fontFamily="JetBrains Mono, monospace" fontWeight="600">
              Agentic Query
            </text>
            <text x="18" y="82" fill="#a1a1aa" fontSize="8.5" fontFamily="JetBrains Mono, monospace">
              Decomposer
            </text>
            <text x="18" y="95" fill="#71717a" fontSize="8" fontFamily="JetBrains Mono, monospace">
              Multi-hop planner
            </text>

            {/* Split paths to Dense & BM25 */}
            <path d="M118 65 H148 V40 H164" stroke="#52525b" strokeWidth="1.2" />
            <path d="M118 85 H148 V110 H164" stroke="#52525b" strokeWidth="1.2" />

            {/* Dense & Sparse indices */}
            <rect x="164" y="18" width="112" height="44" rx="6" fill="#121215" stroke="#27272a" />
            <text x="174" y="37" fill="#e4e4e7" fontSize="9.5" fontFamily="JetBrains Mono, monospace" fontWeight="600">
              Dense Vector
            </text>
            <text x="174" y="51" fill="#71717a" fontSize="8" fontFamily="JetBrains Mono, monospace">
              Semantic Embeddings
            </text>

            <rect x="164" y="88" width="112" height="44" rx="6" fill="#121215" stroke="#27272a" />
            <text x="174" y="107" fill="#e4e4e7" fontSize="9.5" fontFamily="JetBrains Mono, monospace" fontWeight="600">
              Sparse BM25
            </text>
            <text x="174" y="121" fill="#71717a" fontSize="8" fontFamily="JetBrains Mono, monospace">
              Exact Lexical Index
            </text>

            {/* Merge into RRF + Cross-Encoder */}
            <path d="M276 40 H296 V68 H312" stroke="#71717a" strokeWidth="1.2" />
            <path d="M276 110 H296 V82 H312" stroke="#71717a" strokeWidth="1.2" />

            <rect x="312" y="38" width="106" height="74" rx="8" fill="#18181b" stroke="#52525b" strokeWidth="1.25" />
            <text x="322" y="60" fill="#fafafa" fontSize="9.5" fontFamily="JetBrains Mono, monospace" fontWeight="600">
              Hybrid RRF
            </text>
            <text x="322" y="74" fill="#d4d4d8" fontSize="8.5" fontFamily="JetBrains Mono, monospace">
              + Cross-Encoder
            </text>
            <text x="322" y="92" fill="#71717a" fontSize="8" fontFamily="JetBrains Mono, monospace">
              Reranked Context
            </text>

            <path d="M418 75 H436" stroke="#a1a1aa" strokeWidth="1.2" />

            {/* Grounded Output */}
            <rect x="436" y="45" width="76" height="60" rx="6" fill="#121215" stroke="#3f3f46" />
            <text x="445" y="68" fill="#fafafa" fontSize="9" fontFamily="JetBrains Mono, monospace" fontWeight="600">
              Grounded
            </text>
            <text x="445" y="81" fill="#a1a1aa" fontSize="8" fontFamily="JetBrains Mono, monospace">
              Citations
            </text>
            <text x="445" y="94" fill="#d4d4d8" fontSize="8" fontFamily="JetBrains Mono, monospace">
              [Chunk #]
            </text>
          </svg>
        )}

        {project.id === 'devscout' && (
          <svg
            viewBox="0 0 520 150"
            className="w-full h-auto max-h-[145px]"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* Left: Artifact Harvester */}
            <rect x="8" y="24" width="134" height="102" rx="8" fill="#121215" stroke="#27272a" />
            <text x="20" y="46" fill="#fafafa" fontSize="10" fontFamily="JetBrains Mono, monospace" fontWeight="600">
              Artifact Harvester
            </text>
            <text x="20" y="64" fill="#a1a1aa" fontSize="8.5" fontFamily="JetBrains Mono, monospace">
              · Commit Graph DAG
            </text>
            <text x="20" y="80" fill="#a1a1aa" fontSize="8.5" fontFamily="JetBrains Mono, monospace">
              · Language AST Tree
            </text>
            <text x="20" y="96" fill="#a1a1aa" fontSize="8.5" fontFamily="JetBrains Mono, monospace">
              · Dependency Depth
            </text>
            <text x="20" y="114" fill="#71717a" fontSize="8" fontFamily="JetBrains Mono, monospace">
              GraphQL Delta Worker
            </text>

            <path d="M142 75 H182" stroke="#71717a" strokeWidth="1.2" />

            {/* Middle: Vector Scoring Matrix */}
            <rect x="182" y="24" width="156" height="102" rx="8" fill="#18181b" stroke="#52525b" strokeWidth="1.25" />
            <text x="196" y="46" fill="#fafafa" fontSize="10" fontFamily="JetBrains Mono, monospace" fontWeight="600">
              Competency Matrix
            </text>
            <text x="196" y="66" fill="#a1a1aa" fontSize="8" fontFamily="JetBrains Mono, monospace">
              SYSTEMS
            </text>
            <rect x="246" y="59" width="76" height="7" rx="2" fill="#27272a" />
            <rect x="246" y="59" width="68" height="7" rx="2" fill="#e4e4e7" />

            <text x="196" y="84" fill="#a1a1aa" fontSize="8" fontFamily="JetBrains Mono, monospace">
              AI_RAG
            </text>
            <rect x="246" y="77" width="76" height="7" rx="2" fill="#27272a" />
            <rect x="246" y="77" width="71" height="7" rx="2" fill="#a1a1aa" />

            <text x="196" y="102" fill="#a1a1aa" fontSize="8" fontFamily="JetBrains Mono, monospace">
              FULLSTK
            </text>
            <rect x="246" y="95" width="76" height="7" rx="2" fill="#27272a" />
            <rect x="246" y="95" width="73" height="7" rx="2" fill="#e4e4e7" />

            <text x="196" y="117" fill="#71717a" fontSize="8" fontFamily="JetBrains Mono, monospace">
              PostgreSQL Signal Views
            </text>

            <path d="M338 75 H378" stroke="#71717a" strokeWidth="1.2" />

            {/* Right: Faceted Console */}
            <rect x="378" y="34" width="134" height="82" rx="8" fill="#121215" stroke="#3f3f46" />
            <text x="392" y="56" fill="#fafafa" fontSize="10" fontFamily="JetBrains Mono, monospace" fontWeight="600">
              DEVSCOUT-V2
            </text>
            <text x="392" y="74" fill="#a1a1aa" fontSize="8.5" fontFamily="JetBrains Mono, monospace">
              Verifiable Builders
            </text>
            <text x="392" y="90" fill="#71717a" fontSize="8" fontFamily="JetBrains Mono, monospace">
              Code Artifact Graph
            </text>
            <text x="392" y="104" fill="#e4e4e7" fontSize="8" fontFamily="JetBrains Mono, monospace">
              Zero Keyword Noise
            </text>
          </svg>
        )}

        {project.id === 'hardware-iot-rover' && (
          <svg
            viewBox="0 0 520 150"
            className="w-full h-auto max-h-[145px]"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* Left: Sensors & L298N */}
            <rect x="8" y="22" width="128" height="106" rx="8" fill="#121215" stroke="#27272a" />
            <text x="18" y="42" fill="#fafafa" fontSize="9.5" fontFamily="JetBrains Mono, monospace" fontWeight="600">
              WALL-E Peripherals
            </text>
            <text x="18" y="59" fill="#a1a1aa" fontSize="8" fontFamily="JetBrains Mono, monospace">
              · L298N Motor Driver
            </text>
            <text x="18" y="74" fill="#a1a1aa" fontSize="8" fontFamily="JetBrains Mono, monospace">
              · 4x IR Sensors
            </text>
            <text x="18" y="89" fill="#a1a1aa" fontSize="8" fontFamily="JetBrains Mono, monospace">
              · 2x Ultrasonic
            </text>
            <text x="18" y="104" fill="#a1a1aa" fontSize="8" fontFamily="JetBrains Mono, monospace">
              · Servo Gimbal
            </text>

            <path d="M136 75 H166" stroke="#71717a" strokeWidth="1.2" />

            {/* Center: Arduino UNO */}
            <rect x="166" y="26" width="136" height="98" rx="8" fill="#18181b" stroke="#52525b" strokeWidth="1.25" />
            <text x="178" y="48" fill="#fafafa" fontSize="10" fontFamily="JetBrains Mono, monospace" fontWeight="600">
              Arduino UNO
            </text>
            <text x="178" y="63" fill="#71717a" fontSize="8" fontFamily="JetBrains Mono, monospace">
              ATmega328P Real-Time
            </text>
            <text x="178" y="82" fill="#d4d4d8" fontSize="8.5" fontFamily="JetBrains Mono, monospace">
              · Sensor Polling Loop
            </text>
            <text x="178" y="96" fill="#d4d4d8" fontSize="8.5" fontFamily="JetBrains Mono, monospace">
              · L298N PWM Drive
            </text>
            <text x="178" y="112" fill="#a1a1aa" fontSize="8" fontFamily="JetBrains Mono, monospace">
              Obstacle State Machine
            </text>

            {/* UART Bridge */}
            <path d="M302 68 H372" stroke="#e4e4e7" strokeWidth="1.3" strokeDasharray="4 3" />
            <path d="M372 84 H302" stroke="#71717a" strokeWidth="1.2" />
            <text x="311" y="60" fill="#e4e4e7" fontSize="7.5" fontFamily="JetBrains Mono, monospace">
              UART 115200
            </text>
            <text x="311" y="98" fill="#71717a" fontSize="7.5" fontFamily="JetBrains Mono, monospace">
              Serial Bridge
            </text>

            {/* Right: ESP32 Dev Module */}
            <rect x="372" y="26" width="140" height="98" rx="8" fill="#121215" stroke="#3f3f46" />
            <text x="384" y="48" fill="#fafafa" fontSize="9.5" fontFamily="JetBrains Mono, monospace" fontWeight="600">
              ESP32 Dev Module
            </text>
            <text x="384" y="63" fill="#71717a" fontSize="8" fontFamily="JetBrains Mono, monospace">
              Wi-Fi &amp; Telemetry SoC
            </text>
            <text x="384" y="82" fill="#a1a1aa" fontSize="8.5" fontFamily="JetBrains Mono, monospace">
              · Blynk IoT Control
            </text>
            <text x="384" y="96" fill="#a1a1aa" fontSize="8.5" fontFamily="JetBrains Mono, monospace">
              · Live Telemetry Sink
            </text>
            <text x="384" y="112" fill="#e4e4e7" fontSize="8" fontFamily="JetBrains Mono, monospace">
              Remote Override Link
            </text>
          </svg>
        )}
      </div>

      {/* Bottom Telemetry Strip */}
      <div className="relative z-10 pt-2.5 border-t border-[#27272a]/80 flex items-center justify-between text-[11px] font-mono text-zinc-400">
        <span className="truncate">{project.terminalSnippet.lines[2]?.value}</span>
        <span className="text-zinc-500 shrink-0 ml-2">Click for System Specs →</span>
      </div>
    </div>
  );
};
