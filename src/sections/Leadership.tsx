import { leadership } from '../data/content'
import { SectionHead } from '../components/SectionHead'
import { Reveal } from '../components/Reveal'
import { Link } from '../router'
import { ArrowIcon } from '../components/Icons'
import './leadership.css'

/** Experience page: leadership moments and personal growth (#/experience/leadership). */
export function Leadership() {
  return (
    <section id="leadership" className="section section--alt lead-sec" aria-labelledby="leadership-title">
      <div className="container">
        <SectionHead
          id="leadership-title"
          index="03.A"
          label="Leadership & growth"
          title={['Stepping up,', '*then stepping forward.*']}
          lead="The moments where I led, hosted or pushed myself further — at i.c.stars and long before it."
          split
        />
        <ol className="lead-list">
          {leadership.map((item, i) => (
            <Reveal as="li" key={item.id} delay={(i % 2) * 90} className={`lcard lcard--${item.id}`}>
              <div className="lcard__top">
                <span className="lcard__num">0{i + 1}</span>
                <span className="lcard__when">{item.when}</span>
              </div>
              <h3 className="lcard__title">{item.title}</h3>
              <p className="lcard__org">{item.org}</p>
              <ul className="lcard__tags" aria-label="Focus">
                {item.tags.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
              <p className="lcard__text">{item.text}</p>
              {item.bullets && (
                <ul className="lcard__bullets">
                  {item.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              )}
              {item.keySkills && (
                <p className="lcard__skills">
                  <b>Key skills</b> {item.keySkills.join(' · ')}
                </p>
              )}
              {item.to && (
                <Link to={item.to} className="lcard__link">
                  {item.linkLabel}
                  <ArrowIcon size={15} />
                </Link>
              )}
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}
