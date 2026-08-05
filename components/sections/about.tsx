'use client'

import React from 'react'
import { motion } from 'framer-motion'
import Image from 'next/image'
import { profileData, education } from '@/lib/constants'

export function AboutSection() {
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
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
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
          About <span className="text-primary">Me</span>
        </h1>
        <p className="text-lg text-text-muted">Get to know the engineer behind the code</p>
      </motion.div>

      {/* Profile Section */}
<motion.div
  variants={itemVariants}
  className="grid lg:grid-cols-[420px_1fr] gap-12 items-center"
>
  {/* Image */}
  <motion.div
    variants={itemVariants}
    whileHover={{ scale: 1.02 }}
    className="relative h-[520px] rounded-3xl overflow-hidden glass glass-elevated border border-primary/20 shadow-2xl"
  >
    <Image
      src="/hemavarshini.png"
      alt={profileData.name}
      fill
      priority
      className="object-contain object-top p-4 transition-transform duration-500 hover:scale-105"
    />

    <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />
  </motion.div>

  {/* Content */}
  <motion.div variants={itemVariants} className="space-y-8">
    <div>
      <h2 className="text-5xl font-bold text-white">
        {profileData.name}
      </h2>

      <p className="mt-3 text-2xl text-primary font-semibold">
        {profileData.title}
      </p>

      <p className="mt-6 text-lg leading-9 text-gray-300">
        {profileData.summary}
      </p>
    </div>

    {/* Stats */}
    <div className="grid grid-cols-3 gap-6 pt-8 border-t border-primary/20">
      {[
        { value: '4+', label: 'Years Learning' },
        { value: '9.61', label: 'CGPA' },
        { value: '10+', label: 'Projects' },
      ].map((stat) => (
        <div
          key={stat.label}
          className="glass rounded-xl p-5 text-center border border-primary/10"
        >
          <h3 className="text-4xl font-bold text-primary">
            {stat.value}
          </h3>

          <p className="mt-2 text-sm text-text-muted">
            {stat.label}
          </p>
        </div>
      ))}
    </div>
  </motion.div>
</motion.div>

      {/* Education Timeline */}
      <motion.div variants={itemVariants}>
        <h2 className="text-3xl font-bold text-foreground mb-8">Education</h2>
        <div className="space-y-6">
          {education.map((edu, index) => (
            <motion.div
              key={edu.id}
              variants={itemVariants}
              className="glass glass-elevated rounded-lg p-6 border border-primary/10 hover:border-primary/30 transition-colors duration-300"
              whileHover={{ y: -4 }}
            >
              <div className="flex items-start justify-between mb-2">
                <div>
                  <h3 className="text-xl font-bold text-foreground">{edu.institution}</h3>
                  <p className="text-primary font-semibold mt-1">{edu.degree}</p>
                </div>
                <span className="text-sm text-text-muted bg-primary/10 px-3 py-1 rounded-full">
                  {edu.duration}
                </span>
              </div>
              <p className="text-text-muted">{edu.details}</p>
              <div className="mt-3 flex gap-4">
                {edu.cgpa && <span className="text-sm text-primary font-mono">CGPA: {edu.cgpa}</span>}
                {edu.marks && <span className="text-sm text-primary font-mono">Score: {edu.marks}</span>}
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Interests */}
      <motion.div variants={itemVariants}>
        <h2 className="text-3xl font-bold text-foreground mb-6">Interests</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {[
            'Full-Stack Development',
            'DevOps & Cloud',
            'Software Architecture',
            'Open Source',
            'Competitive Programming',
            'AI & Machine Learning',
          ].map((interest, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.05, boxShadow: '0 0 20px rgba(16, 185, 129, 0.3)' }}
              className="glass rounded-lg p-4 text-center text-foreground font-medium border border-primary/20 cursor-pointer transition-colors duration-300 hover:border-primary/50"
            >
              {interest}
            </motion.div>
          ))}
        </div>
      </motion.div>
    </motion.div>
  )
}
