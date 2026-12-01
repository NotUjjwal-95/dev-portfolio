import React from 'react';

interface NavbarProps {
  onOpenResumeModal: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenResumeModal }) => {
  return (
    <header className="sticky top-0 z-40 backdrop-blur-md bg-[#09090b]/85 border-b border-[#27272a]">
      <div className="max-w-[1200px] mx-auto flex items-center justify-between gap-8 px-6 py-3.5">
        {/* Zone 1: Single text element wordmark */}
        <a
          href="#top"
          className="font-display text-sm font-semibold tracking-tight text-zinc-100 hover:text-white transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-zinc-400"
        >
          Ujjwal Tyagi
        </a>

        {/* Zone 2: 5 clean single-line text navigation links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-7 text-xs font-medium text-zinc-400"
        >
          <a
            href="#projects"
            className="hover:text-zinc-100 hover:underline underline-offset-8 decoration-zinc-500 transition-colors whitespace-nowrap shrink-0"
          >
            Projects
          </a>
          <a
            href="#architecture"
            className="hover:text-zinc-100 hover:underline underline-offset-8 decoration-zinc-500 transition-colors whitespace-nowrap shrink-0"
          >
            Architecture
          </a>
          <a
            href="#skills"
            className="hover:text-zinc-100 hover:underline underline-offset-8 decoration-zinc-500 transition-colors whitespace-nowrap shrink-0"
          >
            Skills
          </a>
          <a
            href="#resume"
            onClick={(e) => {
              e.preventDefault();
              onOpenResumeModal();
            }}
            className="hover:text-zinc-100 hover:underline underline-offset-8 decoration-zinc-500 transition-colors whitespace-nowrap shrink-0"
          >
            Resume
          </a>
          <a
            href="#contact"
            className="hover:text-zinc-100 hover:underline underline-offset-8 decoration-zinc-500 transition-colors whitespace-nowrap shrink-0"
          >
            Contact
          </a>
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onOpenResumeModal}
            className="px-3.5 py-1.5 text-xs font-medium text-zinc-950 bg-zinc-100 hover:bg-white rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-300"
          >
            View Resume
          </button>
        </div>
      </div>
    </header>
  );
};
