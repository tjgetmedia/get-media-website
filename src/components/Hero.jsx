import { useEffect, useState } from 'react'
import { home } from '../data/site.js'
import { photo, srcSet } from '../data/photos.js'
import { Link } from '../router.jsx'
import { NavLinks } from './Nav.jsx'

const still = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

export default function Hero() {
  const { slides, headline } = home
  const [i, setI] = useState(0)
  const [paused, setPaused] = useState(still)
  const [seen, setSeen] = useState(1) // load slides only as they come up

  useEffect(() => {
    setSeen((n) => Math.max(n, Math.min(i + 2, slides.length)))
    if (paused) return
    const t = setTimeout(() => setI((i + 1) % slides.length), 5000)
    return () => clearTimeout(t)
  }, [i, paused, slides.length])

  const s = slides[i]
  return (
    <section className="hero">
      <div className="hero__slides" aria-hidden="true">
        {slides.slice(0, seen).map((x, n) => (
          <img
            key={x.photo}
            className={n === i ? 'is-on' : ''}
            src={photo(x.photo, 2500)}
            srcSet={srcSet(x.photo)}
            sizes="(max-aspect-ratio: 3/2) 150vh, 100vw"
            alt=""
            fetchpriority={n === 0 ? 'high' : 'low'}
            style={{ objectPosition: x.pos }}
          />
        ))}
      </div>

      <div className="hero__inner">
        <h1 className="hero__title">
          {headline.map((l) => <span key={l}>{l} </span>)}
        </h1>
        <div className="hero__foot">
          <nav className="hero__nav" aria-label="Sections"><NavLinks path="/" /></nav>
          <Link to="/contact" className="btn btn--pill hero__cta">Get in touch</Link>
          <div className="now">
            <Link to={`/work/${s.work}`} className="now__name">{s.name}</Link>
            <div className="now__ticks">
              {slides.map((x, n) => (
                <button key={x.photo} aria-label={`Show ${x.name}`} aria-current={n === i || undefined} onClick={() => setI(n)}>
                  <i key={n === i ? `on${i}${paused}` : 'off'} className={n === i ? (paused ? 'is-held' : 'is-running') : ''} />
                </button>
              ))}
              <button className="now__pause" onClick={() => setPaused(!paused)} aria-label={paused ? 'Play slideshow' : 'Pause slideshow'}>
                <svg viewBox="0 0 12 12" width="12" height="12" fill="currentColor" aria-hidden="true">
                  {paused ? <path d="M2 1l9 5-9 5z" /> : <path d="M2 1h3v10H2zM7 1h3v10H7z" />}
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
