import React, { useState } from 'react';
import { ArrowUpRight, Github, Terminal } from 'lucide-react';
import { FEATURED_PROJECTS, FeaturedProject } from '../data/portfolioData';
import { ProjectDiagramPreview } from './ProjectDiagramPreview';

interface ProjectsGridProps {
  onSelectProject: (project: FeaturedProject) => void;
}

type CategoryFilter = 'all' | 'fullstack' | 'ai-rag' | 'embedded';

export const ProjectsGrid: React.FC<ProjectsGridProps> = ({ onSelectProject }) => {
  const [activeFilter, setActiveFilter] = useState<CategoryFilter>('all');
  const [cardViewMode, setCardViewMode] = useState<Record<string, 'schematic' | 'terminal'>>({});

  const filteredProjects =
    activeFilter === 'all'
      ? FEATURED_PROJECTS
      : FEATURED_PROJECTS.filter((project) => project.category === activeFilter);

  const filterButtons: { id: CategoryFilter; label: string }[] = [
    { id: 'all', label: 'All Systems (4)' },
    { id: 'fullstack', label: 'Full-Stack' },
    { id: 'ai-rag', label: 'Agentic RAG' },
    { id: 'embedded', label: 'Embedded & IoT' },
  ];

  const toggleCardView = (id: string, mode: 'schematic' | 'terminal', e: React.MouseEvent) => {
    e.stopPropagation();
    setCardViewMode((prev) => ({ ...prev, [id]: mode }));
  };

  return (
    <section id="projects" className="py-16 md:py-24 border-b border-[#27272a]">
      <div className="max-w-[1200px] mx-auto px-6">
        {/* Section Header + Interactive Filter Controls */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <div className="text-xs font-mono text-zinc-400 mb-2">
              <span>Featured Engineering Builds</span>
              <span aria-hidden="true"> · </span>
              <span className="tabular-nums">2026</span>
            </div>
            <h2
              className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-zinc-100"
              style={{ textWrap: 'balance' }}
            >
              Production Systems &amp; Hardware
            </h2>
          </div>

          {/* Interactive Filter Controls */}
          <div
            role="tablist"
            aria-label="Filter projects by domain"
            className="flex flex-wrap items-center gap-1 p-1 bg-zinc-900/80 border border-[#27272a] rounded-lg self-start md:self-auto"
          >
            {filterButtons.map((btn) => {
              const isActive = activeFilter === btn.id;
              return (
                <button
                  key={btn.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(btn.id)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'bg-zinc-100 text-zinc-950 font-semibold'
                      : 'text-zinc-400 hover:text-zinc-100'
                  }`}
                >
                  {btn.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Clean 2-Column Bento Grid for Featured Projects */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {filteredProjects.map((project) => {
            const currentMode = cardViewMode[project.id] ?? 'schematic';

            return (
              <article
                key={project.id}
                className="group bg-[#09090b] border border-[#27272a] hover:border-zinc-700 rounded-xl overflow-hidden flex flex-col justify-between transition-colors duration-150"
              >
                <div>
                  {/* Interactive CSS/SVG System Architecture Diagram or Telemetry Terminal Preview */}
                  <div className="relative h-[230px] w-full border-b border-[#27272a] bg-[#09090b]">
                    <div
                      onClick={() => onSelectProject(project)}
                      role="button"
                      tabIndex={0}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          onSelectProject(project);
                        }
                      }}
                      aria-label={`Open architecture deep-dive for ${project.title}`}
                      className="w-full h-full cursor-pointer"
                    >
                      <ProjectDiagramPreview project={project} mode={currentMode} />
                    </div>

                    {/* Schematic / Terminal Mode Toggle in Top-Right Corner */}
                    <div className="absolute top-3.5 right-4 z-20 flex items-center gap-1 bg-zinc-950/90 border border-[#27272a] rounded-md p-0.5">
                      <button
                        type="button"
                        onClick={(e) => toggleCardView(project.id, 'schematic', e)}
                        className={`px-2 py-0.5 text-[10px] font-mono rounded transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                          currentMode === 'schematic'
                            ? 'bg-zinc-200 text-zinc-950 font-semibold'
                            : 'text-zinc-400 hover:text-zinc-200'
                        }`}
                      >
                        SVG Diagram
                      </button>
                      <button
                        type="button"
                        onClick={(e) => toggleCardView(project.id, 'terminal', e)}
                        className={`px-2 py-0.5 text-[10px] font-mono rounded transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                          currentMode === 'terminal'
                            ? 'bg-zinc-200 text-zinc-950 font-semibold'
                            : 'text-zinc-400 hover:text-zinc-200'
                        }`}
                      >
                        Telemetry
                      </button>
                    </div>
                  </div>

                  {/* Card Content Body */}
                  <div className="p-6 sm:p-7">
                    {/* Unboxed Metadata Line */}
                    <div className="flex items-center justify-between gap-2 text-xs font-mono text-zinc-500 mb-2">
                      <div>
                        <span className="text-zinc-300">{project.index}</span>
                        <span aria-hidden="true"> · </span>
                        <span>{project.categoryLabel}</span>
                      </div>
                      <span className="tabular-nums">{project.year}</span>
                    </div>

                    {/* Title & Subtitle */}
                    <div className="mb-3">
                      <h3 className="font-display text-xl font-bold text-zinc-100 tracking-tight mb-0.5">
                        {project.title}
                      </h3>
                      <p className="text-xs sm:text-sm font-medium text-zinc-400">
                        {project.subtitle}
                      </p>
                    </div>

                    {/* Summary */}
                    <p className="text-sm text-zinc-400 leading-relaxed mb-5">
                      {project.summary}
                    </p>

                    {/* Architecture Highlights */}
                    <div className="space-y-2 mb-5 pt-4 border-t border-[#27272a]">
                      <div className="text-[11px] font-mono text-zinc-500">
                        <span>Architecture Highlights</span>
                        <span aria-hidden="true"> · </span>
                        <span className="text-zinc-300">{project.metricValue}</span>
                      </div>
                      <ul className="space-y-1.5 text-xs text-zinc-300 leading-relaxed">
                        {project.architectureHighlights.map((highlight, idx) => (
                          <li key={idx} className="flex items-start gap-2">
                            <span className="font-mono text-zinc-500 select-none shrink-0 tabular-nums">
                              0{idx + 1}.
                            </span>
                            <span>{highlight}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Unboxed JetBrains Mono Tech Stack */}
                    <div className="pt-4 border-t border-[#27272a]">
                      <div className="text-xs font-mono text-zinc-400 leading-relaxed">
                        {project.techStack.map((tech, idx) => (
                          <React.Fragment key={tech}>
                            <span className="text-zinc-200">{tech}</span>
                            {idx < project.techStack.length - 1 && (
                              <span aria-hidden="true" className="mx-2 text-zinc-600">
                                ·
                              </span>
                            )}
                          </React.Fragment>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Card Footer — Conditionally render GitHub / Live Demo links only when defined */}
                <div className="px-6 sm:px-7 py-3.5 bg-zinc-950 border-t border-[#27272a] flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-4">
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-300 hover:text-white transition-colors whitespace-nowrap shrink-0"
                      >
                        <Github className="w-3.5 h-3.5" />
                        <span>Repository</span>
                        <ArrowUpRight className="w-3 h-3 text-zinc-500" />
                      </a>
                    )}

                    {project.githubUrl && project.liveUrl && (
                      <span aria-hidden="true" className="text-zinc-700">
                        /
                      </span>
                    )}

                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-300 hover:text-white transition-colors whitespace-nowrap shrink-0"
                      >
                        <span>Live Demo</span>
                        <ArrowUpRight className="w-3 h-3 text-zinc-500" />
                      </a>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() => onSelectProject(project)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-zinc-200 hover:text-white bg-zinc-900 hover:bg-zinc-800 border border-[#27272a] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <Terminal className="w-3.5 h-3.5 text-zinc-400" />
                    <span>Architecture Specs</span>
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
