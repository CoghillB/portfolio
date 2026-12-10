import { motion, useScroll, useSpring } from 'framer-motion'

// Hairline champagne scroll progress bar pinned to the top viewport edge.
export default function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 160, damping: 32, restDelta: 0.001 })

  return (
    <motion.div
      aria-hidden="true"
      className="fixed inset-x-0 top-0 z-[60] h-[2px] origin-left bg-gradient-to-r from-accent-3/60 via-accent-3 to-accent-2"
      style={{ scaleX }}
    />
  )
}
