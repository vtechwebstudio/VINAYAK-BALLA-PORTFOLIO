import { useState, type FormEvent } from 'react'
import { ArrowUpRight, Mail } from 'lucide-react'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'
import { profile, socialLinks } from '../data/portfolio'

export default function Contact() {
  const [notice, setNotice] = useState('')

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    const formData = new FormData(event.currentTarget)
    const name = String(formData.get('name') ?? '').trim()
    const email = String(formData.get('email') ?? '').trim()
    const subject = String(formData.get('subject') ?? '').trim()
    const message = String(formData.get('message') ?? '').trim()
    const body = `Name: ${name}\nEmail: ${email}\n\n${message}`
    const mailto = `mailto:${profile.email}?${new URLSearchParams({
      subject,
      body,
    }).toString()}`

    setNotice(
      'Your email app should open with this message. If it does not, use the direct email link.',
    )
    window.location.assign(mailto)
  }

  return (
    <section
      id="contact"
      className="scroll-mt-20 border-b border-white/[0.06] bg-surface py-24 sm:py-28 lg:py-36"
    >
      <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-24 lg:px-12">
        <Reveal>
          <SectionHeading
            eyebrow="Get in touch"
            title={
              <>
                Let&apos;s work
                <br />
                <span className="text-accent">together.</span>
              </>
            }
            description="Have a project in mind or looking for a development partner? Let's connect and discuss how I can help."
          />

          <div className="mt-9 space-y-3">
            <a
              href={`mailto:${profile.email}`}
              className="group flex items-center gap-4 border border-white/[0.08] p-4 transition-colors hover:border-accent/40"
            >
              <span className="grid h-10 w-10 place-items-center border border-accent/25 text-accent">
                <Mail size={17} aria-hidden="true" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-[0.6rem] uppercase tracking-[0.16em] text-muted/65">
                  Email
                </span>
                <span className="mt-1 block break-all text-xs text-ivory/90 sm:text-sm">
                  {profile.email}
                </span>
              </span>
              <ArrowUpRight
                className="shrink-0 text-muted/55 transition-colors group-hover:text-accent"
                size={16}
                aria-hidden="true"
              />
            </a>
          </div>

          <div className="mt-6 flex flex-wrap gap-5">
            {socialLinks
              .filter(({ label }) => label !== 'Email')
              .map(({ label, href, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 text-xs text-muted/65 transition-colors hover:text-accent"
                >
                  <Icon size={15} aria-hidden="true" />
                  {label}
                </a>
              ))}
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <form
            onSubmit={handleSubmit}
            className="border border-white/[0.09] bg-ink p-5 sm:p-8"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="block">
                <span className="mb-2 block text-[0.65rem] font-medium uppercase tracking-[0.13em] text-muted/80">
                  Your name
                </span>
                <input
                  name="name"
                  type="text"
                  autoComplete="name"
                  required
                  maxLength={100}
                  className="min-h-12 w-full border border-white/10 bg-ink/60 px-4 text-sm text-ivory outline-none transition-colors placeholder:text-muted/45 focus:border-accent/60"
                  placeholder="Name"
                />
              </label>
              <label className="block">
                <span className="mb-2 block text-[0.65rem] font-medium uppercase tracking-[0.13em] text-muted/80">
                  Your email
                </span>
                <input
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  maxLength={254}
                  className="min-h-12 w-full border border-white/10 bg-ink/60 px-4 text-sm text-ivory outline-none transition-colors placeholder:text-muted/45 focus:border-accent/60"
                  placeholder="name@example.com"
                />
              </label>
            </div>
            <label className="mt-5 block">
              <span className="mb-2 block text-[0.65rem] font-medium uppercase tracking-[0.13em] text-muted/80">
                Subject
              </span>
              <input
                name="subject"
                type="text"
                required
                maxLength={150}
                className="min-h-12 w-full border border-white/10 bg-ink/60 px-4 text-sm text-ivory outline-none transition-colors placeholder:text-muted/45 focus:border-accent/60"
                placeholder="What would you like to discuss?"
              />
            </label>
            <label className="mt-5 block">
              <span className="mb-2 block text-[0.65rem] font-medium uppercase tracking-[0.13em] text-muted/80">
                Message
              </span>
              <textarea
                name="message"
                rows={5}
                required
                maxLength={5000}
                className="w-full resize-y border border-white/10 bg-ink/60 px-4 py-3 text-sm leading-6 text-ivory outline-none transition-colors placeholder:text-muted/45 focus:border-accent/60"
                placeholder="A little about your project..."
              />
            </label>
            <button
              type="submit"
              className="mt-6 inline-flex min-h-12 w-full items-center justify-center gap-3 bg-accent px-6 text-xs font-semibold uppercase tracking-[0.13em] text-ink transition-colors hover:bg-accent/90 sm:w-auto"
            >
              Open email draft <ArrowUpRight size={15} aria-hidden="true" />
            </button>
            <p className="mt-4 text-[0.68rem] leading-5 text-muted/55">
              This opens your email app; secure server delivery will be added in
              a later phase.
            </p>
            {notice && (
              <p role="status" className="mt-3 text-xs leading-5 text-accent">
                {notice}
              </p>
            )}
          </form>
        </Reveal>
      </div>
    </section>
  )
}
