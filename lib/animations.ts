import gsap from 'gsap'

// Animation presets and utilities
export const animationPresets = {
  // Smooth entrance animations
  fadeInUp: {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6, ease: 'easeOut' },
  },

  fadeIn: {
    initial: { opacity: 0 },
    animate: { opacity: 1 },
    transition: { duration: 0.6, ease: 'easeOut' },
  },

  scaleIn: {
    initial: { opacity: 0, scale: 0.8 },
    animate: { opacity: 1, scale: 1 },
    transition: { duration: 0.6, ease: 'easeOut' },
  },

  slideInLeft: {
    initial: { opacity: 0, x: -50 },
    animate: { opacity: 1, x: 0 },
    transition: { duration: 0.6, ease: 'easeOut' },
  },

  slideInRight: {
    initial: { opacity: 0, x: 50 },
    animate: { opacity: 1, x: 0 },
    transition: { duration: 0.6, ease: 'easeOut' },
  },

  // Hover animations
  hoverLift: {
    whileHover: { y: -5, boxShadow: '0 20px 40px rgba(16, 185, 129, 0.2)' },
    transition: { duration: 0.3 },
  },

  hoverGlow: {
    whileHover: { boxShadow: '0 0 40px rgba(16, 185, 129, 0.5)' },
    transition: { duration: 0.3 },
  },

  // Stagger effects
  staggerContainer: {
    initial: { opacity: 0 },
    animate: { opacity: 1 },
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },

  staggerChild: {
    initial: { opacity: 0, y: 10 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.4 },
  },
}

// GSAP animation functions
export const gsapAnimations = {
  // Particle field animation
  animateParticles: (elements: HTMLElement[], duration: number = 3) => {
    return gsap.to(elements, {
      opacity: 1,
      duration,
      ease: 'power2.inOut',
      stagger: {
        amount: 1,
        from: 'random',
      },
    })
  },

  // Camera fly-through animation
  cameraFlythrough: (
    fromPos: [number, number, number],
    toPos: [number, number, number],
    duration: number = 2
  ) => {
    return gsap.to({}, {
      duration,
      ease: 'power2.inOut',
      onUpdate: function () {
        // This will be called to interpolate camera position
      },
    })
  },

  // Text reveal animation
  textReveal: (element: HTMLElement, duration: number = 1) => {
    return gsap.from(element, {
      opacity: 0,
      y: 20,
      duration,
      ease: 'back.out',
    })
  },

  // Number counter animation
  animateCounter: (element: HTMLElement, target: number, duration: number = 2) => {
    const proxy = { value: 0 }
    return gsap.to(proxy, {
      value: target,
      duration,
      onUpdate() {
        element.textContent = Math.round(proxy.value).toString()
      },
      ease: 'power1.out',
    })
  },

  // Rotation animation
  spin: (element: HTMLElement, duration: number = 6) => {
    return gsap.to(element, {
      rotation: 360,
      duration,
      repeat: -1,
      ease: 'none',
    })
  },

  // Float animation
  float: (element: HTMLElement, distance: number = 20, duration: number = 3) => {
    return gsap.to(element, {
      y: distance,
      duration,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut',
    })
  },

  // Pulse animation
  pulse: (element: HTMLElement, duration: number = 1.5) => {
    return gsap.to(element, {
      scale: 1.05,
      duration: duration / 2,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut',
    })
  },

  // Timeline for sequential animations
  createTimeline: () => {
    return gsap.timeline({ paused: true })
  },
}

// Utility functions for animations
export const animationUtils = {
  // Calculate easing function
  easeOutCubic: (t: number): number => 1 - Math.pow(1 - t, 3),
  easeInOutQuad: (t: number): number => (t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t),
  easeOutElastic: (t: number): number => {
    const c5 = (2 * Math.PI) / 4.5
    return t === 0 ? 0 : t === 1 ? 1 : Math.pow(2, -10 * t) * Math.sin((t * 10 - 0.75) * c5) + 1
  },

  // Debounce animation triggers
  debounceAnimation: (fn: () => void, delay: number = 300) => {
    let timeout: NodeJS.Timeout
    return () => {
      clearTimeout(timeout)
      timeout = setTimeout(fn, delay)
    }
  },

  // Throttle animation updates
  throttleAnimation: (fn: () => void, limit: number = 16) => {
    let inThrottle: boolean
    return () => {
      if (!inThrottle) {
        fn()
        inThrottle = true
        setTimeout(() => (inThrottle = false), limit)
      }
    }
  },

  // Request animation frame wrapper
  rafLoop: (callback: (deltaTime: number) => void) => {
    let lastTime = 0
    const loop = (currentTime: number) => {
      const deltaTime = currentTime - lastTime
      lastTime = currentTime
      callback(deltaTime)
      requestAnimationFrame(loop)
    }
    requestAnimationFrame(loop)
  },
}

// Spring physics animation
export interface SpringConfig {
  damping?: number
  stiffness?: number
  mass?: number
}

export const springAnimation = (
  targetValue: number,
  currentValue: number,
  velocity: number,
  config: SpringConfig = {}
) => {
  const { damping = 0.1, stiffness = 0.2, mass = 1 } = config

  const force = stiffness * (targetValue - currentValue)
  const acceleration = force / mass
  const newVelocity = (velocity + acceleration) * (1 - damping)
  const newValue = currentValue + newVelocity

  return { value: newValue, velocity: newVelocity }
}
