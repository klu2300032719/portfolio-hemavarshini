'use client'

import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { certifications } from '@/lib/constants'

export function ResumeSection() {
  const [isDownloading, setIsDownloading] = useState(false)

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

  const handleDownloadResume = async () => {
    setIsDownloading(true)
    try {
      const link = document.createElement('a')
      link.href = '/Hema_Varshini_Resume.pdf'
      link.download = 'Hema_Varshini_Resume.pdf'
      link.setAttribute('target', '_blank')
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
    } catch (error) {
      console.error('Download failed:', error)
    } finally {
      setIsDownloading(false)
    }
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
          Resume & <span className="text-primary">Certifications</span>
        </h1>
        <p className="text-lg text-text-muted">Professional credentials and achievements</p>
      </motion.div>

      {/* Download Resume Button - Prominently Displayed */}
      <motion.div variants={itemVariants}>
        <button
          onClick={handleDownloadResume}
          disabled={isDownloading}
          className="w-full py-6 px-8 glass-elevated rounded-2xl border-2 border-primary text-foreground font-bold text-lg md:text-2xl hover:glow-emerald-lg transition-all duration-300 disabled:opacity-50 cursor-pointer group"
        >
          <motion.div
            className="flex items-center justify-center gap-4"
            animate={{ scale: isDownloading ? 0.98 : 1 }}
          >
            <span className="text-3xl group-hover:scale-125 transition-transform duration-300">
              ⬇️
            </span>
            <div className="text-left">
              <p className="text-primary">Download Full Resume</p>
              <p className="text-sm text-text-muted font-normal">
                PDF • {isDownloading ? 'Downloading...' : 'Ready'}
              </p>
            </div>
          </motion.div>
        </button>
      </motion.div>

      {/* Certifications */}
      <motion.div variants={itemVariants}>
        <h2 className="text-3xl font-bold text-foreground mb-8">Certifications</h2>
        <div className="grid md:grid-cols-2 gap-6">
          {certifications.map((cert, i) => (
            <motion.div
              key={i}
              whileHover={{ y: -4 }}
              className="glass glass-elevated rounded-xl p-6 border border-primary/20 hover:border-primary/50 transition-colors duration-300"
            >
              <div className="flex items-start justify-between mb-3">
                <h3 className="font-bold text-foreground flex-1">{cert.name}</h3>
                <span className="text-2xl">{cert.issuer === 'Amazon Web Services' ? '🏆' : '📜'}</span>
              </div>
              <p className="text-primary text-sm font-semibold mb-2">{cert.issuer}</p>
              <p className="text-text-muted text-sm mb-3">{cert.date}</p>
              <p className="text-xs font-mono text-primary/70 bg-primary/10 rounded px-2 py-1 inline-block">
                {cert.credentialId}
              </p>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Resume Summary */}
      <motion.div
        variants={itemVariants}
        className="glass glass-elevated rounded-2xl p-8 border border-primary/20"
      >
        <h2 className="text-2xl font-bold text-foreground mb-6">Resume Highlights</h2>
        <div className="grid md:grid-cols-2 gap-8">
          <div>
            <h3 className="text-lg font-bold text-primary mb-3">Education</h3>
            <ul className="space-y-2 text-foreground">
              <li className="flex gap-2">
                <span className="text-primary">→</span>
                <span>B.Tech Computer Science from KL University (CGPA: 9.61/10)</span>
              </li>
              <li className="flex gap-2">
                <span className="text-primary">→</span>
                <span>Class XII - 96.6% from NRI Junior College</span>
              </li>
              <li className="flex gap-2">
                <span className="text-primary">→</span>
                <span>Class X - 95% from Bharath Senior Secondary School</span>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-bold text-primary mb-3">Key Achievements</h3>
            <ul className="space-y-2 text-foreground">
              <li className="flex gap-2">
                <span className="text-primary">✓</span>
                <span>Advanced to Final Round - Purplle Tech Challenge 2026</span>
              </li>
              <li className="flex gap-2">
                <span className="text-primary">✓</span>
                <span>AWS Cloud Practitioner & Developer Associate Certified</span>
              </li>
              <li className="flex gap-2">
                <span className="text-primary">✓</span>
                <span>Rajya Puraskar Award for leadership & community service</span>
              </li>
            </ul>
          </div>
        </div>
      </motion.div>

      {/* Document Info */}
      <motion.div variants={itemVariants} className="text-center text-text-muted">
        <p className="text-sm">Last Updated: 2026</p>
        <p className="text-xs mt-2">All information verified and current</p>
      </motion.div>
    </motion.div>
  )
}
