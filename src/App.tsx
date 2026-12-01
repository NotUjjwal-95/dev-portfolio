/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ProjectsGrid } from './components/ProjectsGrid';
import { ArchitectureShowcase } from './components/ArchitectureShowcase';
import { SkillsMatrix } from './components/SkillsMatrix';
import { ContactFooter } from './components/ContactFooter';
import { ProjectModal } from './components/ProjectModal';
import { ResumeModal } from './components/ResumeModal';
import { FeaturedProject } from './data/portfolioData';

export default function App() {
  const [selectedProject, setSelectedProject] = useState<FeaturedProject | null>(null);
  const [isResumeModalOpen, setIsResumeModalOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#09090b] text-zinc-100 flex flex-col selection:bg-zinc-200 selection:text-zinc-950">
      {/* Compact Sticky Top Navbar */}
      <Navbar onOpenResumeModal={() => setIsResumeModalOpen(true)} />

      {/* Main Content */}
      <main className="flex-1">
        <HeroSection onOpenResumeModal={() => setIsResumeModalOpen(true)} />

        <ProjectsGrid onSelectProject={(project) => setSelectedProject(project)} />

        <ArchitectureShowcase onSelectProject={(project) => setSelectedProject(project)} />

        <SkillsMatrix />
      </main>

      {/* Contact Footer */}
      <ContactFooter onOpenResumeModal={() => setIsResumeModalOpen(true)} />

      {/* Deep-Dive Architecture Specs Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />

      {/* Interactive Resume Viewer & Download Modal */}
      <ResumeModal
        isOpen={isResumeModalOpen}
        onClose={() => setIsResumeModalOpen(false)}
      />
    </div>
  );
}
