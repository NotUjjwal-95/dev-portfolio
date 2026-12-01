import React from 'react';

interface NavbarProps {
  onOpenAiDrawer: (initialQuestion?: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenAiDrawer }) => {
  return (
    <header className="sticky top-0 z-40 backdrop-blur-xl bg-[#050505]/85 border-b border-zinc-800/80">
      <div className="max-w-[1280px] mx-auto flex items-center justify-between gap-8 px-6 py-4">
        {/* Zone 1: Single text element wordmark */}
        <a
          href="#top"
          className="font-display text-lg font-bold tracking-tight text-zinc-100 hover:text-white transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-500"
        >
          Ujjwal Tyagi
        </a>

        {/* Zone 2: 4 clean single-line text navigation links */}
        <nav aria-label="Primary Navigation" className="hidden md:flex items-center gap-8 text-sm font-medium text-zinc-400">
          <a
            href="#projects"
            className="hover:text-zinc-100 hover:underline underline-offset-8 decoration-blue-500 transition-colors whitespace-nowrap shrink-0"
          >
            Projects
          </a>
          <a
            href="#architecture"
            className="hover:text-zinc-100 hover:underline underline-offset-8 decoration-blue-500 transition-colors whitespace-nowrap shrink-0"
          >
            Architecture
          </a>
          <a
            href="#skills"
            className="hover:text-zinc-100 hover:underline underline-offset-8 decoration-blue-500 transition-colors whitespace-nowrap shrink-0"
          >
            Skills
          </a>
          <a
            href="#contact"
            className="hover:text-zinc-100 hover:underline underline-offset-8 decoration-blue-500 transition-colors whitespace-nowrap shrink-0"
          >
            Contact
          </a>
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={() => onOpenAiDrawer()}
            className="px-4 py-2 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-500 active:bg-blue-700 rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500"
          >
            Ask AI about Ujjwal
          </button>
        </div>
      </div>
    </header>
  );
};
