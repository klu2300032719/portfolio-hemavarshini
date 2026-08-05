'use client'

import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { projects } from '@/lib/constants'
import { useWorkspaceStore } from '@/lib/workspace-store'

export function ProjectsSection() {
  const [expandedProject, setExpandedProject] = useState<number | null>(null)

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  }

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="space-y-12"
    >
      {/* Header */}
      <motion.div variants={itemVariants}>
        <h1 className="text-5xl md:text-6xl font-bold text-foreground mb-4">
          Featured <span className="text-primary">Projects</span>
        </h1>
        <p className="text-lg text-text-muted">
          Showcasing real-world applications and DevOps implementations
        </p>
      </motion.div>

      {/* Projects Grid */}
      <div className="space-y-6">
        {projects.map((project) => (
          <motion.div
            key={project.id}
            variants={itemVariants}
            onClick={() => setExpandedProject(expandedProject === project.id ? null : project.id)}
            className="glass glass-elevated rounded-2xl overflow-hidden border border-primary/20 hover:border-primary/50 cursor-pointer transition-all duration-300 group"
            whileHover={{ y: -4 }}
          >
            <div className="p-8 space-y-4">
              {/* Project Header */}
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <h3 className="text-2xl md:text-3xl font-bold text-foreground">{project.title}</h3>
                  <p className="text-lg text-primary font-semibold mt-2">{project.subtitle}</p>
                </div>
                <motion.div
                  animate={{ rotate: expandedProject === project.id ? 180 : 0 }}
                  className="text-2xl text-primary"
                >
                  ↓
                </motion.div>
              </div>

              <p className="text-foreground leading-relaxed">{project.description}</p>

              {/* Technologies */}
              <div className="flex flex-wrap gap-2 mt-4">
                {project.technologies.slice(0, 5).map((tech, i) => (
                  <span
                    key={i}
                    className="px-3 py-1 text-xs font-mono bg-primary/20 text-primary rounded-full border border-primary/30"
                  >
                    {tech}
                  </span>
                ))}
                {project.technologies.length > 5 && (
                  <span className="px-3 py-1 text-xs text-text-muted">
                    +{project.technologies.length - 5} more
                  </span>
                )}
              </div>

              {/* Expanded Content */}
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{
                  opacity: expandedProject === project.id ? 1 : 0,
                  height: expandedProject === project.id ? 'auto' : 0,
                }}
                transition={{ duration: 0.3 }}
                className="mt-6 pt-6 border-t border-primary/20 space-y-6 overflow-hidden"
              >
                {/* Problem */}
                <div>
                  <h4 className="text-lg font-semibold text-primary mb-2">Problem</h4>
                  <p className="text-foreground">{project.problem}</p>
                </div>

                {/* Solution */}
                <div>
                  <h4 className="text-lg font-semibold text-primary mb-2">Solution</h4>
                  <p className="text-foreground">{project.solution}</p>
                </div>

                {/* Features */}
                <div>
                  <h4 className="text-lg font-semibold text-primary mb-3">Key Features</h4>
                  <ul className="space-y-2">
                    {project.features.map((feature, i) => (
                      <li key={i} className="flex gap-3 text-foreground">
                        <span className="text-primary">✓</span>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Architecture */}
                <div>
                  <h4 className="text-lg font-semibold text-primary mb-3">Architecture</h4>
                  <div className="grid grid-cols-2 gap-3">
                    {Object.entries(project.architecture).map(([key, value]) => (
                      <div key={key} className="bg-white/5 rounded p-3">
                        <p className="text-xs text-text-muted capitalize font-semibold">{key}</p>
                        <p className="text-foreground text-sm mt-1">{value}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Challenges & Learnings */}
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="text-lg font-semibold text-primary mb-3">Challenges</h4>
                    <ul className="space-y-2">
                      {project.challenges.map((challenge, i) => (
                        <li key={i} className="flex gap-2 text-foreground text-sm">
                          <span className="text-primary">•</span>
                          <span>{challenge}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold text-primary mb-3">Key Learnings</h4>
                    <ul className="space-y-2">
                      {project.learnings.map((learning, i) => (
                        <li key={i} className="flex gap-2 text-foreground text-sm">
                          <span className="text-primary">→</span>
                          <span>{learning}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* All Technologies */}
                <div>
                  <h4 className="text-lg font-semibold text-primary mb-3">Full Tech Stack</h4>
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech, i) => (
                      <span
                        key={i}
                        className="px-3 py-1 text-xs font-mono bg-primary/20 text-primary rounded-full border border-primary/30"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Projects Stats */}
      <motion.div
        variants={itemVariants}
        className="glass glass-elevated rounded-2xl p-8 border border-primary/20 mt-12"
      >
        <h3 className="text-2xl font-bold text-foreground mb-6">Project Impact</h3>
        <div className="grid md:grid-cols-3 gap-6">
          <div className="text-center">
            <p className="text-4xl font-bold text-primary">{projects.length}</p>
            <p className="text-foreground mt-2">Major Projects</p>
            <p className="text-text-muted text-sm mt-1">Production-ready implementations</p>
          </div>
          <div className="text-center">
            <p className="text-4xl font-bold text-primary">
              {projects.reduce((sum, p) => sum + p.technologies.length, 0)}
            </p>
            <p className="text-foreground mt-2">Technologies Used</p>
            <p className="text-text-muted text-sm mt-1">Diverse tech stack</p>
          </div>
          <div className="text-center">
            <p className="text-4xl font-bold text-primary">100%</p>
            <p className="text-foreground mt-2">Completion Rate</p>
            <p className="text-text-muted text-sm mt-1">All projects delivered</p>
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}
