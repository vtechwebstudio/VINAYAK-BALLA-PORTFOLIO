import Reveal from './Reveal'
import SectionHeading from './SectionHeading'
import { skillGroups } from '../data/portfolio'

export default function Skills() {
  return (
    <section
      id="skills"
      className="scroll-mt-20 border-b border-white/[0.06] py-24 sm:py-28 lg:py-36"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <Reveal>
          <SectionHeading
            eyebrow="Technical skills"
            title="A focused, growing toolkit."
            description="The technologies shown here are the ones used to build this portfolio. More skills can be added as they are confirmed."
          />
        </Reveal>

        <div className="mt-14 grid gap-4 md:grid-cols-3">
          {skillGroups.map(({ title, context, icon: Icon, skills }, index) => (
            <Reveal key={title} delay={index * 0.07}>
              <article className="group h-full border border-white/[0.08] bg-surface/65 p-6 transition-colors hover:border-accent/35 hover:bg-surface sm:p-7">
                <div className="flex items-start justify-between">
                  <span className="grid h-11 w-11 place-items-center border border-accent/25 text-accent transition-colors group-hover:bg-accent group-hover:text-ink">
                    <Icon size={19} strokeWidth={1.5} aria-hidden="true" />
                  </span>
                  <span className="font-display text-2xl text-white/15">
                    0{index + 1}
                  </span>
                </div>
                <h3 className="mt-8 text-lg font-medium text-ivory">{title}</h3>
                <p className="mt-1 text-xs text-muted/65">{context}</p>
                <ul className="mt-6 flex flex-wrap gap-2">
                  {skills.map((skill) => (
                    <li
                      key={skill}
                      className="border border-white/[0.09] px-3 py-2 text-[0.68rem] text-muted"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
