import { asset, profile, resumePage, resumes } from '../data/content'
import { SectionHead } from '../components/SectionHead'
import { Reveal } from '../components/Reveal'
import { Link } from '../router'
import { ArrowIcon, ArrowUpRight, DownloadIcon, LinkedInIcon } from '../components/Icons'
import '../sections/resume.css'

export function ResumePage() {
  return (
    <div className="page resume-page">
      <section className="section" aria-labelledby="resume-title">
        <div className="container">
          <SectionHead id="resume-title" index="06" label="Résumé" level={1} title={resumePage.title} lead={resumePage.lead} split />

          <ul className="rgrid">
            {resumes.map((r, i) => {
              const href = asset(r.file)
              return (
                <Reveal as="li" key={r.id} delay={(i % 4) * 70} className="rcard">
                  <a className="rcard__paper" href={href} target="_blank" rel="noopener" tabIndex={-1} aria-hidden="true">
                    <img
                      src={asset(`resume/preview/${r.id}.webp`)}
                      alt=""
                      width={560}
                      height={724}
                      loading={i < 2 ? 'eager' : 'lazy'}
                      fetchPriority={i === 0 ? 'high' : undefined}
                      decoding="async"
                    />
                  </a>
                  <div className="rcard__body">
                    <span className="rcard__num">0{i + 1}</span>
                    <h2 className="rcard__title">{r.label}</h2>
                    <p className="rcard__focus">{r.focus}</p>
                    <p className="rcard__best">{r.bestFor}</p>
                    <div className="rcard__actions">
                      <a href={href} download className="btn btn--primary btn--sm">
                        <DownloadIcon size={15} /> Download PDF
                        <span className="sr-only"> — {r.label} résumé</span>
                      </a>
                      <a href={href} target="_blank" rel="noopener" className="rcard__open">
                        Open
                        <span className="sr-only"> the {r.label} résumé (opens in a new tab)</span>
                        <ArrowUpRight size={14} />
                      </a>
                    </div>
                  </div>
                </Reveal>
              )
            })}
          </ul>

          <Reveal className="cta-band dark rcta" delay={80}>
            <div>
              <h2>
                Questions about <span>my experience?</span>
              </h2>
              <p>I’m happy to walk you through any project or role — and to send a version tailored to your opening.</p>
            </div>
            <div className="cta-band__actions">
              <Link to="/contact" className="btn btn--accent">
                Contact me
                <ArrowIcon />
              </Link>
              <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="btn btn--ghost">
                <LinkedInIcon size={16} /> LinkedIn
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  )
}
