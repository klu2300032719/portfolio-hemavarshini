'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { achievements } from '@/lib/constants'

const categoryIcons: Record<string, string> = {
  Certification: '🏆',
  Competition: '🥇',
  Course: '📚',
  Award: '⭐',
  'Academic Honor': '🎓',
}

export function AchievementsSection() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.1 },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  }

  const groupedAchievements = achievements.reduce(
    (acc, achievement) => {
      const category = achievement.category
      if (!acc[category]) acc[category] = []
      acc[category].push(achievement)
      return acc
    },
    {} as Record<string, typeof achievements>
  )

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="space-y-12"
    >
      <motion.div variants={itemVariants}>
        <h1 className="text-5xl md:text-6xl font-bold text-foreground mb-4">
          Achievements & <span className="text-primary">Awards</span>
        </h1>
        <p className="text-lg text-text-muted">Recognition of excellence and accomplishments</p>
      </motion.div>

      {/* Statistics */}
      <motion.div
        variants={itemVariants}
        className="grid md:grid-cols-3 gap-6"
      >
        {[
          { label: 'Total Achievements', value: achievements.length },
          { label: 'Certifications', value: achievements.filter(a => a.category === 'Certification').length },
          { label: 'Awards & Recognition', value: achievements.filter(a => a.category === 'Award').length },
        ].map((stat, i) => (
          <div key={i} className="glass glass-elevated rounded-xl p-6 border border-primary/20 text-center">
            <p className="text-4xl font-bold text-primary">{stat.value}</p>
            <p className="text-foreground mt-2 font-semibold">{stat.label}</p>
          </div>
        ))}
      </motion.div>

      {/* Achievements by Category */}
      <div className="space-y-12">
        {Object.entries(groupedAchievements).map(([category, items], categoryIndex) => (
          <motion.div key={category} variants={itemVariants}>
            <h2 className="text-2xl font-bold text-foreground mb-6">
              <span className="text-2xl mr-3">{categoryIcons[category] || '⭐'}</span>
              {category}
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              {items.map((achievement, i) => (
                <motion.div
                  key={achievement.id}
                  variants={itemVariants}
                  className="glass glass-elevated rounded-xl p-6 border border-primary/20 hover:border-primary/50 transition-all duration-300 group"
                  whileHover={{ y: -4, boxShadow: '0 20px 40px rgba(16, 185, 129, 0.2)' }}
                >
                  <div className="flex items-start gap-4 mb-3">
                    <span className="text-3xl">{categoryIcons[category] || '⭐'}</span>
                    <div className="flex-1">
                      <h3 className="text-lg font-bold text-foreground">{achievement.title}</h3>
                      <p className="text-sm text-primary font-semibold mt-1">{achievement.date}</p>
                    </div>
                  </div>
                  <p className="text-foreground text-sm leading-relaxed">{achievement.description}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        ))}
      </div>

      {/* Achievements Showcase */}
      <motion.div
        variants={itemVariants}
        className="glass glass-elevated rounded-2xl p-8 border border-primary/20 mt-12"
      >
        <h3 className="text-2xl font-bold text-foreground mb-8">Notable Milestones</h3>
        <div className="space-y-4">
          {[
            {
              icon: '🏆',
              title: 'AWS Certified Professional',
              description: 'Earned AWS Cloud Practitioner and Developer Associate certifications'
            },
            {
              icon: '🥇',
              title: 'Final Round Qualifier',
              description: 'Advanced to Final Round in prestigious Purplle Tech Challenge 2026'
            },
            {
              icon: '⭐',
              title: 'State-Level Recognition',
              description: 'Received Rajya Puraskar Award for leadership and community service'
            },
            {
              icon: '📚',
              title: 'Continuous Learner',
              description: 'NPTEL Certified in Java Programming and Azure Fundamentals'
            },
          ].map((milestone, i) => (
            <motion.div
              key={i}
              className="flex gap-4 items-start p-4 rounded-lg bg-white/5 border border-primary/20 hover:border-primary/50 transition-colors"
              whileHover={{ x: 4 }}
            >
              <span className="text-2xl flex-shrink-0">{milestone.icon}</span>
              <div>
                <h4 className="font-bold text-foreground">{milestone.title}</h4>
                <p className="text-text-muted text-sm mt-1">{milestone.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </motion.div>
  )
}
