import { useState } from 'react'
import { hobbies } from '../data/content'
import { usMap, worldMap } from '../data/travelMap'
import { SectionHead } from '../components/SectionHead'
import { Reveal } from '../components/Reveal'
import { CountUp } from '../components/CountUp'

const t = hobbies.travel

/** Hover previews, click/tap pins the highlight; the list is the accessible version of the map. */
function useHighlight() {
  const [hover, setHover] = useState<string | null>(null)
  const [pinned, setPinned] = useState<string | null>(null)
  const active = hover ?? pinned
  const bind = (key: string) => ({
    onMouseEnter: () => setHover(key),
    onMouseLeave: () => setHover(null),
    onFocus: () => setHover(key),
    onBlur: () => setHover(null),
    onClick: () => setPinned((p) => (p === key ? null : key)),
    'aria-pressed': pinned === key,
  })
  return { active, bind }
}

function WorldMap() {
  const { active, bind } = useHighlight()
  return (
    <div className={`tmap tmap--world${active ? ' has-active' : ''}`}>
      <svg className="tmap__svg" viewBox={`-1 -1 ${worldMap.w + 2} ${worldMap.h + 2}`} role="img" aria-labelledby="world-map-title">
        <title id="world-map-title">World map with the 14 countries I’ve visited highlighted</title>
        <path className="tmap__land" d={worldMap.land} />
        {Object.entries(worldMap.visited).map(([code, d]) => (
          <path key={code} className={`tmap__visited${active === code ? ' is-active' : ''}`} d={d} />
        ))}
        {active && worldMap.centers[active] && (
          <g className="tmap__focus" key={active} transform={`translate(${worldMap.centers[active][0]} ${worldMap.centers[active][1]})`}>
            <circle className="tmap__ring" r={active === '840' ? 9 : 3.2} />
            <circle className="tmap__ring tmap__ring--pulse" r={active === '840' ? 9 : 3.2} />
          </g>
        )}
      </svg>
      <ul className="tchips" aria-label="Countries I’ve visited">
        {t.countries.map((c) => (
          <li key={c.code}>
            <button type="button" className={active === c.code ? 'is-active' : undefined} {...bind(c.code)}>
              {c.name}
              {c.note && <small>{c.note}</small>}
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}

function UsMap() {
  const { active, bind } = useHighlight()
  const places = t.states.flatMap((s) => s.places.map((p) => ({ ...p, state: s.code })))
  const activeState = active?.startsWith('s:') ? active.slice(2) : places.find((p) => `p:${p.pin}` === active)?.state
  return (
    <div className={`tmap tmap--us${active ? ' has-active' : ''}`}>
      <div className="tmap__canvas">
        <svg className="tmap__svg" viewBox={`0 0 ${usMap.w} ${usMap.h}`} role="img" aria-labelledby="us-map-title">
          <title id="us-map-title">Map of the United States with the 11 states I’ve visited highlighted</title>
          <path className="tmap__land" d={usMap.land} />
          {Object.entries(usMap.visited).map(([code, d]) => (
            <path key={code} className={`tmap__visited${activeState === code ? ' is-active' : ''}`} d={d} />
          ))}
        </svg>
        {places.map((p) => {
          const [x, y] = usMap.pins[p.pin]
          const on = active === `p:${p.pin}`
          return (
            <span
              key={p.pin}
              className={`tpin${on ? ' is-active' : ''}${p.park ? ' tpin--park' : ''}${p.pin === 'palatine' ? ' tpin--home' : ''}`}
              style={{ left: `${x}%`, top: `${y}%` }}
              aria-hidden="true"
            >
              <i />
              <b>{p.pin === 'palatine' ? 'Home' : p.name}</b>
            </span>
          )
        })}
      </div>
      <ul className="tstates" aria-label="U.S. states and places I’ve visited">
        {t.states.map((s) => (
          <li key={s.code}>
            <button type="button" className={`tstates__state${activeState === s.code ? ' is-active' : ''}`} {...bind(`s:${s.code}`)}>
              {s.name}
            </button>
            {s.places.length > 0 && (
              <ul className="tstates__places">
                {s.places.map((p) => (
                  <li key={p.pin}>
                    <button type="button" className={active === `p:${p.pin}` ? 'is-active' : undefined} {...bind(`p:${p.pin}`)}>
                      {p.name}
                      {p.park && <small> · national park</small>}
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </li>
        ))}
      </ul>
    </div>
  )
}

export function Travel() {
  return (
    <section id="travel" tabIndex={-1} className="section travel" aria-labelledby="travel-title">
      <div className="container">
        <SectionHead id="travel-title" index="05.B" label="Travel" title={t.title} lead={t.lead} split />
        <Reveal as="ul" className="tstats" delay={60}>
          {t.stats.map((s) => (
            <li key={s.label}>
              <CountUp value={s.value} className="tstats__value" />
              <span>{s.label}</span>
            </li>
          ))}
        </Reveal>
        <Reveal className="travel__block" delay={80}>
          <h3 className="travel__subhead">
            <span>Around the world</span> Select a country to find it on the map
          </h3>
          <WorldMap />
        </Reveal>
        <Reveal className="travel__block" delay={80}>
          <h3 className="travel__subhead">
            <span>Across the U.S.</span> From home in Illinois to the West Coast and its national parks
          </h3>
          <UsMap />
        </Reveal>
      </div>
    </section>
  )
}
