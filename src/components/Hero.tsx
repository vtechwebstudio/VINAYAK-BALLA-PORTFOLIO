import { motion, useReducedMotion } from 'framer-motion'
import { ArrowDown, ArrowRight } from 'lucide-react'
import { profile, socialLinks } from '../data/portfolio'

type ProfilePhotoProps = {
  compact?: boolean
}

function ProfilePhoto({ compact = false }: ProfilePhotoProps) {
  const prefersReducedMotion = useReducedMotion()
  const photoClass = compact
    ? 'relative isolate w-[36vw] max-w-[140px] shrink-0 sm:hidden'
    : 'relative isolate mx-auto hidden w-full max-w-[390px] sm:block lg:mr-2'
  const mintGlowClass = compact
    ? 'pointer-events-none absolute -inset-[20%] rounded-full opacity-80 blur-[16px]'
    : 'pointer-events-none absolute -inset-[12%] rounded-full opacity-80 blur-[42px]'
  const lemonGlowClass = compact
    ? 'pointer-events-none absolute -inset-[18%] rounded-full opacity-70 blur-[13px]'
    : 'pointer-events-none absolute -inset-[10%] rounded-full opacity-70 blur-[34px]'
  const photoFrameClass = compact
    ? 'relative z-10 aspect-square w-full overflow-hidden rounded-full border border-[#7FFFD4]/35 bg-surface shadow-[0_0_0_1px_rgba(127,255,212,0.32),0_0_12px_2px_rgba(127,255,212,0.42),0_0_24px_5px_rgba(183,255,50,0.32)]'
    : 'relative z-10 aspect-square w-full overflow-hidden rounded-full border border-[#7FFFD4]/35 bg-surface shadow-[0_0_0_1px_rgba(127,255,212,0.32),0_0_22px_3px_rgba(127,255,212,0.42),0_0_46px_10px_rgba(183,255,50,0.32)]'

  return (
    <motion.div
      initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.97 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.8, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
      className={photoClass}
    >
      <div
        className={mintGlowClass}
        style={{
          background:
            'radial-gradient(circle at 32% 38%, rgba(127,255,212,0.64), transparent 60%)',
        }}
        aria-hidden="true"
      />
      <div
        className={lemonGlowClass}
        style={{
          background:
            'radial-gradient(circle at 68% 65%, rgba(183,255,50,0.58), transparent 60%)',
        }}
        aria-hidden="true"
      />
      <div className={photoFrameClass}>
        <div
          className="absolute inset-0 opacity-80"
          aria-hidden="true"
          style={{
            background:
              'radial-gradient(circle at 50% 34%, rgba(183,255,50,0.07), transparent 42%), linear-gradient(145deg, transparent 40%, rgba(183,255,50,0.025))',
          }}
        />
        <img
          src="/images/profile.webp"
          alt="Profile photograph of VINAYAK BALLA"
          className="absolute inset-0 h-full w-full scale-[1.18] rounded-full object-cover object-[center_29%]"
        />
      </div>
    </motion.div>
  )
}

export default function Hero() {
  const prefersReducedMotion = useReducedMotion()

  return (
    <section
      id="home"
      className="relative isolate flex min-h-[min(900px,100svh)] scroll-mt-20 items-center overflow-hidden border-b border-white/[0.06] pt-24"
    >
      <div
        className="pointer-events-none absolute inset-0 -z-10 opacity-70"
        aria-hidden="true"
        style={{
          background:
            'radial-gradient(ellipse at 79% 38%, rgba(183,255,50,0.055), transparent 34%), linear-gradient(90deg, transparent 49.9%, rgba(255,255,255,0.025) 50%, transparent 50.1%)',
        }}
      />
      <div className="mx-auto grid w-full max-w-7xl items-center gap-14 px-5 py-16 sm:px-8 md:py-24 lg:grid-cols-[1.15fr_0.85fr] lg:gap-20 lg:px-12 lg:py-20">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="mb-7 inline-flex items-center gap-3 text-[0.66rem] font-semibold uppercase tracking-[0.24em] text-accent">
            <span className="h-px w-8 bg-accent" aria-hidden="true" />
            Developer portfolio
          </p>
          <div className="flex items-center justify-between gap-1 sm:block">
            <h1 className="max-w-4xl whitespace-nowrap font-display text-[clamp(1.55rem,7.2vw,2rem)] leading-[0.94] tracking-[-0.06em] text-ivory sm:text-[clamp(3.2rem,8vw,6.6rem)]">
              VINAYAK
              <span className="mt-1 block text-accent">BALLA</span>
            </h1>
            <ProfilePhoto compact />
          </div>
          <p className="mt-7 text-xs font-medium uppercase tracking-[0.17em] text-muted sm:text-sm">
            {profile.title}
          </p>
          <p className="mt-6 max-w-xl text-sm leading-7 text-muted/80 sm:text-base sm:leading-8">
            {profile.intro}
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a
              href="#projects"
              className="inline-flex min-h-12 items-center justify-center gap-3 bg-accent px-6 text-xs font-semibold uppercase tracking-[0.13em] text-ink transition-colors hover:bg-accent/90"
            >
              View my projects <ArrowRight size={15} aria-hidden="true" />
            </a>
            <a
              href="#contact"
              className="inline-flex min-h-12 items-center justify-center border border-white/15 px-6 text-xs font-semibold uppercase tracking-[0.13em] text-ivory transition-colors hover:border-accent/70 hover:text-accent"
            >
              Contact me
            </a>
          </div>

          <div className="mt-11 flex flex-wrap items-center gap-x-6 gap-y-3">
            {socialLinks.map(({ label, href, icon: Icon }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith('http') ? '_blank' : undefined}
                rel={href.startsWith('http') ? 'noreferrer' : undefined}
                className="inline-flex items-center gap-2 text-xs text-muted/65 transition-colors hover:text-accent"
              >
                <Icon size={15} aria-hidden="true" />
                {label}
              </a>
            ))}
          </div>
        </motion.div>

        <ProfilePhoto />
      </div>

      <a
        href="#about"
        className="absolute bottom-7 left-1/2 hidden -translate-x-1/2 items-center gap-2 text-[0.6rem] uppercase tracking-[0.22em] text-muted/55 transition-colors hover:text-accent lg:flex"
      >
        Scroll to explore <ArrowDown size={13} aria-hidden="true" />
      </a>
    </section>
  )
}
