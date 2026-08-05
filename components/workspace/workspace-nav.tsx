'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { useWorkspaceStore } from '@/lib/workspace-store'
import { navigationItems, profileData } from '@/lib/constants'
import Image from 'next/image'

export function WorkspaceNav() {
  const currentSection = useWorkspaceStore((state) => state.currentSection)
  const setCurrentSection = useWorkspaceStore((state) => state.setCurrentSection)

  const containerVariants = {
    hidden: { opacity: 0, x: -50 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.3,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: { opacity: 1, x: 0 },
  }

  return (
    <motion.aside
      initial="hidden"
      animate="visible"
      variants={containerVariants}
      className="hidden lg:flex lg:w-80 flex-col border-r border-border bg-background/50 backdrop-blur-xl p-8 overflow-y-auto"
    >
      {/* Profile Card */}
      <motion.div
        variants={itemVariants}
        className="glass glass-elevated rounded-2xl p-6 mb-8 text-center"
      >
        <div className="relative mb-4 mx-auto w-24 h-24 rounded-full overflow-hidden border-2 border-primary">
          <Image
            src="/hemavarshini.png"
            alt="Hema Varshini"
            fill
            className="object-cover"
            priority
          />
        </div>
        <h2 className="text-xl font-bold text-foreground mb-1">{profileData.name}</h2>
        <p className="text-sm text-text-muted mb-4">{profileData.title}</p>
        <div className="flex items-center justify-center gap-2 text-xs text-text-muted">
          <span>📍</span>
          <span>{profileData.location}</span>
        </div>
      </motion.div>

      {/* Navigation Items */}
      <motion.nav variants={itemVariants} className="space-y-3 flex-1">
        {navigationItems.map((item) => (
          <motion.button
            key={item.id}
            onClick={() => setCurrentSection(item.section as any)}
            className={`w-full px-4 py-3 rounded-lg transition-all duration-300 text-left flex items-center gap-3 font-medium text-sm ${
              currentSection === item.section
                ? 'glass-elevated text-primary border border-primary/30 shadow-lg shadow-primary/20'
                : 'glass hover:glass-elevated text-foreground hover:text-primary border border-transparent'
            }`}
            whileHover={{ x: 4 }}
            whileTap={{ scale: 0.98 }}
          >
            <span className="text-lg">{item.icon}</span>
            <span>{item.label}</span>
          </motion.button>
        ))}
      </motion.nav>

      {/* Footer */}
      <motion.div variants={itemVariants} className="mt-8 pt-6 border-t border-border space-y-2">
        <p className="text-xs text-text-muted text-center">Built with</p>
        <p className="text-xs text-center text-text-muted">React • Next.js • Three.js</p>
        <p className="text-xs text-center text-primary font-mono mt-3">v1.0</p>
      </motion.div>
    </motion.aside>
  )
}
