import React, { useState } from 'react';
import { ArrowUpRight, Download, FileText, Github, Linkedin, Code2, Sparkles } from 'lucide-react';
import { PROFILE_DATA, RESUME_DOCUMENT } from '../data/portfolioData';

interface HeroSectionProps {
  onOpenAiDrawer: (initialQuestion?: string) => void;
  onOpenResumeModal: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onOpenAiDrawer,
  onOpenResumeModal,
}) => {
  const [heroImgFailed, setHeroImgFailed] = useState(false);
  const [downloadedNotice, setDownloadedNotice] = useState(false);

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

  return (
    <section id="top" className="relative pt-10 pb-16 md:pt-16 md:pb-24 border-b border-zinc-900">
      <div className="max-w-[1280px] mx-auto px-6">
        {/* 2-Column Split-Screen Hero with items-stretch */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Left Column: Typographic Hierarchy & Quick Actions */}
          <div className="lg:col-span-7 flex flex-col justify-between bg-zinc-950/70 border border-zinc-800/80 rounded-2xl p-6 sm:p-10">
            <div>
              {/* Quiet unboxed metadata kicker with typographic separators */}
              <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-zinc-400 mb-5">
                <span className="text-blue-400 font-medium">B.Tech CSE (AI)</span>
                <span aria-hidden="true">·</span>
                <span>Full-Stack Systems</span>
                <span aria-hidden="true">·</span>
                <span>AI Agents &amp; RAG</span>
                <span aria-hidden="true">·</span>
                <span>Embedded Hardware</span>
              </div>

              {/* Name & Headline */}
              <h1
                className="font-display text-4xl sm:text-5xl lg:text-[3.5rem] font-bold tracking-tight text-white leading-[1.08] mb-4"
                style={{ textWrap: 'balance' }}
              >
                {PROFILE_DATA.name}
              </h1>

              <p
                className="font-display text-lg sm:text-xl font-medium text-zinc-200 leading-snug mb-5"
                style={{ textWrap: 'balance' }}
              >
                {PROFILE_DATA.headline}
              </p>

              <p className="text-[15px] sm:text-base text-zinc-400 leading-relaxed max-w-[65ch] mb-8">
                {PROFILE_DATA.bio}
              </p>
            </div>

            <div className="space-y-6 pt-4 border-t border-zinc-800/80">
              {/* Primary Action Row */}
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() =>
                    onOpenAiDrawer('Give me a 60-second overview of Ujjwal Tyagi’s strongest projects and tech stack.')
                  }
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-500 active:bg-blue-700 rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>Ask AI about Ujjwal</span>
                </button>

                <button
                  type="button"
                  onClick={handleDownloadResume}
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-zinc-100 bg-zinc-900 hover:bg-zinc-800 border border-zinc-700/80 rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Download className="w-4 h-4 text-zinc-400" />
                  <span>{downloadedNotice ? 'Resume Downloaded' : 'Download Resume'}</span>
                </button>

                <button
                  type="button"
                  onClick={onOpenResumeModal}
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-zinc-300 hover:text-white bg-zinc-900/50 hover:bg-zinc-800/80 border border-zinc-800 rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <FileText className="w-4 h-4 text-zinc-400" />
                  <span>Read Resume</span>
                </button>
              </div>

              {/* Quick-Action External Profiles Row */}
              <div className="flex flex-wrap items-center gap-6 text-sm text-zinc-400">
                <a
                  href={PROFILE_DATA.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-zinc-300 hover:text-white transition-colors whitespace-nowrap shrink-0 group"
                >
                  <Github className="w-4 h-4 text-zinc-400 group-hover:text-white transition-colors" />
                  <span>GitHub</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-zinc-500 group-hover:text-blue-400 transition-colors" />
                </a>

                <span aria-hidden="true" className="text-zinc-700">
                  /
                </span>

                <a
                  href={PROFILE_DATA.links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-zinc-300 hover:text-white transition-colors whitespace-nowrap shrink-0 group"
                >
                  <Linkedin className="w-4 h-4 text-zinc-400 group-hover:text-white transition-colors" />
                  <span>LinkedIn</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-zinc-500 group-hover:text-blue-400 transition-colors" />
                </a>

                <span aria-hidden="true" className="text-zinc-700">
                  /
                </span>

                <a
                  href={PROFILE_DATA.links.leetcode}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-zinc-300 hover:text-white transition-colors whitespace-nowrap shrink-0 group"
                >
                  <Code2 className="w-4 h-4 text-zinc-400 group-hover:text-white transition-colors" />
                  <span>LeetCode</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-zinc-500 group-hover:text-blue-400 transition-colors" />
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Matching-Height Engineering Workbench Visual Container */}
          <div className="lg:col-span-5 relative rounded-2xl overflow-hidden border border-zinc-800/80 bg-zinc-950 min-h-[320px] lg:min-h-full flex flex-col justify-end">
            {!heroImgFailed ? (
              <img
                src="/src/assets/images/hero_engineering_workspace_1796098802192.jpg"
                alt="Isometric rendering of embedded systems and AI engineering hardware workbench"
                referrerPolicy="no-referrer"
                onError={() => setHeroImgFailed(true)}
                className="absolute inset-0 w-full h-full lg:h-full object-cover object-center transition-transform duration-200 hover:scale-[1.02]"
              />
            ) : (
              <div className="absolute inset-0 bg-gradient-to-br from-zinc-900 via-zinc-950 to-black flex items-center justify-center p-8">
                <div className="text-center">
                  <p className="font-mono text-xs text-blue-400 mb-2">Full-Stack · Agentic RAG · Embedded IoT</p>
                  <p className="font-display text-lg font-semibold text-zinc-200">
                    Systems &amp; Intelligence Engineering Workbench
                  </p>
                </div>
              </div>
            )}

            {/* Measured Scrim Overlay for Guaranteed 4.5:1 Contrast */}
            <div className="relative z-10 bg-gradient-to-t from-black/90 via-black/60 to-transparent p-6 sm:p-8 pt-20">
              <div className="text-xs font-mono text-zinc-300 mb-1.5">
                <span>Focus Areas</span>
                <span aria-hidden="true"> · </span>
                <span>Software to Silicon</span>
              </div>
              <p className="font-display text-base sm:text-lg font-semibold text-white leading-snug">
                Verifiable Knowledge Graphs, Multi-Hop RAG &amp; Dual-MCU Robotics
              </p>
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Engineering Proof Strip Below the Hero Split */}
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {PROFILE_DATA.metrics.map((metric) => (
            <div
              key={metric.unit}
              className="bg-zinc-950/60 border border-zinc-800/80 rounded-xl p-5 flex flex-col justify-between"
            >
              <div className="font-mono text-2xl sm:text-3xl font-semibold text-white tabular-nums tracking-tight mb-1">
                {metric.value}
              </div>
              <div>
                <div className="text-sm font-semibold text-zinc-200 mb-0.5">{metric.unit}</div>
                <div className="text-xs text-zinc-400 leading-relaxed">{metric.context}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
