import React, { useState } from 'react';
import { SKILL_MATRIX } from '../data/portfolioData';

interface SkillsMatrixProps {
  onAskAiSkillQuestion: (question: string) => void;
}

export const SkillsMatrix: React.FC<SkillsMatrixProps> = ({ onAskAiSkillQuestion }) => {
  const [selectedDomain, setSelectedDomain] = useState<string>('all');

  const visibleGroups =
    selectedDomain === 'all'
      ? SKILL_MATRIX
      : SKILL_MATRIX.filter((group) => group.id === selectedDomain);

  return (
    <section id="skills" className="py-16 md:py-24 border-b border-zinc-900">
      <div className="max-w-[1280px] mx-auto px-6">
        {/* Section Header + Interactive Filter Controls */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="text-xs font-mono text-zinc-400 mb-2">
              <span>Competency Matrix</span>
              <span aria-hidden="true"> · </span>
              <span>AI/ML · Full-Stack · Embedded Systems</span>
            </div>
            <h2
              className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white"
              style={{ textWrap: 'balance' }}
            >
              Tech Stack &amp; Engineering Matrix
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter skills matrix by domain"
            className="flex flex-wrap items-center gap-1 p-1 bg-zinc-900/90 border border-zinc-800 rounded-xl self-start md:self-auto"
          >
            <button
              type="button"
              role="tab"
              aria-selected={selectedDomain === 'all'}
              onClick={() => setSelectedDomain('all')}
              className={`px-3.5 py-1.5 text-xs font-medium rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                selectedDomain === 'all'
                  ? 'bg-zinc-100 text-zinc-950 font-semibold'
                  : 'text-zinc-400 hover:text-zinc-100'
              }`}
            >
              All Domains (3)
            </button>
            {SKILL_MATRIX.map((group) => (
              <button
                key={group.id}
                type="button"
                role="tab"
                aria-selected={selectedDomain === group.id}
                onClick={() => setSelectedDomain(group.id)}
                className={`px-3.5 py-1.5 text-xs font-medium rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                  selectedDomain === group.id
                    ? 'bg-zinc-100 text-zinc-950 font-semibold'
                    : 'text-zinc-400 hover:text-zinc-100'
                }`}
              >
                {group.index}. {group.title.split(' ')[0]}
              </button>
            ))}
          </div>
        </div>

        {/* 3-Column Domain Matrix */}
        <div
          className={`grid grid-cols-1 ${
            visibleGroups.length === 1 ? 'lg:grid-cols-1' : 'lg:grid-cols-3'
          } gap-6`}
        >
          {visibleGroups.map((group) => (
            <div
              key={group.id}
              className="bg-zinc-950/80 border border-zinc-800/85 rounded-2xl p-6 sm:p-8 flex flex-col justify-between"
            >
              <div>
                {/* Header */}
                <div className="pb-6 mb-6 border-b border-zinc-800/80">
                  <div className="text-xs font-mono text-blue-400 mb-2 tabular-nums">
                    {group.index}. Domain Focus
                  </div>
                  <h3 className="font-display text-2xl font-bold text-white tracking-tight mb-1">
                    {group.title}
                  </h3>
                  <p className="text-xs font-mono text-zinc-400 mb-3">{group.subtitle}</p>
                  <p className="text-sm text-zinc-400 leading-relaxed">
                    {group.description}
                  </p>
                </div>

                {/* Unboxed Structured Skill Specifications */}
                <div className="divide-y divide-zinc-800/70">
                  {group.skills.map((skill) => (
                    <div key={skill.name} className="py-4 first:pt-0 last:pb-0">
                      <div className="flex items-baseline justify-between gap-4 mb-1">
                        <h4 className="font-display text-base font-semibold text-zinc-100">
                          {skill.name}
                        </h4>
                        <span className="text-xs font-mono text-zinc-400 whitespace-nowrap shrink-0">
                          {skill.proficiency}
                        </span>
                      </div>
                      <p className="text-xs text-zinc-400 leading-relaxed">
                        {skill.context}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-8 pt-4 border-t border-zinc-800/80">
                <button
                  type="button"
                  onClick={() =>
                    onAskAiSkillQuestion(
                      `How has Ujjwal applied ${group.title} across his real projects?`
                    )
                  }
                  className="text-xs font-medium text-blue-400 hover:text-blue-300 transition-colors cursor-pointer"
                >
                  Ask AI how Ujjwal applies {group.title} →
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
