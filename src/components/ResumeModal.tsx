import React, { useEffect } from 'react';
import { ArrowUpRight, Download, X } from 'lucide-react';
import { PROFILE_DATA, RESUME_DOCUMENT } from '../data/portfolioData';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ isOpen, onClose }) => {
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="w-full max-w-3xl bg-[#09090b] border border-[#27272a] rounded-xl overflow-hidden shadow-2xl flex flex-col max-h-[85vh]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-4 border-b border-[#27272a] flex items-center justify-between gap-4">
          <div>
            <h2 id="resume-modal-title" className="font-display text-base font-bold text-zinc-100">
              {PROFILE_DATA.name} — Resume
            </h2>
            <p className="text-xs font-mono text-zinc-400">{PROFILE_DATA.degree}</p>
          </div>

          <div className="flex items-center gap-2">
            <a
              href="/Ujjwal_Tyagi_Resume.pdf"
              download="Ujjwal_Tyagi_Resume.pdf"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-zinc-950 bg-zinc-100 hover:bg-white rounded-md transition-colors whitespace-nowrap shrink-0"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download PDF</span>
            </a>

            <a
              href="/Ujjwal_Tyagi_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-zinc-300 hover:text-white bg-zinc-900 hover:bg-zinc-800 border border-[#27272a] rounded-md transition-colors whitespace-nowrap shrink-0"
            >
              <span>Open PDF</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close resume modal"
              className="p-1.5 text-zinc-400 hover:text-white bg-zinc-900 hover:bg-zinc-800 border border-[#27272a] rounded-md transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="p-6 sm:p-8 overflow-y-auto">
          <pre className="font-mono text-xs text-zinc-200 leading-relaxed whitespace-pre-wrap">
            {RESUME_DOCUMENT}
          </pre>
        </div>
      </div>
    </div>
  );
};
