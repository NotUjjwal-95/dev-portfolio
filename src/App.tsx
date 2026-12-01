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
import { AiAssistantDrawer } from './components/AiAssistantDrawer';
import { ProjectModal } from './components/ProjectModal';
import { ResumeModal } from './components/ResumeModal';
import { FeaturedProject } from './data/portfolioData';

export default function App() {
  const [isAiDrawerOpen, setIsAiDrawerOpen] = useState(false);
  const [queuedAiQuestion, setQueuedAiQuestion] = useState<string | null>(null);
  const [selectedProject, setSelectedProject] = useState<FeaturedProject | null>(null);
  const [isResumeModalOpen, setIsResumeModalOpen] = useState(false);

  const handleOpenAiDrawer = (initialQuestion?: string) => {
    if (initialQuestion) {
      setQueuedAiQuestion(initialQuestion);
    }
    setIsAiDrawerOpen(true);
  };

  const handleAskAiAboutProject = (project: FeaturedProject) => {
    handleOpenAiDrawer(
      `Walk me through the system architecture, key technical decisions, and stack of Ujjwal's ${project.title} project.`
    );
  };

  return (
    <div className="min-h-screen bg-[#050505] text-zinc-100 flex flex-col selection:bg-blue-600 selection:text-white">
      {/* Top Bar Contract Navigation */}
      <Navbar onOpenAiDrawer={handleOpenAiDrawer} />

      {/* Main Content */}
      <main className="flex-1">
        <HeroSection
          onOpenAiDrawer={handleOpenAiDrawer}
          onOpenResumeModal={() => setIsResumeModalOpen(true)}
        />

        <ProjectsGrid
          onSelectProject={(project) => setSelectedProject(project)}
          onAskAiAboutProject={handleAskAiAboutProject}
        />

        <ArchitectureShowcase
          onSelectProject={(project) => setSelectedProject(project)}
        />

        <SkillsMatrix
          onAskAiSkillQuestion={(question) => handleOpenAiDrawer(question)}
        />
      </main>

      {/* Contact Footer */}
      <ContactFooter onOpenAiDrawer={handleOpenAiDrawer} />

      {/* Fullscreen Lightbox & Architecture Deep-Dive Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onAskAiAboutProject={handleAskAiAboutProject}
      />

      {/* Interactive Resume Viewer & Download Modal */}
      <ResumeModal
        isOpen={isResumeModalOpen}
        onClose={() => setIsResumeModalOpen(false)}
      />

      {/* Floating AI Assistant Widget & Slide-Over Drawer */}
      <AiAssistantDrawer
        isOpen={isAiDrawerOpen}
        onOpen={() => setIsAiDrawerOpen(true)}
        onClose={() => setIsAiDrawerOpen(false)}
        queuedQuestion={queuedAiQuestion}
        onClearQueuedQuestion={() => setQueuedAiQuestion(null)}
      />
    </div>
  );
}
