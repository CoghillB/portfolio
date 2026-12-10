import { motion } from 'framer-motion'

// Scroll-triggered reveal. Honors reduced-motion via Framer's MotionConfig.
export default function Reveal({ children, delay = 0, y = 18, className = '', as = 'div' }) {
  const MotionTag = motion[as] || motion.div
  return (
    <MotionTag
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </MotionTag>
  )
}

// Tactile pill header badge (optional numbered index pill inside, zero dashes).
export function EyebrowPill({ index, children, className = '' }) {
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full border border-line-strong bg-card/90 shadow-[var(--card-inset)] backdrop-blur-sm ${
        index ? 'p-1 pr-3.5' : 'px-3.5 py-1.5'
      } ${className}`}
    >
      {index ? (
        <span className="inline-flex h-5 min-w-6 items-center justify-center rounded-full bg-accent px-2 font-mono text-[10px] font-semibold text-[var(--accent-ink)] tabular-nums">
          {index}
        </span>
      ) : (
        <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-accent-3" />
      )}
      <span className="font-sans text-xs font-semibold tracking-tight text-ink">
        {children}
      </span>
    </span>
  )
}

// Clean section heading: dual-tone pill badge + bold geometric display title.
export function SectionHeading({
  eyebrow,
  index,
  title,
  accent,
  kicker,
  align = 'left',
  className = '',
}) {
  const centered = align === 'center'

  return (
    <div
      className={`mb-11 sm:mb-16 ${
        centered ? 'mx-auto max-w-2xl text-center' : 'max-w-3xl'
      } ${className}`}
    >
      {eyebrow && (
        <Reveal y={10} className={centered ? 'flex justify-center' : ''}>
          <EyebrowPill index={index}>{eyebrow}</EyebrowPill>
        </Reveal>
      )}
      <Reveal
        as="h2"
        delay={0.05}
        y={16}
        className="mt-4 font-display text-3xl font-bold tracking-[-0.035em] text-ink sm:text-5xl sm:leading-[1.08]"
      >
        {title}
        {accent && (
          <>
            {' '}
            <span className="text-accent-3">{accent}</span>
          </>
        )}
      </Reveal>
      {kicker && (
        <Reveal delay={0.1} y={14}>
          <p
            className={`mt-4 text-[15px] leading-relaxed text-ink-soft sm:mt-5 sm:text-[17px] ${
              centered ? 'mx-auto max-w-xl' : 'max-w-2xl'
            }`}
          >
            {kicker}
          </p>
        </Reveal>
      )}
    </div>
  )
}
