'use client'

import React from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useWorkspaceStore } from '@/lib/workspace-store'
import { AboutSection } from '../sections/about'
import { SkillsSection } from '../sections/skills'
import { ProjectsSection } from '../sections/projects'
import { ExperienceSection } from '../sections/experience'
import { ResumeSection } from '../sections/resume'
import { AchievementsSection } from '../sections/achievements'
import { ContactSection } from '../sections/contact'

export function WorkspaceContent() {
  const currentSection = useWorkspaceStore((state) => state.currentSection)

  const sectionVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: 'easeOut',
      },
    },
    exit: {
      opacity: 0,
      y: -20,
      transition: {
        duration: 0.3,
        ease: 'easeIn',
      },
    },
  }

  const renderSection = () => {
    switch (currentSection) {
      case 'about':
        return <AboutSection />
      case 'skills':
        return <SkillsSection />
      case 'projects':
        return <ProjectsSection />
      case 'experience':
        return <ExperienceSection />
      case 'resume':
        return <ResumeSection />
      case 'achievements':
        return <AchievementsSection />
      case 'contact':
        return <ContactSection />
      default:
        return <AboutSection />
    }
  }

  return (
    <main className="flex-1 overflow-hidden flex flex-col">
      <AnimatePresence mode="wait">
        <motion.div
          key={currentSection}
          initial="hidden"
          animate="visible"
          exit="exit"
          variants={sectionVariants}
          className="flex-1 overflow-y-auto"
        >
          <div className="p-8 md:p-12 lg:p-16 max-w-6xl mx-auto">
            {renderSection()}
          </div>
        </motion.div>
      </AnimatePresence>
    </main>
  )
}
