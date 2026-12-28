import { ArrowUpRight, Code2 } from 'lucide-react'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'
import { projects } from '../data/portfolio'

export default function Projects() {
  return (
    <section
      id="projects"
      className="scroll-mt-20 border-b border-white/[0.06] bg-surface py-24 sm:py-28 lg:py-36"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading
              eyebrow="Selected work"
              title="Projects, in progress."
              description="A few repositories to start with. Descriptions, technologies, update dates, and demos will come from GitHub in a later phase—not from guesses."
            />
            <a
              href="https://github.com/vtechwebstudio"
              target="_blank"
              rel="noreferrer"
              className="mb-1 inline-flex shrink-0 items-center gap-2 text-xs font-semibold uppercase tracking-[0.13em] text-accent transition-colors hover:text-ivory"
            >
              All repositories <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          </div>
        </Reveal>

        <div className="mt-14 grid auto-rows-[1fr] gap-4 md:grid-cols-3">
          {projects.map(({ name, description, sourceUrl, liveUrl, index }, position) => (
            <Reveal key={name} delay={position * 0.07} className="h-full">
              <article className="group relative flex h-full min-h-[270px] flex-col overflow-hidden border border-white/[0.08] bg-ink p-6 transition-all duration-300 hover:-translate-y-1 hover:border-accent/45 sm:p-7">
                <span
                  className="pointer-events-none absolute -right-3 -top-8 font-display text-[8rem] leading-none text-white/[0.025] transition-colors group-hover:text-accent/[0.07]"
                  aria-hidden="true"
                >
                  {index}
                </span>
                <div className="relative flex items-center justify-between">
                  <span                   className="inline-flex items-center gap-2 text-[0.62rem] font-semibold uppercase tracking-[0.17em] text-accent">
                    <Code2 size={14} aria-hidden="true" />
                    Repository
                  </span>
                  <ArrowUpRight
                    className="text-muted/55 transition-colors group-hover:text-accent"
                    size={17}
                    aria-hidden="true"
                  />
                </div>
                <h3 className="relative mt-12 break-words font-display text-3xl tracking-[-0.035em] text-ivory sm:text-[2rem]">
                  {name}
                </h3>
                <p className="relative mt-3 max-w-xs text-xs leading-6 text-muted/65">
                  {description ??
                    'Repository metadata will be connected in the GitHub integration phase.'}
                </p>
                <div className="relative mt-auto flex flex-wrap items-center gap-x-4 gap-y-3 pt-8">
                  {liveUrl ? (
                    <a
                      href={liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 text-[0.65rem] font-semibold uppercase tracking-[0.14em] text-accent transition-colors hover:text-ivory"
                    >
                      Live Demo <ArrowUpRight size={13} aria-hidden="true" />
                    </a>
                  ) : (
                    <span className="text-[0.65rem] font-semibold uppercase tracking-[0.14em] text-muted/65">
                      Not deployed yet
                    </span>
                  )}
                  <a
                    href={sourceUrl}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`Open ${name} source code on GitHub`}
                    className="inline-flex items-center gap-2 text-[0.65rem] font-semibold uppercase tracking-[0.14em] text-muted transition-colors hover:text-accent"
                  >
                    Source Code <ArrowUpRight size={13} aria-hidden="true" />
                  </a>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
