'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { experience } from '@/lib/constants'

export function ExperienceSection() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15, delayChildren: 0.1 },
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
      <motion.div variants={itemVariants}>
        <h1 className="text-5xl md:text-6xl font-bold text-foreground mb-4">
          Professional <span className="text-primary">Experience</span>
        </h1>
        <p className="text-lg text-text-muted">Real-world engineering projects and growth</p>
      </motion.div>

      <div className="space-y-6 relative">
        {/* Timeline line */}
        <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary to-primary/20 md:ml-[-1px]" />

        {experience.map((exp, index) => (
          <motion.div
            key={exp.id}
            variants={itemVariants}
            className={`relative pl-20 md:pl-0 md:${index % 2 === 0 ? 'pr-1/2 pr-12' : 'pl-1/2 pl-12'}`}
          >
            {/* Timeline dot */}
            <motion.div
              className="absolute left-0 top-0 w-8 h-8 rounded-full bg-primary border-4 border-background flex items-center justify-center md:left-1/2 md:ml-[-16px]"
              whileHover={{ scale: 1.2 }}
            >
              <div className="w-2 h-2 rounded-full bg-background" />
            </motion.div>

            {/* Content */}
            <motion.div
              className="glass glass-elevated rounded-xl p-6 border border-primary/20 hover:border-primary/50 transition-all duration-300"
              whileHover={{ y: -4 }}
            >
              <div className="flex items-start justify-between mb-3">
                <div>
                  <h3 className="text-xl font-bold text-foreground">{exp.title}</h3>
                  <p className="text-primary font-semibold text-sm mt-1">{exp.company}</p>
                </div>
                <span className="text-xs font-mono bg-primary/20 text-primary px-3 py-1 rounded-full">
                  {exp.duration}
                </span>
              </div>

              <p className="text-text-muted text-sm mb-4 italic">{exp.status}</p>

              <ul className="space-y-2 mb-4">
                {exp.details.map((detail, i) => (
                  <li key={i} className="text-foreground text-sm flex gap-3">
                    <span className="text-primary flex-shrink-0">→</span>
                    <span>{detail}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-2 pt-4 border-t border-primary/10">
                {exp.technologies.map((tech, i) => (
                  <span
                    key={i}
                    className="text-xs px-2 py-1 bg-primary/10 text-primary rounded font-mono"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </motion.div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  )
}
