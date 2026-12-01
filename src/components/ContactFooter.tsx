import React, { useState } from 'react';
import { ArrowUpRight, Check, Code2, Copy, Github, Linkedin, Mail, Sparkles } from 'lucide-react';
import { PROFILE_DATA } from '../data/portfolioData';

interface ContactFooterProps {
  onOpenAiDrawer: (initialQuestion?: string) => void;
}

export const ContactFooter: React.FC<ContactFooterProps> = ({ onOpenAiDrawer }) => {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE_DATA.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Fallback copy method for restricted iframe clipboard permissions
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
    <footer id="contact" className="pt-16 pb-24 md:py-24 bg-[#050505]">
      <div className="max-w-[1280px] mx-auto px-6">
        <div className="bg-zinc-950/90 border border-zinc-800/90 rounded-2xl p-8 sm:p-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start justify-between">
            <div className="lg:col-span-7">
              <div className="text-xs font-mono text-zinc-400 mb-3">
                <span>Direct Contact</span>
                <span aria-hidden="true"> · </span>
                <span>Available for Engineering Roles &amp; Collaborations</span>
              </div>
              <h2
                className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white mb-4"
                style={{ textWrap: 'balance' }}
              >
                Building across Full-Stack, Agentic AI &amp; Embedded Systems.
              </h2>
              <p className="text-sm sm:text-base text-zinc-400 leading-relaxed max-w-[60ch]">
                Whether you are hiring for a Full-Stack AI Engineer, RAG Systems Architect, or
                Embedded Software role, reach out directly or query the portfolio AI assistant
                for instant technical context.
              </p>
            </div>

            {/* Copy-to-Clipboard Email Action & Quick AI Prompt */}
            <div className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-col gap-3 lg:items-end justify-center">
              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address to clipboard"
                  className="inline-flex items-center gap-2.5 px-5 py-3 text-sm font-mono font-medium text-white bg-zinc-900 hover:bg-zinc-800 border border-zinc-700/90 rounded-xl transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Mail className="w-4 h-4 text-blue-400" />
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
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={`mailto:${PROFILE_DATA.email}`}
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-zinc-200 hover:text-white bg-zinc-900/60 hover:bg-zinc-800 border border-zinc-800 rounded-xl transition-colors whitespace-nowrap shrink-0"
                >
                  <span>Open Email Client</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>

                <button
                  type="button"
                  onClick={() =>
                    onOpenAiDrawer(
                      'Draft a quick summary of why Ujjwal Tyagi is an ideal candidate for our engineering team.'
                    )
                  }
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-500 rounded-xl transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Ask AI Assistant</span>
                </button>
              </div>
            </div>
          </div>

          {/* Direct Links & Copyright Bar */}
          <div className="mt-10 pt-8 border-t border-zinc-800/80 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-zinc-400">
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
