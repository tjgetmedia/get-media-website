import { categories, projects } from '../data/site.js'
import { Link } from '../router.jsx'
import Masonry from '../components/Masonry.jsx'
import VideoTile, { hasVideo } from '../components/VideoTile.jsx'

export default function Project({ project: p, setView }) {
  const sib = projects.filter((x) => x.category === p.category)
  const next = sib[(sib.indexOf(p) + 1) % sib.length]
  const cat = categories.find((c) => c.slug === p.category)
  const shots = (p.gallery || p.stills || []).map((g) => ({ photo: g, title: p.name }))
  return (
    <article className="page">
      <header className="wrap">
        <Link to={`/portfolio/${p.category}`} className="more more--back">{cat?.name}</Link>
        <h1 className="h1">{p.name}</h1>
        {p.tagline && <p className="lead">{p.tagline}</p>}
        <ul className="tags">{p.services.map((s) => <li key={s}>{s}</li>)}</ul>
        {p.client && <p className="client">{p.client}</p>}
        {p.credits && <dl className="credits">{p.credits.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>}
      </header>
      {p.parts?.filter((x) => hasVideo(x.video)).map((x) => (
        <section className="wrap part" key={x.title}>
          <VideoTile big video={x.video} title={x.title} onPlay={() => setView({ items: [{ video: x.video, title: x.title }], i: 0 })} />
          {(x.story || x.details.length > 0 || p.parts.length > 1) && (
            <div className="part__text">
              <div><h2 className="h2">{x.title}</h2>{x.story && <p>{x.story}</p>}</div>
              <dl>{x.details.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
            </div>
          )}
        </section>
      ))}
      {shots.length > 0 && <section className="wrap block"><h2 className="h2">{p.photosHeading || (p.stills ? 'Stills' : 'Photos')}</h2><Masonry items={shots} setView={setView} /></section>}
      <nav className="wrap nextup" aria-label="Next project">
        <Link to={`/work/${next.slug}`}><span>Next project</span><strong>{next.name}</strong></Link>
      </nav>
    </article>
  )
}
