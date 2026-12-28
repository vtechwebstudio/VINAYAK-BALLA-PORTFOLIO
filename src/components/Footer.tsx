import { ArrowUpRight, ArrowUp } from 'lucide-react'
import { profile, socialLinks } from '../data/portfolio'

export default function Footer() {
  return (
    <footer className="bg-ink">
      <div className="mx-auto max-w-7xl px-5 py-9 sm:px-8 lg:px-12">
        <div className="flex flex-col gap-7 border-b border-white/[0.08] pb-8 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <a href="#home" className="font-display text-xl text-ivory">
              {profile.name}
            </a>
            <p className="mt-2 text-[0.65rem] uppercase tracking-[0.14em] text-muted/65">
              {profile.title}
            </p>
          </div>

          <div className="flex flex-wrap gap-x-5 gap-y-3">
            {socialLinks.map(({ label, href, icon: Icon }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith('http') ? '_blank' : undefined}
                rel={href.startsWith('http') ? 'noreferrer' : undefined}
                className="inline-flex items-center gap-2 text-xs text-muted/65 transition-colors hover:text-accent"
              >
                <Icon size={14} aria-hidden="true" />
                {label}
                {href.startsWith('http') && (
                  <ArrowUpRight size={11} aria-hidden="true" />
                )}
              </a>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-4 pt-6 text-[0.65rem] text-muted/55 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {profile.name}. All rights reserved.</p>
          <a
            href="#home"
            className="inline-flex w-fit items-center gap-2 uppercase tracking-[0.13em] transition-colors hover:text-accent"
          >
            Back to top <ArrowUp size={13} aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  )
}
