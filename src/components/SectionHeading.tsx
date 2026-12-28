import type { ReactNode } from 'react'

type SectionHeadingProps = {
  eyebrow: string
  title: ReactNode
  description?: string
  align?: 'left' | 'center'
}

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
}: SectionHeadingProps) {
  const centered = align === 'center'

  return (
    <div className={`max-w-2xl ${centered ? 'mx-auto text-center' : ''}`}>
      <p
        className={`mb-5 inline-flex items-center gap-3 text-[0.68rem] font-semibold uppercase tracking-[0.24em] text-accent ${centered ? 'justify-center' : ''}`}
      >
        <span className="h-px w-8 bg-accent/70" aria-hidden="true" />
        {eyebrow}
      </p>
      <h2 className="font-display text-4xl leading-[1.08] tracking-[-0.045em] text-ivory sm:text-5xl md:text-6xl">
        {title}
      </h2>
      {description && (
        <p className="mt-6 max-w-xl text-sm leading-7 text-muted/80 sm:text-base">
          {description}
        </p>
      )}
    </div>
  )
}
