import { ArrowUpRight } from 'lucide-react'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'
import { services } from '../data/portfolio'

export default function Services() {
  return (
    <section
      id="services"
      className="scroll-mt-20 border-b border-white/[0.06] py-24 sm:py-28 lg:py-36"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <Reveal>
          <SectionHeading
            eyebrow="What I do"
            title="Good work starts with a clear problem."
            description="Areas I’m interested in helping with—approached with curiosity, care, and an honest conversation about the scope."
          />
        </Reveal>

        <div className="mt-12 border-t border-white/[0.1]">
          {services.map(({ title, description, icon: Icon, number }, index) => (
            <Reveal key={title} delay={index * 0.025}>
              <article className="group grid gap-4 border-b border-white/[0.1] py-6 transition-colors hover:bg-white/[0.015] sm:grid-cols-[4rem_1fr_auto] sm:items-center sm:gap-7 sm:py-7">
                <span className="font-display text-lg text-accent/75">{number}</span>
                <div className="grid gap-2 md:grid-cols-[minmax(220px,0.8fr)_1.2fr] md:items-center md:gap-8">
                  <h3 className="flex items-center gap-3 text-base font-medium text-ivory sm:text-lg">
                    <Icon
                      size={17}
                      className="shrink-0 text-accent/80"
                      strokeWidth={1.5}
                      aria-hidden="true"
                    />
                    {title}
                  </h3>
                  <p className="max-w-xl text-xs leading-6 text-muted/65 sm:text-sm">
                    {description}
                  </p>
                </div>
                <ArrowUpRight
                  className="hidden text-muted/55 transition-colors group-hover:text-accent sm:block"
                  size={17}
                  aria-hidden="true"
                />
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
