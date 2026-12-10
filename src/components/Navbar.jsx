import { useEffect, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { Github, Linkedin } from './BrandIcons'
import { businessNav, portfolioNav, profile } from '../data/content'
import { BUSINESS_ROUTE, PORTFOLIO_ROUTE, isPortfolioRoute, isSectionRoute } from '../routes'
import { ThemeToggle } from './ThemeToggle'

export const Navbar = () => {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('')
  const location = useLocation()
  const navigate = useNavigate()
  const onPortfolio = isPortfolioRoute(location.pathname)
  const onSection = isSectionRoute(location.pathname)

  const links = onPortfolio ? portfolioNav : businessNav
  const crossLink = onPortfolio
    ? { label: 'Website Services', to: BUSINESS_ROUTE }
    : { label: 'Dev Portfolio', to: PORTFOLIO_ROUTE }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setActive('')
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id)
        })
      },
      { rootMargin: '-40% 0px -52% 0px' },
    )
    links.forEach((n) => {
      const el = document.getElementById(n.href.slice(1))
      if (el) observer.observe(el)
    })
    return () => observer.disconnect()
  }, [links])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  const sectionHref = (href) => (onSection ? href : `${BUSINESS_ROUTE}${href}`)

  const goToSection = (href) => (e) => {
    e.preventDefault()
    setOpen(false)
    if (!onSection) {
      navigate(`${BUSINESS_ROUTE}${href}`)
      return
    }
    document.getElementById(href.slice(1))?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6 sm:pt-4">
      <nav
        className={`mx-auto flex h-14 max-w-6xl items-center justify-between rounded-full border px-3 transition-all duration-300 sm:h-15 sm:px-4 ${
          scrolled
            ? 'glass border-line-strong shadow-[0_16px_40px_-20px_rgba(0,0,0,0.6)]'
            : 'border-line bg-card/55 backdrop-blur-md'
        }`}
      >
        {/* Brand monogram + wordmark */}
        <Link
          to={onPortfolio ? PORTFOLIO_ROUTE : BUSINESS_ROUTE}
          className="group flex items-center gap-2.5 pl-1"
        >
          <span className="grid h-8 w-8 place-items-center rounded-full border border-accent-3/45 bg-card-2 font-mono text-[11px] font-bold tracking-tight text-accent-3 transition-all duration-300 group-hover:border-accent-3 group-hover:bg-accent group-hover:text-[var(--accent-ink)]">
            BC
          </span>
          <span className="font-display text-[15px] font-bold tracking-[-0.03em] text-ink sm:text-[16px]">
            Coghill<span className="text-accent-3">.dev</span>
          </span>
        </Link>

        {/* Desktop links — serene floating pill track */}
        <ul className="hidden items-center gap-1 lg:flex">
          {links.map((item) => {
            const isActive = active === item.href.slice(1)
            return (
              <li key={item.href}>
                <a
                  href={sectionHref(item.href)}
                  onClick={goToSection(item.href)}
                  className={`relative rounded-full px-3.5 py-1.5 text-[13px] font-medium transition-colors ${
                    isActive ? 'text-ink' : 'text-ink-soft hover:text-ink'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-pill"
                      className="accent-tint absolute inset-0 -z-10 rounded-full border"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    />
                  )}
                  {item.label}
                </a>
              </li>
            )
          })}
        </ul>

        {/* Right actions */}
        <div className="flex items-center gap-2">
          <Link
            to={crossLink.to}
            className="hidden items-center gap-1 rounded-full border border-line bg-card-2/80 px-3 py-1.5 font-mono text-[11px] font-medium tracking-wide text-ink-soft transition-all hover:border-line-strong hover:text-ink lg:inline-flex"
          >
            {crossLink.label}
            <ArrowUpRight size={12} className="text-accent-3" />
          </Link>

          <ThemeToggle />

          <a
            href={sectionHref('#contact')}
            onClick={goToSection('#contact')}
            className="btn-accent group hidden items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold tracking-tight lg:inline-flex"
          >
            Let&apos;s talk
            <ArrowUpRight
              size={14}
              className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </a>

          {/* Mobile menu toggle */}
          <button
            type="button"
            className="grid h-9 w-9 place-items-center rounded-full border border-line bg-card-2 text-ink lg:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
          >
            {open ? <X size={17} /> : <Menu size={17} />}
          </button>
        </div>
      </nav>

      {/* Mobile drawer */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="glass mx-auto mt-2.5 max-h-[calc(100dvh-5.5rem)] max-w-6xl overflow-y-auto rounded-2xl border border-line-strong p-4 shadow-2xl lg:hidden"
          >
            <ul className="flex flex-col gap-1">
              {links.map((item) => (
                <li key={item.href}>
                  <a
                    href={sectionHref(item.href)}
                    onClick={goToSection(item.href)}
                    className="block rounded-xl px-3.5 py-2.5 text-[15px] font-medium text-ink-soft transition-colors hover:bg-card-hover hover:text-ink"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
              <li className="mt-2 border-t border-line pt-2">
                <Link
                  to={crossLink.to}
                  onClick={() => setOpen(false)}
                  className="flex items-center justify-between rounded-xl px-3.5 py-2.5 font-mono text-xs font-medium uppercase tracking-wider text-accent-3 hover:bg-card-hover"
                >
                  <span>{crossLink.label}</span>
                  <ArrowUpRight size={14} />
                </Link>
              </li>
            </ul>

            <a
              href={sectionHref('#contact')}
              onClick={goToSection('#contact')}
              className="btn-accent mt-4 inline-flex w-full items-center justify-center gap-1.5 rounded-full px-5 py-3 text-sm font-semibold"
            >
              Let&apos;s talk
              <ArrowUpRight size={15} />
            </a>

            <div className="mt-3 flex items-center gap-2 border-t border-line pt-3">
              <a
                href={profile.socials.github}
                target="_blank"
                rel="noreferrer"
                className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-line bg-card py-2.5 text-sm font-medium text-ink"
              >
                <Github size={15} /> GitHub
              </a>
              <a
                href={profile.socials.linkedin}
                target="_blank"
                rel="noreferrer"
                className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-line bg-card py-2.5 text-sm font-medium text-ink"
              >
                <Linkedin size={15} /> LinkedIn
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}

export default Navbar
