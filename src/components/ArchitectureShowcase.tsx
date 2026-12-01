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
    <section id="architecture" className="py-16 md:py-24 border-b border-[#27272a]">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <div className="text-xs font-mono text-zinc-400 mb-2">
              <span>System Blueprints</span>
              <span aria-hidden="true"> · </span>
              <span>Pipeline Specifications</span>
            </div>
            <h2
              className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-zinc-100"
              style={{ textWrap: 'balance' }}
            >
              Architecture &amp; Verification Flows
            </h2>
          </div>

          {/* Interactive System Selector Tabs */}
          <div
            role="tablist"
            aria-label="Select project architecture pipeline"
            className="flex flex-wrap items-center gap-1 p-1 bg-zinc-900/80 border border-[#27272a] rounded-lg self-start lg:self-auto"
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
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    isSelected
                      ? 'bg-zinc-100 text-zinc-950 font-semibold'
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
        <div className="bg-[#09090b] border border-[#27272a] rounded-xl p-6 sm:p-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 mb-6 border-b border-[#27272a]">
            <div>
              <div className="text-xs font-mono text-zinc-400 mb-1">
                <span>{activeProject.categoryLabel}</span>
                <span aria-hidden="true"> · </span>
                <span className="text-zinc-200">{activeProject.metricValue}</span>
              </div>
              <h3 className="font-display text-xl font-bold text-zinc-100">
                {activeProject.title} — {activeProject.subtitle}
              </h3>
            </div>

            <button
              type="button"
              onClick={() => onSelectProject(activeProject)}
              className="px-3.5 py-2 text-xs font-medium text-zinc-200 bg-zinc-900 hover:bg-zinc-800 border border-[#27272a] rounded-md transition-colors whitespace-nowrap shrink-0 self-start md:self-auto cursor-pointer"
            >
              Inspect Schematic &amp; Trace →
            </button>
          </div>

          {/* 3-Stage Architecture Pipeline Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
            {activeProject.architecturePipeline.map((stage, idx) => (
              <div
                key={stage.layer}
                className="flex flex-col justify-between p-5 rounded-lg bg-zinc-950 border border-[#27272a]"
              >
                <div>
                  <div className="flex items-center justify-between text-xs font-mono text-zinc-500 mb-2.5">
                    <span className="text-zinc-200 font-semibold tabular-nums">
                      STAGE 0{idx + 1}
                    </span>
                    <span className="tabular-nums">
                      0{idx + 1} / 0{activeProject.architecturePipeline.length}
                    </span>
                  </div>
                  <h4 className="font-display text-base font-semibold text-zinc-100 mb-1.5">
                    {stage.layer}
                  </h4>
                  <p className="text-xs font-mono text-zinc-400 mb-3 pb-3 border-b border-[#27272a]">
                    {stage.specification}
                  </p>
                </div>
                <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">{stage.detail}</p>
              </div>
            ))}
          </div>

          <div className="mt-6 pt-5 border-t border-[#27272a] flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs font-mono text-zinc-400">
            <div>
              <span className="text-zinc-500">Invariant: </span>
              <span className="text-zinc-200">{activeProject.verificationNote}</span>
            </div>
            <div>
              <span className="text-zinc-500">Stack: </span>
              <span className="text-zinc-300">{activeProject.techStack.join(' · ')}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
