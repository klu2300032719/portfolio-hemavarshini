'use client'

import React, { useEffect, useRef } from 'react'
import gsap from 'gsap'

const PARTICLE_COUNT = 800

interface Particle {
  x: number
  y: number
  z: number
  vx: number
  vy: number
  vz: number
  size: number
  opacity: number
  targetX: number
  targetY: number
  targetZ: number
}

export function ParticleField() {
  const containerRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const particlesRef = useRef<Particle[]>([])
  const animationRef = useRef<number | null>(null)
  const startTimeRef = useRef<number | null>(null)
  const isFormingNetworkRef = useRef(false)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    // Set canvas size
    const resizeCanvas = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }
    resizeCanvas()

    // Initialize particles
    const initializeParticles = () => {
      particlesRef.current = []
      for (let i = 0; i < PARTICLE_COUNT; i++) {
        const particle: Particle = {
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          z: Math.random() * 100,
          vx: (Math.random() - 0.5) * 2,
          vy: (Math.random() - 0.5) * 2,
          vz: (Math.random() - 0.5) * 1,
          size: Math.random() * 1.5 + 0.5,
          opacity: Math.random() * 0.5 + 0.3,
          targetX: 0,
          targetY: 0,
          targetZ: 0,
        }
        particlesRef.current.push(particle)
      }
    }

    // Create neural network formation pattern
    const createNeuralPattern = () => {
      const gridSize = Math.ceil(Math.sqrt(PARTICLE_COUNT))
      const spacing = Math.min(canvas.width, canvas.height) / gridSize
      const centerX = canvas.width / 2
      const centerY = canvas.height / 2

      particlesRef.current.forEach((particle, index) => {
        const row = Math.floor(index / gridSize)
        const col = index % gridSize
        const x = centerX - (gridSize * spacing) / 2 + col * spacing
        const y = centerY - (gridSize * spacing) / 2 + row * spacing

        // Add some randomness to the nodes
        const randomRadius = Math.random() * 50
        const randomAngle = Math.random() * Math.PI * 2
        particle.targetX = x + Math.cos(randomAngle) * randomRadius
        particle.targetY = y + Math.sin(randomAngle) * randomRadius
        particle.targetZ = Math.random() * 50 - 25
      })
    }

    // Animate to network formation
    const animateToNetwork = () => {
      isFormingNetworkRef.current = true
      createNeuralPattern()

      const animation = () => {
        if (startTimeRef.current === null) {
          startTimeRef.current = Date.now()
        }

        const elapsed = Date.now() - startTimeRef.current!
        const duration = 3000 // 3 seconds
        const progress = Math.min(elapsed / duration, 1)

        // Update particles
        particlesRef.current.forEach((particle) => {
          particle.x += (particle.targetX - particle.x) * progress * 0.1
          particle.y += (particle.targetY - particle.y) * progress * 0.1
          particle.z += (particle.targetZ - particle.z) * progress * 0.1
          particle.opacity = Math.min(particle.opacity + progress * 0.01, 1)
        })

        // Draw frame
        ctx.fillStyle = 'rgba(15, 15, 15, 0.2)'
        ctx.fillRect(0, 0, canvas.width, canvas.height)

        // Draw particles
        particlesRef.current.forEach((particle) => {
          const scale = Math.max(0.5, 1 - particle.z / 100)
          const size = particle.size * scale

          ctx.fillStyle = `rgba(16, 185, 129, ${particle.opacity * scale})`
          ctx.beginPath()
          ctx.arc(particle.x, particle.y, size, 0, Math.PI * 2)
          ctx.fill()

          // Draw connections to nearby particles
          if (progress > 0.5) {
            particlesRef.current.forEach((otherParticle, idx) => {
              const dx = particle.x - otherParticle.x
              const dy = particle.y - otherParticle.y
              const dist = Math.sqrt(dx * dx + dy * dy)

              if (dist < 100 && idx > particlesRef.current.indexOf(particle)) {
                ctx.strokeStyle = `rgba(16, 185, 129, ${(0.2 * particle.opacity) / (dist / 100)})`
                ctx.lineWidth = 0.5
                ctx.beginPath()
                ctx.moveTo(particle.x, particle.y)
                ctx.lineTo(otherParticle.x, otherParticle.y)
                ctx.stroke()
              }
            })
          }
        })

        if (progress < 1) {
          animationRef.current = requestAnimationFrame(animation)
        } else {
          startTimeRef.current = null
          // Continue with idle animation
          idleAnimation()
        }
      }

      animationRef.current = requestAnimationFrame(animation)
    }

    // Idle floating animation
    const idleAnimation = () => {
      const animate = () => {
        const time = Date.now() * 0.0005

        // Clear canvas
        ctx.fillStyle = 'rgba(15, 15, 15, 0.1)'
        ctx.fillRect(0, 0, canvas.width, canvas.height)

        // Update and draw particles
        particlesRef.current.forEach((particle, index) => {
          particle.x += Math.sin(time + index * 0.1) * 0.3
          particle.y += Math.cos(time + index * 0.15) * 0.3

          const scale = Math.max(0.5, 1 - particle.z / 100)
          const size = particle.size * scale

          ctx.fillStyle = `rgba(16, 185, 129, ${particle.opacity * 0.6})`
          ctx.beginPath()
          ctx.arc(particle.x, particle.y, size, 0, Math.PI * 2)
          ctx.fill()
        })

        animationRef.current = requestAnimationFrame(animate)
      }

      animationRef.current = requestAnimationFrame(animate)
    }

    initializeParticles()
    animateToNetwork()

    const handleResize = () => {
      resizeCanvas()
      initializeParticles()
    }

    window.addEventListener('resize', handleResize)

    return () => {
      if (animationRef.current !== null) {
        cancelAnimationFrame(animationRef.current)
      }
      window.removeEventListener('resize', handleResize)
    }
  }, [])

  return (
    <div ref={containerRef} className="fixed inset-0 w-full h-full">
      <canvas
        ref={canvasRef}
        className="w-full h-full"
        style={{ display: 'block', backgroundColor: '#0f0f0f' }}
      />
    </div>
  )
}
