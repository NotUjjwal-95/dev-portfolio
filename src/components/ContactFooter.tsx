import React, { useState } from 'react';
import { ArrowUpRight, Check, Code2, Copy, FileText, Github, Linkedin, Mail } from 'lucide-react';
import { PROFILE_DATA } from '../data/portfolioData';

interface ContactFooterProps {
  onOpenResumeModal: () => void;
}

export const ContactFooter: React.FC<ContactFooterProps> = ({ onOpenResumeModal }) => {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE_DATA.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = PROFILE_DATA.email;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  return (
    <footer id="contact" className="py-16 md:py-24 bg-[#09090b]">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="bg-[#09090b] border border-[#27272a] rounded-xl p-7 sm:p-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start justify-between">
            <div className="lg:col-span-7">
              <div className="text-xs font-mono text-zinc-400 mb-2.5">
                <span>Direct Contact</span>
                <span aria-hidden="true"> · </span>
                <span>Open to Full-Stack, AI &amp; Systems Engineering Roles</span>
              </div>
              <h2
                className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-zinc-100 mb-3"
                style={{ textWrap: 'balance' }}
              >
                Ready to ship across Full-Stack, Agentic AI &amp; Embedded Hardware.
              </h2>
              <p className="text-sm text-zinc-400 leading-relaxed max-w-[58ch]">
                Copy my email below for direct engineering inquiries, internship or full-time
                opportunities, or technical collaborations.
              </p>
            </div>

            {/* One-Click Copy-to-Clipboard Email & Resume Action */}
            <div className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-col gap-3 lg:items-end justify-center">
              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label="Copy email address to clipboard"
                className="inline-flex items-center gap-2.5 px-4 py-2.5 text-xs sm:text-sm font-mono font-medium text-zinc-100 bg-zinc-900 hover:bg-zinc-800 border border-[#27272a] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Mail className="w-4 h-4 text-zinc-400" />
                <span>{PROFILE_DATA.email}</span>
                {copied ? (
                  <span className="inline-flex items-center gap-1 text-xs font-sans font-semibold text-emerald-400 ml-1">
                    <Check className="w-3.5 h-3.5" />
                    <span>Copied</span>
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1 text-xs font-sans text-zinc-400 ml-1">
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copy</span>
                  </span>
                )}
              </button>

              <div className="flex flex-wrap items-center gap-2.5">
                <a
                  href={`mailto:${PROFILE_DATA.email}`}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-zinc-300 hover:text-white bg-zinc-900/50 hover:bg-zinc-900 border border-[#27272a] rounded-md transition-colors whitespace-nowrap shrink-0"
                >
                  <span>Send Email</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>

                <button
                  type="button"
                  onClick={onOpenResumeModal}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-zinc-950 bg-zinc-100 hover:bg-white rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <FileText className="w-3.5 h-3.5" />
                  <span>View Resume</span>
                </button>
              </div>
            </div>
          </div>

          {/* Direct Social Links & Minimalist Copyright */}
          <div className="mt-8 pt-6 border-t border-[#27272a] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-zinc-400">
            <div className="flex flex-wrap items-center gap-6">
              <a
                href={PROFILE_DATA.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-zinc-300 hover:text-white transition-colors whitespace-nowrap shrink-0"
              >
                <Github className="w-3.5 h-3.5" />
                <span>GitHub</span>
                <ArrowUpRight className="w-3 h-3 text-zinc-500" />
              </a>

              <a
                href={PROFILE_DATA.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-zinc-300 hover:text-white transition-colors whitespace-nowrap shrink-0"
              >
                <Linkedin className="w-3.5 h-3.5" />
                <span>LinkedIn</span>
                <ArrowUpRight className="w-3 h-3 text-zinc-500" />
              </a>

              <a
                href={PROFILE_DATA.links.leetcode}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-zinc-300 hover:text-white transition-colors whitespace-nowrap shrink-0"
              >
                <Code2 className="w-3.5 h-3.5" />
                <span>LeetCode</span>
                <ArrowUpRight className="w-3 h-3 text-zinc-500" />
              </a>
            </div>

            <div className="font-mono text-zinc-500">
              <span>{PROFILE_DATA.name}</span>
              <span aria-hidden="true"> · </span>
              <span>B.Tech CSE (AI)</span>
              <span aria-hidden="true"> · </span>
              <span className="tabular-nums">{new Date().getFullYear()}</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
