'use client'

import React, { useState } from 'react'
import { motion } from 'framer-motion'
import emailjs from '@emailjs/browser'
import { profileData, socialLinks } from '@/lib/constants'

export function ContactSection() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle')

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

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    setSubmitStatus('idle')

    try {
      await emailjs.send(
        'service_ol337hb',
        'template_ewn7urf',
        {
          name: formData.name,
          email: formData.email,
          subject: formData.subject,
          message: formData.message,
        },
        '-K5KNyO03JW-1xJEP'
      )

      setSubmitStatus('success')
      setFormData({
        name: '',
        email: '',
        subject: '',
        message: '',
      })
    } catch (error: any) {
      console.error('Full EmailJS Error:', error)
      console.error('Status:', error?.status)
      console.error('Text:', error?.text)
      alert(`Email Error: ${error?.status} - ${error?.text}`)
      setSubmitStatus('error')
    }

    setIsSubmitting(false)

    setTimeout(() => {
      setSubmitStatus('idle')
    }, 3000)
  }

  const quickActions = [
    {
      label: 'Copy Email',
      icon: '📋',
      action: () => {
        navigator.clipboard.writeText(profileData.email)
        setSubmitStatus('success')
        setTimeout(() => setSubmitStatus('idle'), 2000)
      },
    },
    {
      label: 'Open Gmail',
      icon: '✉️',
      action: () => {
        window.open(`https://mail.google.com/mail/?view=cm&to=${profileData.email}`, '_blank')
      },
    },
    {
      label: 'LinkedIn',
      icon: '💼',
      action: () => {
        window.open(profileData.linkedin, '_blank')
      },
    },
    {
      label: 'GitHub',
      icon: '🐙',
      action: () => {
        window.open(profileData.github, '_blank')
      },
    },
    {
      label: 'Download Resume',
      icon: '📄',
      action: () => {
        const link = document.createElement('a')
        link.href = '/Hema_Varshini_Resume.pdf'
        link.download = '/Hema_Varshini_Resume'
        document.body.appendChild(link)
        link.click()
        document.body.removeChild(link)
      },
    },
  ]

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="space-y-12"
    >
      <motion.div variants={itemVariants}>
        <h1 className="text-5xl md:text-6xl font-bold text-foreground mb-4">
          Get In <span className="text-primary">Touch</span>
        </h1>
        <p className="text-lg text-text-muted">Let&apos;s connect and explore opportunities</p>
      </motion.div>

      {/* Quick Action Buttons */}
      <motion.div variants={itemVariants}>
        <h2 className="text-2xl font-bold text-foreground mb-6">Quick Actions</h2>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
          {quickActions.map((action, i) => (
            <motion.button
              key={i}
              onClick={action.action}
              whileHover={{ y: -4, scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="glass glass-elevated rounded-xl p-4 border border-primary/20 hover:border-primary/50 hover:glow-emerald transition-all duration-300 text-center cursor-pointer group flex flex-col items-center gap-2"
            >
              <p className="text-2xl group-hover:scale-125 transition-transform duration-300">
                {action.icon}
              </p>
              <p className="text-xs md:text-sm font-semibold text-foreground whitespace-nowrap">
                {action.label}
              </p>
            </motion.button>
          ))}
        </div>
      </motion.div>

      {/* Social Links */}
      <motion.div
        variants={itemVariants}
        className="grid grid-cols-1 md:grid-cols-3 gap-6"
      >
        {[
          {
            icon: '💼',
            label: 'LinkedIn',
            value: profileData.linkedin,
            action: () => window.open(profileData.linkedin, '_blank'),
          },
          {
            icon: '🐙',
            label: 'GitHub',
            value: profileData.github,
            action: () => window.open(profileData.github, '_blank'),
          },
          {
            icon: '✉️',
            label: 'Email',
            value: profileData.email,
            action: () => (window.location.href = `mailto:${profileData.email}`),
          },
        ].map((link, i) => (
          <motion.button
            key={i}
            onClick={link.action}
            whileHover={{ y: -8, scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="glass glass-elevated rounded-2xl p-6 border border-primary/20 hover:border-primary/50 hover:glow-emerald transition-all duration-300 text-center cursor-pointer group"
          >
            <p className="text-4xl mb-3">{link.icon}</p>
            <h3 className="text-lg font-bold text-foreground">{link.label}</h3>
            <p className="text-sm text-primary font-mono mt-2 group-hover:text-primary/80 transition-colors break-all">
              {link.value}
            </p>
          </motion.button>
        ))}
      </motion.div>

      {/* Contact Form */}
      <motion.div variants={itemVariants}>
        <h2 className="text-3xl font-bold text-foreground mb-8">Send a Message</h2>
        <form onSubmit={handleSubmit} className="glass glass-elevated rounded-2xl p-8 border border-primary/20 space-y-6">
          {/* Name */}
          <div>
            <label className="block text-sm font-semibold text-foreground mb-2">Name</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleInputChange}
              placeholder="Your Name"
              className="w-full px-4 py-3 bg-white/5 border border-primary/20 rounded-lg text-foreground placeholder-text-muted focus:border-primary/50 focus:outline-none transition-colors"
              required
            />
          </div>

          {/* Email */}
          <div>
            <label className="block text-sm font-semibold text-foreground mb-2">Email</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleInputChange}
              placeholder="your.email@example.com"
              className="w-full px-4 py-3 bg-white/5 border border-primary/20 rounded-lg text-foreground placeholder-text-muted focus:border-primary/50 focus:outline-none transition-colors"
              required
            />
          </div>

          {/* Subject */}
          <div>
            <label className="block text-sm font-semibold text-foreground mb-2">Subject</label>
            <input
              type="text"
              name="subject"
              value={formData.subject}
              onChange={handleInputChange}
              placeholder="Message Subject"
              className="w-full px-4 py-3 bg-white/5 border border-primary/20 rounded-lg text-foreground placeholder-text-muted focus:border-primary/50 focus:outline-none transition-colors"
              required
            />
          </div>

          {/* Message */}
          <div>
            <label className="block text-sm font-semibold text-foreground mb-2">Message</label>
            <textarea
              name="message"
              value={formData.message}
              onChange={handleInputChange}
              placeholder="Your message here..."
              rows={6}
              className="w-full px-4 py-3 bg-white/5 border border-primary/20 rounded-lg text-foreground placeholder-text-muted focus:border-primary/50 focus:outline-none transition-colors resize-none"
              required
            />
          </div>

          {/* Status Messages */}
          {submitStatus === 'success' && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="p-4 bg-primary/20 border border-primary/50 rounded-lg text-primary font-semibold text-center"
            >
              ✓ Message sent successfully!
            </motion.div>
          )}

          {submitStatus === 'error' && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="p-4 bg-destructive/20 border border-destructive/50 rounded-lg text-destructive font-semibold text-center"
            >
              ✗ Error sending message. Please try again.
            </motion.div>
          )}

          {/* Submit Button */}
          <motion.button
            type="submit"
            disabled={isSubmitting}
            whileHover={{ scale: isSubmitting ? 1 : 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="w-full py-4 px-6 bg-gradient-to-r from-primary to-emerald-500 text-background font-bold rounded-lg hover:glow-emerald-lg transition-all duration-300 disabled:opacity-50 cursor-pointer"
          >
            {isSubmitting ? 'Sending...' : 'Send Message'}
          </motion.button>
        </form>
      </motion.div>

      {/* Additional Contact Info */}
      <motion.div
        variants={itemVariants}
        className="glass glass-elevated rounded-2xl p-8 border border-primary/20"
      >
        <h3 className="text-2xl font-bold text-foreground mb-6">Other Ways to Connect</h3>
        <div className="space-y-4">
          <div className="flex items-start gap-4">
            <span className="text-2xl">📍</span>
            <div>
              <p className="font-semibold text-foreground">Location</p>
              <p className="text-text-muted">{profileData.location}</p>
            </div>
          </div>
          <div className="flex items-start gap-4">
            <span className="text-2xl">💬</span>
            <div>
              <p className="font-semibold text-foreground">Preferred Contact</p>
              <p className="text-text-muted">Email or LinkedIn for inquiries</p>
            </div>
          </div>
          <div className="flex items-start gap-4">
            <span className="text-2xl">⚡</span>
            <div>
              <p className="font-semibold text-foreground">Response Time</p>
              <p className="text-text-muted">Typically responds within 24-48 hours</p>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}