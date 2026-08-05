'use client'

import React, { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import gsap from 'gsap'
import { ParticleField } from './particle-field'
import { useWorkspaceStore } from '@/lib/workspace-store'

interface OpeningSequenceProps {
  onEnterWorkspace: () => void
}

export function OpeningSequence({
  onEnterWorkspace,
}: OpeningSequenceProps) {
  const setHasEnteredWorkspace = useWorkspaceStore(
    (state) => state.setHasEnteredWorkspace
  )

  const [showButton, setShowButton] = useState(false)

  useEffect(() => {
    const tl = gsap.timeline({
      defaults: {
        ease: 'power2.inOut',
      },
      onComplete: () => {
        setShowButton(true)
      },
    })

    // Text 1
    tl.to('.opening-text-1', {
      opacity: 1,
      duration: 1,
    })
      .to('.opening-text-1', {
        opacity: 0,
        duration: 0.8,
        delay: 1.5,
      })

      // Text 2
      .to('.opening-text-2', {
        opacity: 1,
        duration: 1,
      })
      .to('.opening-text-2', {
        opacity: 0,
        duration: 0.8,
        delay: 1.5,
      })

      // Text 3
      .to('.opening-text-3', {
        opacity: 1,
        duration: 1,
      })
  }, [])

  const handleEnterWorkspace = () => {
    gsap.to('.opening-overlay', {
      opacity: 0,
      duration: 1,
      ease: 'power2.inOut',
      onComplete: () => {
        setHasEnteredWorkspace(true)
        onEnterWorkspace()
      },
    })
  }

  return (
    <div className="fixed inset-0 z-50 bg-background overflow-hidden">
      <ParticleField />

      <div className="opening-overlay absolute inset-0 flex items-center justify-center backdrop-blur-sm">

        {/* Top Line */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 2 }}
          className="absolute top-1/4 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary to-transparent opacity-30"
        />

        {/* Bottom Line */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 2, delay: 0.5 }}
          className="absolute bottom-1/4 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary to-transparent opacity-30"
        />

        {/* Text Container */}
        <div className="relative w-full h-full flex items-center justify-center">

          {/* Text 1 */}
          <div className="opening-text-1 absolute inset-0 flex items-center justify-center opacity-0">
            <p className="text-3xl md:text-4xl font-light tracking-[0.25em] text-foreground">
              Initializing Developer Workspace...
            </p>
          </div>

          {/* Text 2 */}
          <div className="opening-text-2 absolute inset-0 flex items-center justify-center opacity-0">
            <p className="text-3xl md:text-4xl font-light tracking-[0.25em] text-foreground">
              Welcome, Recruiter.
            </p>
          </div>

          {/* Text 3 */}
          <div className="opening-text-3 absolute inset-0 flex items-center justify-center opacity-0">
            <p className="text-4xl md:text-5xl font-light tracking-[0.2em] text-foreground">
              Loading{' '}
              <span className="text-primary font-medium">
                Hema Varshini
              </span>
              ...
            </p>
          </div>
        </div>

        {/* Button */}
        {showButton && (
          <motion.button
            initial={{
              opacity: 0,
              y: 30,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: 0.8,
            }}
            onClick={handleEnterWorkspace}
            className="absolute bottom-20 px-8 py-4 rounded-xl glass border border-primary/30 hover:border-primary transition-all duration-300 hover:scale-105 glow-emerald"
          >
            <span className="flex items-center gap-3 text-lg font-semibold">
              Enter Workspace
              <span>→</span>
            </span>
          </motion.button>
        )}
      </div>
    </div>
  )
}