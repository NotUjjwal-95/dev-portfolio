import React, { useState } from 'react';
import { ArrowUpRight, Code2, Download, FileText, Github, Linkedin } from 'lucide-react';
import { PROFILE_DATA, RESUME_DOCUMENT } from '../data/portfolioData';

interface HeroSectionProps {
  onOpenResumeModal: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onOpenResumeModal }) => {
  const [downloadedNotice, setDownloadedNotice] = useState(false);
  const [activeLayer, setActiveLayer] = useState<'rag' | 'state' | 'embedded'>('state');

  const handleDownloadResume = () => {
    const blob = new Blob([RESUME_DOCUMENT], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'Ujjwal_Tyagi_Resume.txt';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    setDownloadedNotice(true);
    setTimeout(() => setDownloadedNotice(false), 2500);
  };

  const layerDetails = {
    state: {
      title: 'Chronicle · SHA-256 Handover Graph',
      spec: 'Next.js · TypeScript · Supabase RLS · Deterministic Digest',
      lines: [
        'canonical_tree  :: 142 ADR nodes + 38 schema specs',
        'sha256_verify   :: 8f9d2a7c...e41b09c3 [VERIFIED]',
        'rls_isolation   :: multi-tenant policy enforced',
      ],
    },
    rag: {
      title: 'UDBHAV · Multi-Hop Agentic RAG',
      spec: 'FastAPI · Python · Dense + BM25 RRF · Cross-Encoder',
      lines: [
        'query_planner   :: 3 parallel sub-queries decomposed',
        'hybrid_fusion   :: RRF(k=60) + ms-marco-MiniLM rerank',
        'citation_guard  :: 100% claim-to-chunk verification',
      ],
    },
    embedded: {
      title: 'Rover · Dual-MCU Serial Telemetry',
      spec: 'Embedded C++ · Arduino UNO + ESP32 · 115200 8N1 UART',
      lines: [
        'uno_control     :: HC-SR04 echo timer + 4WD PWM loop',
        'uart_bridge     :: 0xAA 0x55 framed packets @ 115200',
        'esp32_uplink    :: 180° servo radar stream @ 20Hz',
      ],
    },
  };

  return (
    <section id="top" className="pt-10 pb-16 md:pt-14 md:pb-20 border-b border-[#27272a]">
      <div className="max-w-[1200px] mx-auto px-6">
        {/* 2-Column Split Hero with items-stretch */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left Column: Crisp Linear/Vercel Typography & Direct CTAs */}
          <div className="lg:col-span-7 bg-[#09090b] border border-[#27272a] rounded-xl p-7 sm:p-9 flex flex-col justify-between">
            <div>
              {/* Unboxed Monospace Kicker */}
              <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-zinc-400 mb-5">
                <span className="text-zinc-100 font-medium">B.Tech CSE (AI)</span>
                <span aria-hidden="true">·</span>
                <span>Full-Stack</span>
                <span aria-hidden="true">·</span>
                <span>AI Agents &amp; RAG</span>
                <span aria-hidden="true">·</span>
                <span>Embedded Systems</span>
              </div>

              <h1
                className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-zinc-100 leading-[1.08] mb-3"
                style={{ textWrap: 'balance' }}
              >
                {PROFILE_DATA.name}
              </h1>

              <p
                className="text-base sm:text-lg font-medium text-zinc-300 leading-snug mb-4"
                style={{ textWrap: 'balance' }}
              >
                {PROFILE_DATA.headline}
              </p>

              <p className="text-sm sm:text-[15px] text-zinc-400 leading-relaxed max-w-[64ch] mb-8">
                {PROFILE_DATA.bio}
              </p>
            </div>

            <div className="space-y-5 pt-5 border-t border-[#27272a]">
              {/* Direct CTA Buttons */}
              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={onOpenResumeModal}
                  className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-zinc-950 bg-zinc-100 hover:bg-white rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <FileText className="w-3.5 h-3.5" />
                  <span>View Resume</span>
                </button>

                <button
                  type="button"
                  onClick={handleDownloadResume}
                  className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium text-zinc-200 bg-zinc-900 hover:bg-zinc-800 border border-[#27272a] rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5 text-zinc-400" />
                  <span>{downloadedNotice ? 'Resume Downloaded' : 'Download CV (.txt)'}</span>
                </button>

                <a
                  href={PROFILE_DATA.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-zinc-300 hover:text-white bg-zinc-900/50 hover:bg-zinc-900 border border-[#27272a] rounded-md transition-colors duration-150 whitespace-nowrap shrink-0"
                >
                  <Github className="w-3.5 h-3.5" />
                  <span>GitHub</span>
                  <ArrowUpRight className="w-3 h-3 text-zinc-500" />
                </a>

                <a
                  href={PROFILE_DATA.links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-zinc-300 hover:text-white bg-zinc-900/50 hover:bg-zinc-900 border border-[#27272a] rounded-md transition-colors duration-150 whitespace-nowrap shrink-0"
                >
                  <Linkedin className="w-3.5 h-3.5" />
                  <span>LinkedIn</span>
                  <ArrowUpRight className="w-3 h-3 text-zinc-500" />
                </a>

                <a
                  href={PROFILE_DATA.links.leetcode}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-zinc-300 hover:text-white bg-zinc-900/50 hover:bg-zinc-900 border border-[#27272a] rounded-md transition-colors duration-150 whitespace-nowrap shrink-0"
                >
                  <Code2 className="w-3.5 h-3.5" />
                  <span>LeetCode</span>
                  <ArrowUpRight className="w-3 h-3 text-zinc-500" />
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive SVG Architecture & Telemetry Console (Zero Heavy JPEGs) */}
          <div className="lg:col-span-5 bg-[#09090b] border border-[#27272a] rounded-xl p-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-2 pb-4 mb-4 border-b border-[#27272a]">
                <span className="font-mono text-xs text-zinc-400">
                  stack_topology.svg
                </span>
                <div className="flex items-center gap-1 bg-zinc-900 p-0.5 rounded-md border border-[#27272a]">
                  {(
                    [
                      { id: 'state', label: 'Chronicle' },
                      { id: 'rag', label: 'UDBHAV' },
                      { id: 'embedded', label: 'ESP32/UNO' },
                    ] as const
                  ).map((tab) => (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setActiveLayer(tab.id)}
                      className={`px-2 py-1 text-[11px] font-mono rounded transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                        activeLayer === tab.id
                          ? 'bg-zinc-100 text-zinc-950 font-semibold'
                          : 'text-zinc-400 hover:text-zinc-200'
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Clean Architectural SVG Diagram */}
              <div className="py-2">
                <svg
                  viewBox="0 0 420 145"
                  className="w-full h-auto"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  {/* Top Layer: Full-Stack & Verification */}
                  <rect
                    x="10"
                    y="10"
                    width="400"
                    height="34"
                    rx="6"
                    fill={activeLayer === 'state' ? '#18181b' : '#0d0d10'}
                    stroke={activeLayer === 'state' ? '#a1a1aa' : '#27272a'}
                    strokeWidth="1.2"
                  />
                  <text x="24" y="31" fill="#fafafa" fontSize="10" fontFamily="JetBrains Mono, monospace" fontWeight="600">
                    L3 · Full-Stack &amp; State Integrity (Next.js · Supabase · SHA-256)
                  </text>

                  {/* Connector */}
                  <line x1="210" y1="44" x2="210" y2="56" stroke="#52525b" strokeWidth="1.2" />

                  {/* Middle Layer: Agentic RAG */}
                  <rect
                    x="10"
                    y="56"
                    width="400"
                    height="34"
                    rx="6"
                    fill={activeLayer === 'rag' ? '#18181b' : '#0d0d10'}
                    stroke={activeLayer === 'rag' ? '#a1a1aa' : '#27272a'}
                    strokeWidth="1.2"
                  />
                  <text x="24" y="77" fill="#fafafa" fontSize="10" fontFamily="JetBrains Mono, monospace" fontWeight="600">
                    L2 · Agentic RAG &amp; Reranking (FastAPI · Hybrid RRF · Vector DB)
                  </text>

                  {/* Connector */}
                  <line x1="210" y1="90" x2="210" y2="102" stroke="#52525b" strokeWidth="1.2" />

                  {/* Bottom Layer: Embedded Hardware */}
                  <rect
                    x="10"
                    y="102"
                    width="400"
                    height="34"
                    rx="6"
                    fill={activeLayer === 'embedded' ? '#18181b' : '#0d0d10'}
                    stroke={activeLayer === 'embedded' ? '#a1a1aa' : '#27272a'}
                    strokeWidth="1.2"
                  />
                  <text x="24" y="123" fill="#fafafa" fontSize="10" fontFamily="JetBrains Mono, monospace" fontWeight="600">
                    L1 · Embedded Telemetry (C++ · ESP32 · Arduino UNO · 115200 UART)
                  </text>
                </svg>
              </div>
            </div>

            {/* Active Layer Telemetry Box */}
            <div className="mt-3 pt-4 border-t border-[#27272a] font-mono text-xs">
              <div className="text-zinc-100 font-semibold mb-0.5">
                {layerDetails[activeLayer].title}
              </div>
              <div className="text-[11px] text-zinc-500 mb-3">
                {layerDetails[activeLayer].spec}
              </div>
              <div className="space-y-1 text-[11px] text-zinc-300">
                {layerDetails[activeLayer].lines.map((line) => (
                  <div key={line} className="truncate">
                    {line}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Metrics Strip Below Hero Split */}
        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {PROFILE_DATA.metrics.map((metric) => (
            <div
              key={metric.unit}
              className="bg-[#09090b] border border-[#27272a] rounded-xl p-5 flex flex-col justify-between"
            >
              <div className="font-mono text-2xl font-semibold text-zinc-100 tabular-nums tracking-tight mb-1">
                {metric.value}
              </div>
              <div>
                <div className="text-xs font-semibold text-zinc-200 mb-0.5">{metric.unit}</div>
                <div className="text-xs text-zinc-500 leading-relaxed">{metric.context}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
