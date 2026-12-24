import { reasons, team } from '../data/site.js'
import { photo, srcSet } from '../data/photos.js'

export default function About() {
  return (
    <div className="page">
      <section className="wrap">
        <h1 className="h1">About</h1>
        <p className="lead">
          A small, hands-on crew with cinema cameras, lighting, audio, and drone. The people on your first call are the
          ones on set and in the edit.
        </p>
        <img className="wide" src={photo('derby-crew', 2500)} srcSet={srcSet('derby-crew')} sizes="100vw" alt="A GET Media camera operator filming with a support rig at the Soap Box Derby" />
      </section>
      <section className="wrap block">
        <h2 className="h2">The team</h2>
        <ul className="team">
          {team.map((t) => (
            <li key={t.name}>
              <img src={photo(t.photo, 1000)} srcSet={srcSet(t.photo)} sizes="(max-width: 640px) 90vw, 40vw" alt={t.name} loading="lazy" style={{ objectPosition: t.pos }} />
              <h3>{t.name}</h3>
              <p>{t.role}</p>
            </li>
          ))}
        </ul>
      </section>
      <section className="wrap block">
        <h2 className="h2">Why brands work with us</h2>
        <dl className="svc">{reasons.map((r) => <div key={r.title}><dt>{r.title.replace(/\.$/, '')}</dt><dd>{r.copy}</dd></div>)}</dl>
      </section>
    </div>
  )
}
