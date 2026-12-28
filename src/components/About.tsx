import { GraduationCap, Sparkles } from 'lucide-react'
import { profile } from '../data/portfolio'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'

export default function About() {
  return (
    <section
      id="about"
      className="scroll-mt-20 border-b border-white/[0.06] bg-surface py-24 sm:py-28 lg:py-36"
    >
      <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-24 lg:px-12">
        <Reveal>
          <SectionHeading eyebrow="A little about me" title="Curious by nature. Builder by practice." />
        </Reveal>

        <Reveal delay={0.08} className="lg:pt-12">
          <div className="space-y-5 text-sm leading-7 text-muted/80 sm:text-base sm:leading-8">
            <p>
              I&apos;m {profile.name}, a B.Tech student specializing
              in Computer Science and Engineering (Artificial Intelligence &amp;
              Data Science).
            </p>
            <p>
              I&apos;m passionate about full-stack web development, modern UI/UX,
              and AI integration. I enjoy building practical digital solutions,
              learning emerging technologies, and continuously improving my
              development skills.
            </p>
            <p>
              My goal is to build scalable web applications and intelligent
              software solutions.
            </p>
          </div>

          <div className="mt-9 grid gap-3 sm:grid-cols-2">
            <div className="border border-white/[0.08] bg-white/[0.02] p-5">
              <GraduationCap className="mb-5 text-accent" size={20} aria-hidden="true" />
              <p className="text-[0.62rem] uppercase tracking-[0.16em] text-muted/65">
                Education
              </p>
              <p className="mt-2 text-sm text-ivory">B.Tech · Computer Science</p>
              <p className="mt-1 text-xs text-muted/65">AI &amp; Data Science</p>
            </div>
            <div className="border border-white/[0.08] bg-white/[0.02] p-5">
              <Sparkles className="mb-5 text-accent" size={20} aria-hidden="true" />
              <p className="text-[0.62rem] uppercase tracking-[0.16em] text-muted/65">
                Areas of interest
              </p>
              <p className="mt-2 text-sm text-ivory">Web products &amp; AI</p>
              <p className="mt-1 text-xs text-muted/65">Practical, thoughtful software</p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
