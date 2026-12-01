import React, { useState } from 'react';
import { ArrowUpRight, Github, Layers, MessageSquareCode } from 'lucide-react';
import { FEATURED_PROJECTS, FeaturedProject } from '../data/portfolioData';

interface ProjectsGridProps {
  onSelectProject: (project: FeaturedProject) => void;
  onAskAiAboutProject: (project: FeaturedProject) => void;
}

type CategoryFilter = 'all' | 'fullstack' | 'ai-rag' | 'embedded';

export const ProjectsGrid: React.FC<ProjectsGridProps> = ({
  onSelectProject,
  onAskAiAboutProject,
}) => {
  const [activeFilter, setActiveFilter] = useState<CategoryFilter>('all');
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const filteredProjects =
    activeFilter === 'all'
      ? FEATURED_PROJECTS
      : FEATURED_PROJECTS.filter((project) => project.category === activeFilter);

  const filterButtons: { id: CategoryFilter; label: string }[] = [
    { id: 'all', label: 'All Systems (4)' },
    { id: 'fullstack', label: 'Full-Stack & Intelligence' },
    { id: 'ai-rag', label: 'Agentic RAG' },
    { id: 'embedded', label: 'Hardware & IoT' },
  ];

  return (
    <section id="projects" className="py-16 md:py-24 border-b border-zinc-900">
      <div className="max-w-[1280px] mx-auto px-6">
        {/* Section Header + Interactive Filter Controls */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="text-xs font-mono text-zinc-400 mb-2">
              <span>Selected Engineering Works</span>
              <span aria-hidden="true"> · </span>
              <span>2025 – 2026</span>
            </div>
            <h2
              className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white"
              style={{ textWrap: 'balance' }}
            >
              Featured Systems &amp; Builds
            </h2>
          </div>

          {/* Interactive Filter Controls (Functional Buttons) */}
          <div
            role="tablist"
            aria-label="Filter projects by engineering domain"
            className="flex flex-wrap items-center gap-1 p-1 bg-zinc-900/90 border border-zinc-800 rounded-xl self-start md:self-auto"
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
                  className={`px-3.5 py-1.5 text-xs font-medium rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'bg-zinc-100 text-zinc-950 font-semibold shadow-xs'
                      : 'text-zinc-400 hover:text-zinc-100'
                  }`}
                >
                  {btn.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Dynamic Bento Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project) => {
            const isWide = project.span === 'wide' && activeFilter === 'all';
            const imgFailed = failedImages[project.id];

            return (
              <article
                key={project.id}
                className={`group bg-zinc-950/80 border border-zinc-800/80 hover:border-zinc-700 rounded-2xl overflow-hidden flex flex-col justify-between transition-colors duration-150 ${
                  isWide ? 'lg:col-span-2' : 'lg:col-span-1'
                }`}
              >
                <div>
                  {/* Media Container — Clicking opens Fullscreen Lightbox & Architecture Modal */}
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
                    aria-label={`Inspect architecture and high-resolution diagram for ${project.title}`}
                    className={`relative w-full overflow-hidden bg-zinc-900 border-b border-zinc-800/80 cursor-pointer ${
                      isWide ? 'aspect-[16/9] max-h-[340px]' : 'aspect-[4/3] max-h-[260px]'
                    }`}
                  >
                    {!imgFailed ? (
                      <img
                        src={project.image}
                        alt={project.imageAlt}
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setFailedImages((prev) => ({ ...prev, [project.id]: true }))
                        }
                        className="w-full h-full object-cover object-center transition-transform duration-200 group-hover:scale-[1.02]"
                      />
                    ) : (
                      <div className="w-full h-full bg-gradient-to-br from-zinc-900 via-zinc-950 to-black flex flex-col items-center justify-center p-6 text-center">
                        <Layers className="w-8 h-8 text-blue-400 mb-2" />
                        <span className="font-display text-base font-semibold text-zinc-200">
                          {project.title}
                        </span>
                        <span className="font-mono text-xs text-zinc-400 mt-1">
                          {project.metricValue}
                        </span>
                      </div>
                    )}

                    {/* Measured Gradient Scrim for Bottom Metadata Bar */}
                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent px-6 py-4 flex items-center justify-between">
                      <div className="text-xs font-mono text-zinc-300">
                        <span>{project.index}</span>
                        <span aria-hidden="true"> · </span>
                        <span>{project.categoryLabel}</span>
                        <span aria-hidden="true"> · </span>
                        <span className="tabular-nums">{project.year}</span>
                      </div>
                      <span className="text-xs font-medium text-blue-400 group-hover:text-blue-300 transition-colors whitespace-nowrap shrink-0">
                        Inspect Architecture →
                      </span>
                    </div>
                  </div>

                  {/* Card Body */}
                  <div className="p-6 sm:p-8">
                    {/* Title & Subtitle */}
                    <div className="mb-4">
                      <h3 className="font-display text-2xl font-bold text-white tracking-tight mb-1">
                        {project.title}
                      </h3>
                      <p className="text-sm font-medium text-zinc-300">{project.subtitle}</p>
                    </div>

                    {/* Concise Summary */}
                    <p className="text-sm text-zinc-400 leading-relaxed mb-6">
                      {project.summary}
                    </p>

                    {/* Architecture Highlights */}
                    <div className="space-y-2.5 mb-6 pt-5 border-t border-zinc-800/80">
                      <div className="text-xs font-mono text-zinc-400">
                        <span>Architecture Highlights</span>
                        <span aria-hidden="true"> · </span>
                        <span className="text-zinc-300">{project.metricValue}</span>
                      </div>
                      <ul className="space-y-2 text-xs sm:text-[13px] text-zinc-300 leading-relaxed">
                        {project.architectureHighlights.map((highlight, idx) => (
                          <li key={idx} className="flex items-start gap-2.5">
                            <span className="font-mono text-blue-400 select-none shrink-0 tabular-nums">
                              0{idx + 1}.
                            </span>
                            <span>{highlight}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Zero-Pill Tech Stack Metadata: Clean unboxed text with typographic separators */}
                    <div className="pt-4 border-t border-zinc-800/60">
                      <div className="text-xs font-mono text-zinc-400 leading-relaxed">
                        <span className="text-zinc-500">Stack: </span>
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

                {/* Card Footer Actions */}
                <div className="px-6 sm:px-8 py-4 bg-zinc-900/40 border-t border-zinc-800/80 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-4">
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-300 hover:text-white transition-colors whitespace-nowrap shrink-0"
                    >
                      <Github className="w-3.5 h-3.5" />
                      <span>Source Code</span>
                      <ArrowUpRight className="w-3.5 h-3.5 text-zinc-500" />
                    </a>

                    <span aria-hidden="true" className="text-zinc-700">
                      /
                    </span>

                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-300 hover:text-white transition-colors whitespace-nowrap shrink-0"
                    >
                      <span>Live Deployment</span>
                      <ArrowUpRight className="w-3.5 h-3.5 text-zinc-500" />
                    </a>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => onAskAiAboutProject(project)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-zinc-300 hover:text-white bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <MessageSquareCode className="w-3.5 h-3.5 text-blue-400" />
                      <span>Ask AI</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => onSelectProject(project)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-white bg-zinc-800 hover:bg-zinc-700 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <span>System Specs</span>
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
