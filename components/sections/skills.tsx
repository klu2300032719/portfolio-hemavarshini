'use client'

import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { skills } from '@/lib/constants'
import { useWorkspaceStore } from '@/lib/workspace-store'

export function SkillsSection() {
  const [selectedSkill, setSelectedSkill] = useState<number | null>(null)
  const hoveredItem = useWorkspaceStore((state) => state.hoveredItem)
  const setHoveredItem = useWorkspaceStore((state) => state.setHoveredItem)

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  }

  // Generate orbital positions
  const getOrbitalPosition = (index: number, total: number, radius: number = 200) => {
    const angle = (index / total) * Math.PI * 2
    const x = Math.cos(angle) * radius
    const y = Math.sin(angle) * radius
    return { x, y }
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
          Technology <span className="text-primary">Stack</span>
        </h1>
        <p className="text-lg text-text-muted">
          A comprehensive overview of technologies and expertise
        </p>
      </motion.div>

      {/* Skills Grid */}
      <div className="space-y-12">
        {skills.map((skillGroup, groupIndex) => (
          <motion.div
            key={skillGroup.id}
            variants={itemVariants}
            className="space-y-6"
          >
            <h2 className="text-2xl font-bold text-foreground">{skillGroup.category}</h2>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {skillGroup.items.map((item, itemIndex) => (
                <motion.div
                  key={`${skillGroup.id}-${itemIndex}`}
                  onMouseEnter={() => setHoveredItem(`${skillGroup.id}-${itemIndex}`)}
                  onMouseLeave={() => setHoveredItem(null)}
                  onClick={() => setSelectedSkill(selectedSkill === itemIndex ? null : itemIndex)}
                  className={`glass rounded-lg p-4 text-center cursor-pointer transition-all duration-300 border ${
                    hoveredItem === `${skillGroup.id}-${itemIndex}`
                      ? 'glass-elevated border-primary/50 glow-emerald'
                      : 'border-primary/10 hover:border-primary/30'
                  }`}
                  whileHover={{
                    scale: 1.08,
                    y: -8,
                  }}
                  whileTap={{ scale: 0.95 }}
                >
                  <p className="text-foreground font-semibold text-sm md:text-base">{item}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        ))}
      </div>

      {/* Skills Summary */}
      <motion.div
        variants={itemVariants}
        className="glass glass-elevated rounded-2xl p-8 border border-primary/20 mt-12"
      >
        <h3 className="text-2xl font-bold text-foreground mb-6">Key Expertise Areas</h3>
        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <h4 className="text-lg font-semibold text-primary mb-3">Backend & Databases</h4>
            <p className="text-foreground leading-relaxed">
              Proficient in building scalable backend systems with Spring Boot, Node.js, and
              designing efficient databases with PostgreSQL, MySQL, and Cassandra.
            </p>
          </div>
          <div>
            <h4 className="text-lg font-semibold text-primary mb-3">Cloud & DevOps</h4>
            <p className="text-foreground leading-relaxed">
              Expertise in AWS, Azure, Docker, Kubernetes, and CI/CD pipelines for automated,
              scalable deployments and infrastructure management.
            </p>
          </div>
          <div>
            <h4 className="text-lg font-semibold text-primary mb-3">Frontend Development</h4>
            <p className="text-foreground leading-relaxed">
              Building modern, responsive web applications with React.js, Next.js, and Tailwind CSS,
              with focus on performance and user experience.
            </p>
          </div>
          <div>
            <h4 className="text-lg font-semibold text-primary mb-3">System Design</h4>
            <p className="text-foreground leading-relaxed">
              Strong foundation in data structures, algorithms, and software design patterns for
              building robust and efficient systems.
            </p>
          </div>
        </div>
      </motion.div>

     
    </motion.div>
  )
}
