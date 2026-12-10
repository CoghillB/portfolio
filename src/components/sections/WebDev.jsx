import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Check, Clock, FileText, Globe, MapPin, ShieldCheck, User, X } from 'lucide-react'
import Reveal, { EyebrowPill, SectionHeading } from '../Reveal'
import ImageWithSkeleton from '../ImageWithSkeleton'
import TiltCard from '../fx/TiltCard'
import SpotlightCard from '../fx/SpotlightCard'
import { Contact } from './Contact.jsx'
import {
  ANNUAL_PREPAY_DISCOUNT_PCT,
  ANNUAL_PREPAY_MONTHS,
  BUILD_STANDARD,
  BUILD_TIERS,
  CARE_PLANS,
  CURRENCY,
  MONTHS_PER_YEAR,
  annualPrice,
  formatPrice,
} from '../../data/pricing'

const services = [
  {
    title: 'Web Design & Development',
    body: 'Custom, responsive websites designed, built, and launched for you.',
  },
  {
    title: 'Website Maintenance',
    body: 'Keep your site fast, secure, and up to date without the headaches.',
  },
  {
    title: 'SEO & Optimization',
    body: 'Technical SEO setup, page speed work, and Google Business Profile configuration.',
  },
  {
    title: 'E-commerce & Online Stores',
    body: 'Sell online with an easy-to-manage store and a standard, secure checkout flow.',
  },
  {
    title: 'Custom Web Apps',
    body: 'Booking systems, dashboards, calculators, and other bespoke tools built around how your business works.',
  },
  {
    title: 'Landing Pages',
    body: 'A single focused page for one campaign or ad, with one clear action and a form wired up.',
  },
  {
    title: 'Website Redesigns',
    body: 'Give a dated site a fast, modern, mobile-friendly refresh that truly reflects your brand.',
  },
  {
    title: 'Booking, Forms & Integrations',
    body: 'Contact and booking forms, payments, and the third-party tools you rely on, wired up and working.',
  },
  {
    title: 'Hosting & Setup',
    body: 'Domain, hosting, and email set up and deployed for you, with no technical headaches on your end.',
  },
]

// Explicit commercial track-record classification:
// anything that isn't commissioned client work says so on the card.
const WORK_KINDS = {
  client: null,
  concept: 'Concept · Not a client project',
  product: 'My own product',
}

const work = [
  {
    title: 'The Daily Edit',
    kind: 'client',
    category: 'Lifestyle Concierge',
    domain: 'dailyedit.ca',
    img: '/dailyedit.png',
    alt: 'The Daily Edit, a website for a lifestyle concierge in the Tri-Cities',
    body: "A multi-page site for a lifestyle concierge in the Tri-Cities, built from the owner's brand guide and business card. Services and packages are laid out with clear pricing, and the booking and contact forms send each enquiry to the owner's inbox and a spreadsheet. I also set up the hosting and the business's domain email.",
    tags: ['HTML5', 'CSS3', 'JavaScript', 'GSAP', 'Cloudflare Workers'],
    href: 'https://dailyedit.ca/',
  },
  {
    title: 'Cyan Analytics',
    kind: 'client',
    category: 'Data Analytics · Team',
    domain: 'cyananalytics.io',
    img: '/cyan-analytics.png',
    alt: 'Cyan Analytics, a marketing site for a data-transparency analytics product',
    body: 'A modern marketing site for a data-transparency analytics product, built with the team in Next.js. Clean, fast, and focused on communicating the platform’s value to a business audience.',
    tags: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Team'],
    href: 'https://www.cyananalytics.io/',
  },
  {
    title: 'M&B Capital',
    kind: 'client',
    category: 'Private Investment Firm',
    domain: 'mb-capital',
    img: '/mb-capital.png',
    alt: 'M&B Capital, a marketing and investor site for a private investment firm',
    body: 'A refined marketing and investor site for a private investment firm. An elegant, editorial design that walks investors and business owners through their acquire, build, and realize model with clear calls to action.',
    tags: ['HTML5', 'CSS3', 'JavaScript', 'Responsive'],
    href: 'https://coghillb.github.io/MB-Capital/',
  },
  {
    title: 'Factum',
    kind: 'concept',
    category: 'Payment Protection Prototype',
    domain: 'factum-demo',
    img: '/factum.png',
    alt: 'Factum, a design concept for an escrow-style payment protection platform',
    body: 'A design concept for a payment-protection platform: funds would sit in escrow between a client and the business they hired, releasing only on approval. I built it to show what a trust-heavy product can look like, with a clean, editorial interface for a nervous transaction. It is a working prototype, not a live service, and it processes no real payments.',
    tags: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS'],
    href: 'https://coghillb.github.io/demo/',
  },
  {
    title: 'EdgeFinder',
    kind: 'product',
    category: 'Full-Stack Web & Mobile App',
    domain: 'edgefinder.ca',
    img: '/edgefinder.png',
    alt: 'EdgeFinder, an AI-powered sports prop betting platform',
    body: 'A product I co-own and built end to end as the sole developer. A full-stack web app for sports prop betting analysis, blending an AI model with trend and weather data to surface prop picks, with user accounts and subscription billing. The same React front end also ships to Android and iOS through Capacitor.',
    tags: ['React', 'TypeScript', 'Tailwind CSS', 'Fastify', 'Supabase', 'Stripe', 'Capacitor', 'AI'],
    href: 'https://www.edgefinder.ca',
  },
  {
    title: 'Kerion',
    kind: 'client',
    category: 'Creator Landing Page',
    domain: 'kerion-youtube',
    img: '/kerion.png',
    alt: 'Kerion, a landing page for a RimWorld YouTube channel',
    body: 'A punchy landing page for a RimWorld YouTube channel, designed to showcase story-driven let’s-plays and challenge series and funnel viewers straight to the videos.',
    tags: ['HTML5', 'CSS3', 'JavaScript', 'Responsive'],
    href: 'https://coghillb.github.io/kerion-youtube/',
  },
]

// Confirmed conduct promises. Do not add to this list without owner confirmation.
const promises = [
  {
    icon: MapPin,
    title: 'Based in Kelowna',
    body: "Local, same time zone, happy to meet in person. You're not filing a ticket with an agency three provinces away.",
  },
  {
    icon: User,
    title: 'You deal with me',
    body: 'No account manager, no handoffs. The person you talk to is the person building your site, start to finish.',
  },
  {
    icon: FileText,
    title: 'Fixed price up front',
    body: 'You get a fixed price in writing before I start. No hourly billing, and no surprise invoice at the end.',
  },
  {
    icon: Clock,
    title: 'Reply in 1 business day',
    body: 'Every message gets a real answer from me within one business day. Usually sooner.',
  },
]

const process = [
  {
    title: 'First call',
    body: 'A short call about your business and what the site actually needs to do. You get the price in writing, no obligation.',
  },
  {
    title: 'Content',
    body: "I tell you exactly what I need from you (photos, services, logo) and chase it up so the project doesn't stall.",
  },
  {
    title: 'Design',
    body: 'I show you the layout and the look before any code gets written. Nothing gets built until you approve it.',
  },
  {
    title: 'Build',
    body: 'I build the site, with check-ins along the way so nothing at the end is a surprise.',
  },
  {
    title: 'Launch',
    body: 'Domain, hosting and email set up for you, plus a walkthrough so you can make your own edits afterward.',
  },
]

function BrowserFrame({ domain, children, className = '' }) {
  return (
    <div className={`overflow-hidden rounded-xl border border-line bg-base-2 ${className}`}>
      <div className="flex items-center justify-between border-b border-line bg-card-2/85 px-3.5 py-2">
        <div className="flex items-center gap-1.5" aria-hidden="true">
          <span className="h-2 w-2 rounded-full bg-ink-muted/35" />
          <span className="h-2 w-2 rounded-full bg-ink-muted/35" />
          <span className="h-2 w-2 rounded-full bg-ink-muted/35" />
        </div>
        <div className="inline-flex max-w-[65%] items-center gap-1.5 rounded-full border border-line bg-base/70 px-2.5 py-0.5 font-mono text-[10px] text-ink-muted">
          <Globe size={10} className="shrink-0 text-accent-3" />
          <span className="truncate">{domain}</span>
        </div>
        <span className="w-8" aria-hidden="true" />
      </div>
      {children}
    </div>
  )
}

function HeroShowcase({ items }) {
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    if (paused) return
    const id = setInterval(() => {
      setActive((prev) => (prev + 1) % items.length)
    }, 5200)
    return () => clearInterval(id)
  }, [paused, items.length])

  const current = items[active]

  return (
    <TiltCard max={3.5}>
      <div
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        className="studio-card featured-top-line relative rounded-2xl border border-line-strong bg-card/90 p-3 backdrop-blur-sm sm:p-4"
      >
        {/* Subtle ambient champagne glow behind showcase */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-x-8 -top-8 -z-10 h-40 rounded-full bg-accent-3/12 blur-3xl"
        />

        {/* Browser-framed live viewport */}
        <BrowserFrame domain={current.domain}>
          <a
            href={current.href}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative block aspect-[16/10] overflow-hidden bg-base-2"
          >
            <AnimatePresence mode="wait">
              <motion.img
                key={current.title}
                src={current.img}
                alt={current.alt}
                initial={{ opacity: 0, scale: 1.025 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
                className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
              />
            </AnimatePresence>
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/45 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
            />
          </a>
        </BrowserFrame>

        {/* Project selector pills */}
        <div className="mt-3.5 grid grid-cols-3 gap-1.5">
          {items.map((item, idx) => {
            const isCurrent = idx === active
            return (
              <button
                key={item.title}
                type="button"
                onClick={() => {
                  setActive(idx)
                  setPaused(true)
                }}
                className={`relative min-w-0 overflow-hidden rounded-lg border px-2 py-2 text-left transition-all duration-200 sm:px-2.5 ${
                  isCurrent
                    ? 'accent-tint text-ink'
                    : 'border-line bg-card-2/50 text-ink-muted hover:border-line-strong hover:text-ink-soft'
                }`}
              >
                <span className="block font-mono text-[9px] font-medium uppercase tracking-[0.16em] text-accent-3">
                  0{idx + 1}
                </span>
                <span className="mt-0.5 block truncate text-[11px] font-semibold sm:text-xs">
                  {item.title}
                </span>
                {isCurrent && !paused && (
                  <motion.span
                    key={`bar-${active}`}
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: 5.2, ease: 'linear' }}
                    className="absolute inset-x-0 bottom-0 h-[2px] origin-left bg-accent-3"
                  />
                )}
              </button>
            )
          })}
        </div>

        {/* Active project footer bar */}
        <div className="mt-3 flex items-center justify-between gap-3 border-t border-line pt-3 px-1">
          <div className="min-w-0">
            <p className="truncate font-mono text-[10px] uppercase tracking-[0.16em] text-ink-muted">
              Client Build · {current.category}
            </p>
            <p className="mt-0.5 truncate font-display text-sm font-bold text-ink">
              {current.title}
            </p>
          </div>
          <a
            href={current.href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-line-strong bg-card-2 px-3 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-ink transition-all hover:border-accent-3 hover:bg-accent hover:text-[var(--accent-ink)]"
          >
            Live site
            <ArrowUpRight size={12} />
          </a>
        </div>
      </div>
    </TiltCard>
  )
}

const WebDev = () => {
  const [billing, setBilling] = useState('monthly') // 'monthly' | 'annual'
  const showcaseItems = work.slice(0, 3) // The Daily Edit, Cyan Analytics, M&B Capital
  const [leadProject, ...remainingWork] = work
  const featuredPair = remainingWork.slice(0, 2) // Cyan Analytics, M&B Capital
  const bottomRow = remainingWork.slice(2) // Factum, EdgeFinder, Kerion

  return (
    <>
      {/* Hero: luxury editorial framing — craft and proof first */}
      <section id="webdev" className="relative px-4 pt-28 pb-18 sm:px-6 sm:pt-38 sm:pb-28">
        <div className="mx-auto max-w-6xl">
          <div className="grid items-center gap-10 lg:grid-cols-[1.06fr_0.94fr] lg:gap-14">
            {/* Left editorial column */}
            <div className="min-w-0">
              <Reveal y={10}>
                <div className="inline-flex max-w-full items-center gap-2 rounded-full border border-line-strong bg-card/80 px-3 py-1.5 backdrop-blur-sm sm:gap-2.5 sm:px-3.5">
                  <span className="relative flex h-2 w-2 shrink-0">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                  </span>
                  <span className="font-mono text-[10px] font-medium uppercase tracking-[0.11em] text-ink-soft sm:text-[11px] sm:tracking-[0.16em]">
                    Web Design &amp; Development · Kelowna, BC
                  </span>
                </div>
              </Reveal>

              <Reveal delay={0.06} y={18}>
                <h1 className="mt-6 font-display text-[clamp(2.05rem,7.8vw,4.4rem)] font-bold leading-[1.08] tracking-[-0.04em] text-ink sm:mt-7 sm:leading-[1.06]">
                  Websites for{' '}
                  <span className="block text-accent-3 sm:inline">
                    small businesses.
                  </span>
                </h1>
              </Reveal>

              <Reveal delay={0.12} y={16}>
                <p className="mt-6 max-w-xl text-base leading-relaxed text-ink-soft sm:text-[18px] sm:leading-[1.7]">
                  Shops, studios, clinics, restaurants, trades, and professional services. Custom{' '}
                  <span className="font-semibold text-ink">{BUILD_STANDARD.pages}-page websites</span>{' '}
                  designed, built, and launched for one fixed price, published right on this page.
                </p>
              </Reveal>

              <Reveal delay={0.16} y={14}>
                <p className="mt-4 max-w-xl text-sm leading-relaxed text-ink-muted">
                  You deal with me, not an account manager. You get the price in writing before I
                  start, and a reply to every message within one business day.
                </p>
              </Reveal>

              <Reveal delay={0.2} y={14}>
                <div className="mt-8 flex flex-wrap items-center gap-3.5 sm:mt-9">
                  <a
                    href="#recent-work"
                    className="btn-accent group inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold tracking-tight"
                  >
                    See recent work
                    <ArrowUpRight
                      size={16}
                      className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </a>
                  <a
                    href="#pricing"
                    className="btn-outline inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold tracking-tight"
                  >
                    See fixed pricing
                  </a>
                </div>
              </Reveal>

              {/* Subtle architectural trust strip */}
              <Reveal delay={0.24} y={12}>
                <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2.5 border-t border-line pt-6 font-mono text-[10px] uppercase tracking-[0.12em] text-ink-muted sm:mt-9 sm:gap-x-6 sm:text-[11px] sm:tracking-[0.14em]">
                  <span className="inline-flex items-center gap-2">
                    <ShieldCheck size={13} className="text-accent-3" />
                    Fixed price in writing
                  </span>
                  <span className="inline-flex items-center gap-2">
                    <Clock size={13} className="text-accent-3" />
                    1-business-day reply
                  </span>
                  <span className="inline-flex items-center gap-2">
                    <User size={13} className="text-accent-3" />
                    Direct to developer
                  </span>
                </div>
              </Reveal>
            </div>

            {/* Right column: studio browser showcase */}
            <Reveal delay={0.14} y={22} className="min-w-0">
              <HeroShowcase items={showcaseItems} />
            </Reveal>
          </div>
        </div>
      </section>

      {/* 01 Recent work: editorial case study showcase */}
      <section id="recent-work" className="relative border-t border-line px-4 py-20 sm:px-6 sm:py-32">
        <div className="mx-auto max-w-6xl">
          <SectionHeading
            index="01"
            eyebrow="Selected Work"
            title="Web design"
            accent="projects."
            kicker="Take a look at the sites I've shipped before you decide if the price is worth it."
          />

          {/* Lead featured client project */}
          <Reveal y={20}>
            <SpotlightCard
              as="article"
              className="featured-top-line mb-7 grid rounded-2xl border border-line bg-card lg:grid-cols-[1.24fr_1fr]"
            >
              <a
                href={leadProject.href}
                target="_blank"
                rel="noopener noreferrer"
                className="block min-w-0 overflow-hidden border-b border-line bg-base-2 p-2.5 sm:p-4 lg:border-r lg:border-b-0"
              >
                <BrowserFrame domain={leadProject.domain} className="h-full">
                  <ImageWithSkeleton
                    src={leadProject.img}
                    alt={leadProject.alt}
                    wrapperClassName="aspect-video lg:h-full lg:aspect-auto"
                    className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                </BrowserFrame>
              </a>
              <div className="flex min-w-0 flex-col justify-between p-6 sm:p-10">
                <div>
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="accent-tint inline-flex rounded-full border px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-accent-3">
                      01 · Client Build
                    </span>
                    <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink-muted">
                      {leadProject.category}
                    </span>
                  </div>
                  <h3 className="mt-5 font-display text-2xl font-bold tracking-[-0.025em] text-ink sm:text-3xl">
                    {leadProject.title}
                  </h3>
                  <p className="mt-3.5 text-[15px] leading-relaxed text-ink-soft">
                    {leadProject.body}
                  </p>
                </div>

                <div className="mt-8">
                  <div className="flex flex-wrap gap-1.5">
                    {leadProject.tags.map((t) => (
                      <span
                        key={t}
                        className="rounded-full border border-line bg-card-2 px-3 py-1 font-mono text-[11px] text-ink-muted"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                  <a
                    href={leadProject.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-7 inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-ink transition-colors hover:text-accent-3"
                  >
                    <span>Visit live site</span>
                    <span className="grid h-7 w-7 place-items-center rounded-full border border-line-strong bg-card-2 text-accent-3 transition-all group-hover:border-accent-3 group-hover:bg-accent group-hover:text-[var(--accent-ink)]">
                      <ArrowUpRight size={13} />
                    </span>
                  </a>
                </div>
              </div>
            </SpotlightCard>
          </Reveal>

          {/* Client builds pair (Cyan Analytics + M&B Capital) */}
          <div className="grid gap-6 md:grid-cols-2 md:auto-rows-fr">
            {featuredPair.map((w, i) => (
              <Reveal key={w.title} delay={i * 0.08} className="h-full">
                <WorkCard item={w} index={i + 2} />
              </Reveal>
            ))}
          </div>

          {/* Remaining builds in balanced 3-column row (Factum, EdgeFinder, Kerion) */}
          <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3 lg:auto-rows-fr">
            {bottomRow.map((w, i) => (
              <Reveal key={w.title} delay={i * 0.07} className="h-full">
                <WorkCard item={w} index={i + 4} compact />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 02 Services: precision 3x3 hairline grid */}
      <section id="services" className="relative border-t border-line px-4 py-20 sm:px-6 sm:py-32">
        <div className="mx-auto max-w-6xl">
          <SectionHeading
            index="02"
            eyebrow="Capabilities"
            title="What I can build"
            accent="for you."
            kicker="Whatever you need built, I can help. If you can describe it, I can build it. Here's a sample of the work I take on."
          />

          <Reveal y={18}>
            <div className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line shadow-[var(--card-shadow)] sm:grid-cols-2 lg:grid-cols-3">
              {services.map((s, i) => (
                <div
                  key={s.title}
                  className="group relative flex flex-col justify-between bg-card p-6 transition-colors duration-300 hover:bg-card-hover sm:p-8"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[11px] font-medium tracking-[0.14em] text-accent-3 tabular-nums">
                        {String(i + 1).padStart(2, '0')}
                      </span>
                      <ArrowUpRight
                        size={15}
                        className="text-ink-muted opacity-0 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent-3 group-hover:opacity-100"
                      />
                    </div>
                    <h3 className="mt-6 font-display text-[17px] font-bold tracking-[-0.02em] text-ink">
                      {s.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-ink-soft">{s.body}</p>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* 03 Working with me: conduct promises + 5-step process */}
      <section id="how-it-works" className="relative border-t border-line px-4 py-20 sm:px-6 sm:py-32">
        <div className="mx-auto max-w-6xl">
          <SectionHeading
            index="03"
            eyebrow="Working With Me"
            title="No agency"
            accent="runaround."
            kicker="You're hiring one person who answers his own phone, quotes a real number before starting, and builds the thing himself. Here's exactly how that goes."
          />

          <div className="grid gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4">
            {promises.map(({ icon: Icon, title, body }, i) => (
              <Reveal key={title} delay={i * 0.06} className="h-full">
                <SpotlightCard className="flex h-full flex-col rounded-2xl border border-line bg-card p-6 hover:-translate-y-1">
                  <span className="accent-tint grid h-11 w-11 place-items-center rounded-xl border text-accent-3 transition-colors duration-300 group-hover:bg-accent group-hover:text-[var(--accent-ink)]">
                    <Icon size={18} strokeWidth={1.75} />
                  </span>
                  <h3 className="mt-6 font-display text-[17px] font-bold tracking-[-0.015em] text-ink">
                    {title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-ink-soft">{body}</p>
                </SpotlightCard>
              </Reveal>
            ))}
          </div>

          {/* Five steps: refined architectural process rail */}
          <Reveal delay={0.08}>
            <div className="studio-card mt-12 rounded-2xl border border-line bg-card p-6 sm:mt-16 sm:p-11">
              <div className="mb-10 flex flex-col justify-between gap-4 border-b border-line pb-8 md:flex-row md:items-end">
                <div>
                  <EyebrowPill>The Process</EyebrowPill>
                  <h3 className="mt-3.5 font-display text-2xl font-bold tracking-[-0.03em] text-ink sm:text-4xl">
                    Five steps, <span className="text-accent-3">start to finish.</span>
                  </h3>
                </div>
                <p className="max-w-sm text-sm leading-relaxed text-ink-muted">
                  Clear milestones, no guesswork, and nothing built until you&apos;ve approved the
                  look.
                </p>
              </div>

              <ol className="grid gap-8 md:grid-cols-5 md:gap-6">
                {process.map((step, i) => (
                  <Reveal as="li" key={step.title} delay={i * 0.05} className="flex flex-col">
                    <div className="flex items-center gap-3">
                      <span className="accent-tint inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border font-mono text-[11px] font-semibold text-accent-3 tabular-nums">
                        0{i + 1}
                      </span>
                      <span aria-hidden="true" className="h-px flex-1 bg-line-strong" />
                    </div>
                    <h4 className="mt-5 font-display text-[16px] font-bold tracking-[-0.01em] text-ink">
                      {step.title}
                    </h4>
                    <p className="mt-2 text-sm leading-relaxed text-ink-soft">{step.body}</p>
                  </Reveal>
                ))}
              </ol>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 04 Pricing & Ongoing Care */}
      <section id="pricing" className="relative border-t border-line px-4 py-20 sm:px-6 sm:py-32">
        <div className="mx-auto max-w-6xl">
          <SectionHeading
            index="04"
            eyebrow="Transparent Pricing"
            title="Here's what it"
            accent="costs."
            kicker="Fixed scope, fixed price, published on this page. You'll know what you're paying before you contact me, and the number doesn't change once we start."
          />

          {/* Build tiers: no popularity badge on build tiers */}
          <div className="grid gap-6 lg:grid-cols-3 lg:items-stretch">
            {BUILD_TIERS.map((tier, i) => (
              <Reveal key={tier.name} delay={i * 0.08} className="h-full min-w-0">
                <SpotlightCard
                  className={`flex h-full flex-col rounded-2xl border p-6 sm:p-8 ${
                    tier.featured
                      ? 'featured-top-line border-accent-3/45 bg-surface'
                      : 'border-line bg-card'
                  }`}
                >
                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className="font-display text-xl font-bold tracking-[-0.02em] text-ink">
                      {tier.name}
                    </h3>
                    <span className="font-mono text-[11px] font-medium text-ink-muted tabular-nums">
                      0{i + 1}
                    </span>
                  </div>
                  <p className="mt-2.5 text-sm leading-relaxed text-ink-soft">{tier.tagline}</p>

                  <div className="mt-7 border-y border-line py-6">
                    <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
                      <span className="font-display text-[2.15rem] font-extrabold tracking-[-0.035em] text-ink tabular-nums sm:text-[2.85rem]">
                        {formatPrice(tier.amount)}
                      </span>
                      <span className="font-mono text-xs font-semibold uppercase tracking-wider text-accent-3">
                        {CURRENCY} {tier.priceNote}
                      </span>
                    </div>
                  </div>

                  <ul className="mt-6 flex flex-1 flex-col gap-3.5">
                    {tier.features.map((f) => (
                      <li key={f} className="flex items-start gap-2.5 text-sm leading-snug text-ink-soft">
                        <span className="accent-tint mt-0.5 grid h-4 w-4 shrink-0 place-items-center rounded-full border text-accent-3">
                          <Check size={10} strokeWidth={2.6} />
                        </span>
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>

                  <a
                    href="#contact"
                    className={`mt-8 inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold tracking-tight transition-all ${
                      tier.featured ? 'btn-accent' : 'btn-outline'
                    }`}
                  >
                    Start your project
                    <ArrowUpRight size={15} />
                  </a>
                </SpotlightCard>
              </Reveal>
            ))}
          </div>

          {/* Ongoing care plans */}
          <div className="mt-24 sm:mt-28">
            <Reveal>
              <div className="mx-auto mb-12 max-w-2xl text-center">
                <EyebrowPill>Ongoing Care</EyebrowPill>
                <h3 className="mt-4 font-display text-3xl font-bold tracking-[-0.035em] text-ink sm:text-4xl">
                  Keep it <span className="text-accent-3">running.</span>
                </h3>
                <p className="mt-3.5 text-sm leading-relaxed text-ink-soft sm:text-[16px]">
                  A launched site still needs upkeep, and things change: prices, hours, a new
                  service, new photos. Pick a plan and send them over. Cancel any time.
                </p>

                {/* Monthly / Annual sliding pill toggle */}
                <div className="mt-7 inline-flex max-w-full items-center rounded-full border border-line-strong bg-card p-1">
                  <button
                    type="button"
                    onClick={() => setBilling('monthly')}
                    className={`relative rounded-full px-3.5 py-2 font-mono text-[11px] font-semibold uppercase tracking-wider transition-colors sm:px-5 sm:text-xs ${
                      billing === 'monthly' ? 'text-[var(--accent-ink)]' : 'text-ink-soft hover:text-ink'
                    }`}
                  >
                    {billing === 'monthly' && (
                      <motion.span
                        layoutId="billing-pill"
                        className="absolute inset-0 rounded-full bg-accent"
                        transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                      />
                    )}
                    <span className="relative z-10">Monthly</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setBilling('annual')}
                    className={`relative inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 font-mono text-[11px] font-semibold uppercase tracking-wider transition-colors sm:px-5 sm:text-xs ${
                      billing === 'annual' ? 'text-[var(--accent-ink)]' : 'text-ink-soft hover:text-ink'
                    }`}
                  >
                    {billing === 'annual' && (
                      <motion.span
                        layoutId="billing-pill"
                        className="absolute inset-0 rounded-full bg-accent"
                        transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                      />
                    )}
                    <span className="relative z-10">
                      Annual <span className="opacity-75">−{ANNUAL_PREPAY_DISCOUNT_PCT}%</span>
                    </span>
                  </button>
                </div>
              </div>
            </Reveal>

            <div className="mx-auto grid max-w-6xl gap-6 lg:grid-cols-3 lg:items-stretch">
              {CARE_PLANS.map((plan, i) => (
                <Reveal
                  key={plan.name}
                  delay={i * 0.08}
                  className={`h-full min-w-0 ${plan.recommended ? '-order-1 lg:order-none' : ''}`}
                >
                  <SpotlightCard
                    className={`flex h-full flex-col rounded-2xl border p-6 sm:p-8 ${
                      plan.recommended
                        ? 'featured-top-line border-accent-3/50 bg-surface'
                        : 'border-line bg-card'
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h4 className="font-display text-xl font-bold tracking-[-0.02em] text-ink">
                        {plan.name}
                      </h4>
                      {plan.recommended && (
                        <span className="rounded-full bg-accent px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--accent-ink)]">
                          Recommended
                        </span>
                      )}
                    </div>
                    <p className="mt-2.5 text-sm leading-relaxed text-ink-soft">{plan.tagline}</p>

                    <div className="mt-6 border-y border-line py-5">
                      <AnimatePresence mode="wait">
                        {billing === 'monthly' ? (
                          <motion.div
                            key="monthly"
                            initial={{ opacity: 0, y: 6 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -6 }}
                            transition={{ duration: 0.2 }}
                          >
                            <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
                              <span className="font-display text-[2.15rem] font-extrabold tracking-[-0.035em] text-ink tabular-nums sm:text-4xl">
                                {formatPrice(plan.amount)}
                              </span>
                              <span className="font-mono text-xs font-semibold text-accent-3">
                                {CURRENCY}/mo
                              </span>
                            </div>
                            <p className="mt-1.5 text-xs text-ink-muted tabular-nums">
                              or {formatPrice(annualPrice(plan.amount))} {CURRENCY} a year (pay for{' '}
                              {ANNUAL_PREPAY_MONTHS} months, get {MONTHS_PER_YEAR})
                            </p>
                          </motion.div>
                        ) : (
                          <motion.div
                            key="annual"
                            initial={{ opacity: 0, y: 6 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -6 }}
                            transition={{ duration: 0.2 }}
                          >
                            <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
                              <span className="font-display text-[2.15rem] font-extrabold tracking-[-0.035em] text-ink tabular-nums sm:text-4xl">
                                {formatPrice(annualPrice(plan.amount))}
                              </span>
                              <span className="font-mono text-xs font-semibold text-accent-3">
                                {CURRENCY}/yr
                              </span>
                            </div>
                            <p className="mt-1.5 text-xs text-ink-muted tabular-nums">
                              Pay for {ANNUAL_PREPAY_MONTHS} months, get {MONTHS_PER_YEAR} (or{' '}
                              {formatPrice(plan.amount)} {CURRENCY}/mo month to month)
                            </p>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>

                    <ul className="mt-6 flex flex-col gap-3">
                      {plan.features.map((f) => (
                        <li key={f} className="flex items-start gap-2.5 text-sm leading-snug text-ink-soft">
                          <span className="accent-tint mt-0.5 grid h-4 w-4 shrink-0 place-items-center rounded-full border text-accent-3">
                            <Check size={10} strokeWidth={2.6} />
                          </span>
                          <span>{f}</span>
                        </li>
                      ))}
                    </ul>

                    <ul className="mt-5 flex flex-1 flex-col gap-2 border-t border-line pt-4">
                      {plan.excludes.map((x) => (
                        <li key={x} className="flex items-start gap-2.5 text-xs text-ink-muted">
                          <X size={13} className="mt-0.5 shrink-0 opacity-65" />
                          <span>{x}</span>
                        </li>
                      ))}
                    </ul>

                    <a
                      href="#contact"
                      className={`mt-8 inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold tracking-tight transition-all ${
                        plan.recommended ? 'btn-accent' : 'btn-outline'
                      }`}
                    >
                      Get started
                      <ArrowUpRight size={15} />
                    </a>
                  </SpotlightCard>
                </Reveal>
              ))}
            </div>
          </div>

          <Reveal delay={0.1}>
            <p className="mx-auto mt-12 max-w-3xl text-center text-sm leading-relaxed text-ink-muted">
              All prices in {CURRENCY}. Taxes extra where applicable. Paying for a year up front
              saves {ANNUAL_PREPAY_DISCOUNT_PCT}%. Care plans are month to month otherwise. Cancel
              any time, and the site is yours either way. Not sure which fits?{' '}
              <a
                href="#contact"
                className="font-semibold text-accent-3 underline-offset-4 hover:underline"
              >
                Ask me
              </a>
              .
            </p>
          </Reveal>
        </div>
      </section>

      {/* About studio blurb */}
      <section className="relative border-t border-line px-4 py-16 sm:px-6 sm:py-24">
        <div className="mx-auto max-w-6xl">
          <Reveal>
            <SpotlightCard className="grid items-center gap-8 rounded-2xl border border-line bg-card p-6 sm:p-11 md:grid-cols-[200px_1fr] md:gap-12">
              <div className="mx-auto w-44 md:mx-0 md:w-full">
                <div className="overflow-hidden rounded-2xl border border-line-strong bg-base-2 p-1.5">
                  <ImageWithSkeleton
                    src="/aboutme.jpg"
                    alt="Brayden Coghill, a Canadian web developer"
                    wrapperClassName="aspect-square rounded-xl"
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
              <div>
                <EyebrowPill>About Me · Kelowna, BC</EyebrowPill>
                <h2 className="mt-4 font-display text-2xl font-bold tracking-[-0.03em] text-ink sm:text-4xl">
                  Built by one person, <span className="text-accent-3">not an agency.</span>
                </h2>
                <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-ink-soft sm:text-[16px]">
                  Hi, I&apos;m Brayden Coghill, a web developer based in Kelowna, BC. I build sites
                  for small businesses of every kind, working remotely with clients across Canada or
                  in person here in the Okanagan. My goal is to build sites that are not only good
                  looking, but also fast, reliable, and straightforward for you to keep using after
                  launch.
                </p>
              </div>
            </SpotlightCard>
          </Reveal>
        </div>
      </section>

      {/* Shared Contact section */}
      <Contact />
    </>
  )
}

function WorkCard({ item: w, index, compact = false }) {
  return (
    <SpotlightCard
      as="article"
      className="flex h-full flex-col rounded-2xl border border-line bg-card hover:-translate-y-1"
    >
      <a
        href={w.href}
        target="_blank"
        rel="noopener noreferrer"
        className="block border-b border-line bg-base-2 p-2.5 sm:p-3"
      >
        <BrowserFrame domain={w.domain}>
          <ImageWithSkeleton
            src={w.img}
            alt={w.alt}
            wrapperClassName="aspect-video w-full"
            className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
          />
        </BrowserFrame>
      </a>

      <div className={`flex flex-1 flex-col ${compact ? 'p-5 sm:p-6' : 'p-6 sm:p-7'}`}>
        {/* Honest disclosure label in reading order right before title */}
        {WORK_KINDS[w.kind] && (
          <span className="mb-3 inline-flex w-fit items-center rounded-full border border-line-strong bg-card-2 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.14em] text-ink-muted">
            {WORK_KINDS[w.kind]}
          </span>
        )}

        <div className="flex items-baseline justify-between gap-4">
          <h3 className="font-display text-xl font-bold tracking-[-0.02em] text-ink">{w.title}</h3>
          <span className="font-mono text-[11px] font-medium text-ink-muted tabular-nums">
            {String(index).padStart(2, '0')}
          </span>
        </div>

        <p className="mt-2.5 flex-1 text-sm leading-relaxed text-ink-soft">{w.body}</p>

        <div className="mt-5 flex flex-wrap gap-1.5">
          {(compact ? w.tags.slice(0, 4) : w.tags).map((t) => (
            <span
              key={t}
              className="rounded-full border border-line bg-card-2 px-2.5 py-0.5 font-mono text-[11px] text-ink-muted"
            >
              {t}
            </span>
          ))}
        </div>

        <div className="mt-5 border-t border-line pt-4">
          <a
            href={w.href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-ink transition-colors hover:text-accent-3"
          >
            {w.kind === 'concept' ? 'View prototype' : 'View Site'}
            <ArrowUpRight
              size={14}
              className="text-accent-3 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </a>
        </div>
      </div>
    </SpotlightCard>
  )
}

export default WebDev
