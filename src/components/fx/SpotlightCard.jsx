import { useRef } from 'react'
import { motion, useMotionTemplate, useMotionValue } from 'framer-motion'

// Subtle cursor-tracking specular sheen for luxury studio cards.
// Automatically inactive on touch devices via pointer: fine check.
export default function SpotlightCard({ children, className = '', as = 'div', radius = 420 }) {
  const ref = useRef(null)
  const mx = useMotionValue(-1000)
  const my = useMotionValue(-1000)

  const onMove = (e) => {
    if (typeof window !== 'undefined' && !window.matchMedia('(pointer: fine)').matches) return
    const rect = ref.current?.getBoundingClientRect()
    if (!rect) return
    mx.set(e.clientX - rect.left)
    my.set(e.clientY - rect.top)
  }

  const spotlight = useMotionTemplate`radial-gradient(${radius}px circle at ${mx}px ${my}px, var(--spotlight-color), transparent 72%)`
  const Tag = as

  return (
    <Tag ref={ref} onMouseMove={onMove} className={`studio-card group relative overflow-hidden ${className}`}>
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{ background: spotlight }}
      />
      {children}
    </Tag>
  )
}
