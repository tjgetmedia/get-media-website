import { films, home, projects } from '../data/site.js'
import { Link } from '../router.jsx'
import VideoTile, { hasVideo } from '../components/VideoTile.jsx'

const from = (cat) =>
  projects.filter((p) => p.category === cat).flatMap((p) =>
    (p.parts || []).filter((x) => hasVideo(x.video)).map((x) => ({
      video: x.video,
      title: p.name,
      note: cat === 'weddings' ? 'Wedding film' : x.title,
    }))
  )

export default function Video({ setView }) {
  const f = home.feature
  const film = { video: f.video, title: f.title }
  const grid = (items) => (
    <div className="vids">
      {items.map((x, i) => <VideoTile key={x.title + x.note} {...x} onPlay={() => setView({ items, i })} />)}
    </div>
  )
  return (
    <div className="dark page">
      <section className="wrap">
        <h1 className="h1">Video</h1>
        <VideoTile big {...film} onPlay={() => setView({ items: [film], i: 0 })} />
        <div className="reel__foot">
          <h2>{f.title}</h2>
          <p>{f.note}</p>
          <Link to={`/work/${f.page}`} className="more">About the film</Link>
        </div>
      </section>
      <section className="wrap block"><h2 className="h2">Client work</h2>{grid([home.reel, ...from('businesses')])}</section>
      <section className="wrap block"><h2 className="h2">Weddings</h2>{grid(from('weddings'))}</section>
      <section className="wrap block">
        <h2 className="h2">Original films</h2>
        <ul className="films">
          {films.map((f) => (
            <li key={f.name}>
              <h3>{f.page ? <Link to={`/work/${f.page}`}>{f.name}</Link> : f.name}</h3>
              <p>{f.kind}{f.award && <strong>{f.award}</strong>}</p>
              {hasVideo(f.video) && <button className="btn btn--pill" onClick={() => setView({ items: [{ video: f.video, title: f.name }], i: 0 })}>Watch</button>}
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}
