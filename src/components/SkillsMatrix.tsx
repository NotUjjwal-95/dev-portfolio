import React, { useState } from 'react';
import { SKILL_MATRIX } from '../data/portfolioData';

export const SkillsMatrix: React.FC = () => {
  const [selectedDomain, setSelectedDomain] = useState<string>('all');

  const visibleGroups =
    selectedDomain === 'all'
      ? SKILL_MATRIX
      : SKILL_MATRIX.filter((group) => group.id === selectedDomain);

  return (
    <section id="skills" className="py-16 md:py-24 border-b border-[#27272a]">
      <div className="max-w-[1200px] mx-auto px-6">
        {/* Section Header + Interactive Filter Controls */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <div className="text-xs font-mono text-zinc-400 mb-2">
              <span>Technical Stack</span>
              <span aria-hidden="true"> · </span>
              <span>AI/ML · Full-Stack · Embedded Systems</span>
            </div>
            <h2
              className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-zinc-100"
              style={{ textWrap: 'balance' }}
            >
              Skills &amp; Competency Matrix
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter skills matrix by domain"
            className="flex flex-wrap items-center gap-1 p-1 bg-zinc-900/80 border border-[#27272a] rounded-lg self-start md:self-auto"
          >
            <button
              type="button"
              role="tab"
              aria-selected={selectedDomain === 'all'}
              onClick={() => setSelectedDomain('all')}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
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
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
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

        {/* 3-Column Bento Skills Matrix */}
        <div
          className={`grid grid-cols-1 ${
            visibleGroups.length === 1 ? 'lg:grid-cols-1' : 'lg:grid-cols-3'
          } gap-6`}
        >
          {visibleGroups.map((group) => (
            <div
              key={group.id}
              className="bg-[#09090b] border border-[#27272a] rounded-xl p-6 sm:p-7 flex flex-col justify-between"
            >
              <div>
                <div className="pb-5 mb-5 border-b border-[#27272a]">
                  <div className="text-xs font-mono text-zinc-500 mb-1.5 tabular-nums">
                    DOMAIN {group.index}
                  </div>
                  <h3 className="font-display text-xl font-bold text-zinc-100 tracking-tight mb-1">
                    {group.title}
                  </h3>
                  <p className="text-xs font-mono text-zinc-400 mb-2.5">{group.subtitle}</p>
                  <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
                    {group.description}
                  </p>
                </div>

                {/* Unboxed Structured Skill Specifications */}
                <div className="divide-y divide-[#27272a]">
                  {group.skills.map((skill) => (
                    <div key={skill.name} className="py-3.5 first:pt-0 last:pb-0">
                      <div className="flex items-baseline justify-between gap-4 mb-1">
                        <h4 className="font-display text-sm font-semibold text-zinc-100">
                          {skill.name}
                        </h4>
                        <span className="text-[11px] font-mono text-zinc-400 whitespace-nowrap shrink-0">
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
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
