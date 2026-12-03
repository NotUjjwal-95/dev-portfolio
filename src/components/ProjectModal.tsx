import React, { useEffect, useState } from 'react';
import { ArrowUpRight, Github, X } from 'lucide-react';
import { FeaturedProject } from '../data/portfolioData';
import { ProjectDiagramPreview } from './ProjectDiagramPreview';

interface ProjectModalProps {
  project: FeaturedProject | null;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  const [previewMode, setPreviewMode] = useState<'schematic' | 'terminal'>('schematic');

  useEffect(() => {
    setPreviewMode('schematic');
  }, [project]);

  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-project-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-xs overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-3xl bg-[#09090b] border border-[#27272a] rounded-xl overflow-hidden my-8 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Modal Bar */}
        <div className="flex items-center justify-between gap-4 px-6 py-4 border-b border-[#27272a] bg-[#09090b]">
          <div className="flex items-center gap-2 text-xs font-mono text-zinc-400">
            <span className="text-zinc-100">{project.index}</span>
            <span aria-hidden="true">·</span>
            <span>{project.categoryLabel}</span>
            <span aria-hidden="true">·</span>
            <span>{project.metricValue}</span>
          </div>

          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1 bg-zinc-900 border border-[#27272a] rounded-md p-0.5">
              <button
                type="button"
                onClick={() => setPreviewMode('schematic')}
                className={`px-2.5 py-1 text-[11px] font-mono rounded transition-colors cursor-pointer ${
                  previewMode === 'schematic'
                    ? 'bg-zinc-100 text-zinc-950 font-semibold'
                    : 'text-zinc-400 hover:text-zinc-200'
                }`}
              >
                SVG Schematic
              </button>
              <button
                type="button"
                onClick={() => setPreviewMode('terminal')}
                className={`px-2.5 py-1 text-[11px] font-mono rounded transition-colors cursor-pointer ${
                  previewMode === 'terminal'
                    ? 'bg-zinc-100 text-zinc-950 font-semibold'
                    : 'text-zinc-400 hover:text-zinc-200'
                }`}
              >
                Telemetry Trace
              </button>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close project architecture modal"
              className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-mono text-zinc-400 hover:text-white bg-zinc-900 hover:bg-zinc-800 border border-[#27272a] rounded-md transition-colors cursor-pointer"
            >
              <span>ESC</span>
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Interactive Schematic / Terminal Canvas */}
        <div className="h-[230px] w-full border-b border-[#27272a]">
          <ProjectDiagramPreview project={project} mode={previewMode} />
        </div>

        {/* Detailed Architecture Specs */}
        <div className="p-6 sm:p-8 space-y-6 max-h-[55vh] overflow-y-auto">
          <div>
            <h2
              id="modal-project-title"
              className="font-display text-2xl font-bold text-zinc-100 mb-1"
            >
              {project.title}
            </h2>
            <p className="text-sm font-medium text-zinc-400 mb-3">{project.subtitle}</p>
            <p className="text-sm text-zinc-400 leading-relaxed">{project.summary}</p>
          </div>

          {/* 3-Layer System Architecture Pipeline */}
          <div>
            <div className="text-xs font-mono text-zinc-400 mb-3">
              System Architecture Pipeline
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
              {project.architecturePipeline.map((step, index) => (
                <div
                  key={step.layer}
                  className="bg-zinc-950 border border-[#27272a] rounded-lg p-4 flex flex-col justify-between"
                >
                  <div>
                    <div className="text-[11px] font-mono text-zinc-500 mb-1 tabular-nums">
                      STAGE 0{index + 1}
                    </div>
                    <h4 className="font-display text-sm font-semibold text-zinc-100 mb-1">
                      {step.layer}
                    </h4>
                    <div className="text-[11px] font-mono text-zinc-400 mb-2.5 pb-2 border-b border-[#27272a]">
                      {step.specification}
                    </div>
                  </div>
                  <p className="text-xs text-zinc-400 leading-relaxed">{step.detail}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Tech Stack Line */}
          <div className="pt-4 border-t border-[#27272a] text-xs font-mono text-zinc-400">
            <span className="text-zinc-500">Tech Stack: </span>
            {project.techStack.join(' · ')}
          </div>
        </div>

        {/* Modal Footer — Conditionally render GitHub / Live Demo buttons */}
        <div className="px-6 sm:px-8 py-4 bg-zinc-950 border-t border-[#27272a] flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-zinc-950 bg-zinc-100 hover:bg-white rounded-md transition-colors whitespace-nowrap shrink-0"
              >
                <Github className="w-3.5 h-3.5" />
                <span>View GitHub Repository</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            )}

            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium text-zinc-300 hover:text-white bg-zinc-900 hover:bg-zinc-800 border border-[#27272a] rounded-md transition-colors whitespace-nowrap shrink-0"
              >
                <span>Live Demo</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            )}
          </div>

          <span className="text-xs font-mono text-zinc-500">
            {project.verificationNote}
          </span>
        </div>
      </div>
    </div>
  );
};
