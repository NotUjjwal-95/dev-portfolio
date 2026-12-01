import React, { useState } from 'react';
import { FEATURED_PROJECTS, FeaturedProject } from '../data/portfolioData';

interface ArchitectureShowcaseProps {
  onSelectProject: (project: FeaturedProject) => void;
}

export const ArchitectureShowcase: React.FC<ArchitectureShowcaseProps> = ({
  onSelectProject,
}) => {
  const [selectedProjectId, setSelectedProjectId] = useState<string>(FEATURED_PROJECTS[0].id);

  const activeProject =
    FEATURED_PROJECTS.find((p) => p.id === selectedProjectId) ?? FEATURED_PROJECTS[0];

  return (
    <section id="architecture" className="py-16 md:py-24 border-b border-zinc-900">
      {/* Subtle Marquee Section Divider Ribbon (Portfolio Design Reference §2.B) */}
      <div className="overflow-hidden border-y border-zinc-900 bg-zinc-950/60 py-3 mb-16 select-none">
        <div className="animate-marquee flex items-center gap-8 text-xs font-mono text-zinc-500">
          <span>selected works · system blueprints · sha-256 handover verification · agentic rag pipelines · esp32 + arduino uno serial telemetry</span>
          <span aria-hidden="true">·</span>
          <span>selected works · system blueprints · sha-256 handover verification · agentic rag pipelines · esp32 + arduino uno serial telemetry</span>
          <span aria-hidden="true">·</span>
          <span>selected works · system blueprints · sha-256 handover verification · agentic rag pipelines · esp32 + arduino uno serial telemetry</span>
        </div>
      </div>

      <div className="max-w-[1280px] mx-auto px-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <div className="text-xs font-mono text-zinc-400 mb-2">
              <span>System Blueprints</span>
              <span aria-hidden="true"> · </span>
              <span>Interactive Pipeline Breakdown</span>
            </div>
            <h2
              className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white"
              style={{ textWrap: 'balance' }}
            >
              Engineering Architecture Explorer
            </h2>
          </div>

          {/* Interactive System Selector Tabs */}
          <div
            role="tablist"
            aria-label="Select project architecture pipeline"
            className="flex flex-wrap items-center gap-1 p-1 bg-zinc-900/90 border border-zinc-800 rounded-xl self-start lg:self-auto"
          >
            {FEATURED_PROJECTS.map((proj) => {
              const isSelected = proj.id === activeProject.id;
              return (
                <button
                  key={proj.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedProjectId(proj.id)}
                  className={`px-3.5 py-1.5 text-xs font-medium rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    isSelected
                      ? 'bg-blue-600 text-white font-semibold'
                      : 'text-zinc-400 hover:text-zinc-100'
                  }`}
                >
                  {proj.index}. {proj.title}
                </button>
              );
            })}
          </div>
        </div>

        {/* Interactive Pipeline Blueprint Container */}
        <div className="bg-zinc-950/90 border border-zinc-800/90 rounded-2xl p-6 sm:p-10">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 mb-8 border-b border-zinc-800/80">
            <div>
              <div className="text-xs font-mono text-zinc-400 mb-1">
                <span>{activeProject.categoryLabel}</span>
                <span aria-hidden="true"> · </span>
                <span className="text-blue-400">{activeProject.metricValue}</span>
              </div>
              <h3 className="font-display text-2xl font-bold text-white">
                {activeProject.title} — {activeProject.subtitle}
              </h3>
            </div>

            <button
              type="button"
              onClick={() => onSelectProject(activeProject)}
              className="px-4 py-2 text-xs font-semibold text-zinc-100 bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 rounded-lg transition-colors whitespace-nowrap shrink-0 self-start md:self-auto cursor-pointer"
            >
              Open Full Diagram &amp; Specs
            </button>
          </div>

          {/* 3-Stage Architecture Pipeline Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {activeProject.architecturePipeline.map((stage, idx) => (
              <div
                key={stage.layer}
                className="flex flex-col justify-between p-6 rounded-xl bg-zinc-900/40 border border-zinc-800/80"
              >
                <div>
                  <div className="flex items-center justify-between text-xs font-mono text-zinc-400 mb-3">
                    <span className="text-blue-400 font-semibold tabular-nums">
                      STAGE 0{idx + 1}
                    </span>
                    <span className="tabular-nums">
                      0{idx + 1} / 0{activeProject.architecturePipeline.length}
                    </span>
                  </div>
                  <h4 className="font-display text-lg font-bold text-white mb-2">
                    {stage.layer}
                  </h4>
                  <p className="text-xs font-mono text-zinc-300 mb-4 pb-3 border-b border-zinc-800/80">
                    {stage.specification}
                  </p>
                </div>
                <p className="text-sm text-zinc-400 leading-relaxed">{stage.detail}</p>
              </div>
            ))}
          </div>

          <div className="mt-6 pt-6 border-t border-zinc-800/80 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs font-mono text-zinc-400">
            <div>
              <span className="text-zinc-500">Verification Invariant: </span>
              <span className="text-zinc-200">{activeProject.verificationNote}</span>
            </div>
            <div>
              <span className="text-zinc-500">Primary Stack: </span>
              <span className="text-zinc-300">{activeProject.techStack.join(' · ')}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
