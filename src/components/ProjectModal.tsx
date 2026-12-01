import React, { useEffect, useState } from 'react';
import { ArrowUpRight, Github, Layers, Sparkles, X } from 'lucide-react';
import { FeaturedProject } from '../data/portfolioData';

interface ProjectModalProps {
  project: FeaturedProject | null;
  onClose: () => void;
  onAskAiAboutProject: (project: FeaturedProject) => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({
  project,
  onClose,
  onAskAiAboutProject,
}) => {
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    setImgFailed(false);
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
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/85 backdrop-blur-md overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl bg-zinc-950 border border-zinc-800 rounded-2xl overflow-hidden my-8 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Bar */}
        <div className="flex items-center justify-between gap-4 px-6 py-4 border-b border-zinc-800 bg-zinc-950/90">
          <div className="flex items-center gap-2 text-xs font-mono text-zinc-400">
            <span className="text-blue-400">{project.index}</span>
            <span aria-hidden="true">·</span>
            <span>{project.categoryLabel}</span>
            <span aria-hidden="true">·</span>
            <span>{project.metricValue}</span>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close project architecture viewer"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-zinc-300 hover:text-white bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 rounded-lg transition-colors cursor-pointer"
          >
            <span>ESC</span>
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* High-Resolution Visual Showcase */}
        <div className="relative aspect-[16/9] max-h-[380px] w-full bg-zinc-900 border-b border-zinc-800 overflow-hidden">
          {!imgFailed ? (
            <img
              src={project.image}
              alt={project.imageAlt}
              referrerPolicy="no-referrer"
              onError={() => setImgFailed(true)}
              className="w-full h-full object-cover object-center"
            />
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center">
              <Layers className="w-10 h-10 text-blue-400 mb-3" />
              <p className="font-display text-xl font-bold text-white">{project.title}</p>
            </div>
          )}
        </div>

        {/* Detailed Architecture Content */}
        <div className="p-6 sm:p-8 space-y-8 max-h-[60vh] overflow-y-auto">
          <div>
            <h2
              id="modal-project-title"
              className="font-display text-2xl sm:text-3xl font-bold text-white mb-1"
            >
              {project.title}
            </h2>
            <p className="text-base font-medium text-zinc-300 mb-4">{project.subtitle}</p>
            <p className="text-sm sm:text-[15px] text-zinc-400 leading-relaxed">
              {project.summary}
            </p>
          </div>

          {/* 3-Layer System Architecture Pipeline */}
          <div>
            <h3 className="font-display text-lg font-semibold text-white mb-4">
              System Architecture &amp; Data Flow
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {project.architecturePipeline.map((step, index) => (
                <div
                  key={step.layer}
                  className="bg-zinc-900/50 border border-zinc-800/90 rounded-xl p-5 flex flex-col justify-between"
                >
                  <div>
                    <div className="text-xs font-mono text-blue-400 mb-1.5 tabular-nums">
                      Layer 0{index + 1}
                    </div>
                    <h4 className="font-display text-base font-semibold text-white mb-1">
                      {step.layer}
                    </h4>
                    <div className="text-xs font-mono text-zinc-400 mb-3">
                      {step.specification}
                    </div>
                  </div>
                  <p className="text-xs text-zinc-300 leading-relaxed">{step.detail}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Tech Stack & Verification Note */}
          <div className="pt-6 border-t border-zinc-800/80 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="text-xs font-mono text-zinc-400">
              <span className="text-zinc-500">Full Stack: </span>
              {project.techStack.map((item, idx) => (
                <React.Fragment key={item}>
                  <span className="text-zinc-200">{item}</span>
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

        {/* Modal Action Footer */}
        <div className="px-6 sm:px-8 py-4 bg-zinc-900/70 border-t border-zinc-800 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-zinc-100 bg-zinc-800 hover:bg-zinc-700 rounded-lg transition-colors whitespace-nowrap shrink-0"
            >
              <Github className="w-4 h-4" />
              <span>View GitHub Repository</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>

            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium text-zinc-300 hover:text-white border border-zinc-700 hover:border-zinc-600 rounded-lg transition-colors whitespace-nowrap shrink-0"
            >
              <span>Live Deployment</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>

          <button
            type="button"
            onClick={() => {
              onClose();
              onAskAiAboutProject(project);
            }}
            className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-500 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Ask AI Deep-Dive on {project.title}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
