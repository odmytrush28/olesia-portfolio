import type { ReactNode } from 'react'
import { hobbies } from '../data/content'
import { SectionHead } from '../components/SectionHead'
import { Reveal } from '../components/Reveal'
import { CreativeStudio } from '../sections/CreativeStudio'
import { Travel } from '../sections/Travel'
import { Link } from '../router'
import { ArrowIcon, DownloadIcon } from '../components/Icons'
import '../sections/hobbies.css'

const svg = (children: ReactNode) => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {children}
  </svg>
)
const ICONS: Record<string, ReactNode> = {
  reading: svg(
    <>
      <path d="M3 5.5C5.5 4 8.5 4 12 6c3.5-2 6.5-2 9-.5V19c-2.5-1.5-5.5-1.5-9 .5-3.5-2-6.5-2-9-.5V5.5Z" />
      <path d="M12 6v13.5" />
    </>,
  ),
  active: svg(
    <>
      <path d="m3 20 6-10 4 6 2-3 6 7H3Z" />
      <circle cx="16.5" cy="6" r="2" />
    </>,
  ),
  events: svg(
    <>
      <rect x="3.5" y="5" width="17" height="15" rx="3" />
      <path d="M3.5 10h17M8 3v4M16 3v4" />
      <path d="m10 14.5 1.5 1.5 3-3" />
    </>,
  ),
  creative: svg(
    <>
      <path d="M12 3a9 9 0 1 0 0 18c1.2 0 1.8-.9 1.4-1.9-.5-1.2.3-2.4 1.6-2.4H17a4 4 0 0 0 4-4c0-5.2-4-9.7-9-9.7Z" />
      <circle cx="7.5" cy="11" r="1.2" />
      <circle cx="10.5" cy="7" r="1.2" />
      <circle cx="15" cy="7.5" r="1.2" />
    </>,
  ),
}

/** Smooth jump to a section on this page (no page change). */
function jump(id: string) {
  const el = document.getElementById(id)
  if (!el) return
  const nav = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--nav-h')) || 76
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - nav - 12, behavior: reduced ? 'auto' : 'smooth' })
  el.focus({ preventScroll: true })
}

export function HobbiesPage() {
  const reading = hobbies.cards.find((c) => c.id === 'reading')!
  const active = hobbies.cards.find((c) => c.id === 'active')!
  return (
    <div className="page hobbies-page">
      <section className="section hobbies-head" aria-labelledby="hobbies-title">
        <div className="container">
          <SectionHead id="hobbies-title" index="05" label="My hobbies" level={1} title={hobbies.title} lead={hobbies.lead} split />
          <Reveal as="nav" className="hjump" aria-label="Hobbies on this page" delay={80}>
            {hobbies.index.map((h, i) => (
              <button key={h.id} type="button" onClick={() => jump(h.id)}>
                <span>0{i + 1}</span>
                {h.label}
              </button>
            ))}
          </Reveal>
        </div>
      </section>

      <CreativeStudio>
        <Reveal className="aikit" delay={60}>
          <h3 className="aikit__title">{hobbies.aiToolkit.title}</h3>
          <ul className="aikit__list">
            {hobbies.aiToolkit.items.map((it, i) => (
              <li key={it.name} style={{ ['--i' as string]: i }}>
                <b>{it.name}</b>
                <span>{it.text}</span>
              </li>
            ))}
          </ul>
        </Reveal>
      </CreativeStudio>

      <Travel />

      <section className="section section--alt hobbies-more" aria-labelledby="more-title">
        <div className="container">
          <SectionHead id="more-title" index="05.C" label="Everyday" title={['Books, energy', '*and people.*']} split />
          <ul className="hcards">
            <Reveal as="li" className="hcard" id="reading" tabIndex={-1}>
              <span className="hcard__icon">{ICONS.reading}</span>
              <span className="hcard__num">03</span>
              <h3>{reading.title}</h3>
              <p>{reading.text}</p>
            </Reveal>
            <Reveal as="li" className="hcard" id="active" tabIndex={-1} delay={80}>
              <span className="hcard__icon">{ICONS.active}</span>
              <span className="hcard__num">04</span>
              <h3>{active.title}</h3>
              <p>{active.text}</p>
            </Reveal>
            <Reveal as="li" className="hcard hcard--dark" id="events" tabIndex={-1}>
              <span className="hcard__icon">{ICONS.events}</span>
              <span className="hcard__num">05</span>
              <h3>{hobbies.events.title}</h3>
              <p>{hobbies.events.text}</p>
              <ul className="hcard__links">
                {hobbies.events.examples.map((e) => (
                  <li key={e.title}>
                    <Link to={e.to}>
                      <b>{e.title}</b>
                      <span>{e.text}</span>
                      <ArrowIcon size={15} />
                    </Link>
                  </li>
                ))}
              </ul>
            </Reveal>
            <Reveal as="li" className="hcard" id="creative" tabIndex={-1} delay={80}>
              <span className="hcard__icon">{ICONS.creative}</span>
              <span className="hcard__num">06</span>
              <h3>{hobbies.creative.title}</h3>
              <p>{hobbies.creative.text}</p>
              <ul className="hcard__tools" aria-label="Tools">
                {hobbies.creative.tools.map((tool) => (
                  <li key={tool}>{tool}</li>
                ))}
              </ul>
            </Reveal>
          </ul>

          <Reveal className="cta-band dark hobbies-cta" delay={80}>
            <div>
              <h2>
                Now the <span>professional side.</span>
              </h2>
              <p>See my experience on one page — or get in touch.</p>
            </div>
            <div className="cta-band__actions">
              <Link to="/resume" className="btn btn--accent">
                <DownloadIcon size={16} /> Résumé
              </Link>
              <Link to="/contact" className="btn btn--ghost">
                Contact me
                <ArrowIcon />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  )
}
