import { home, process, projects, retainer } from '../data/site.js'
import { Link } from '../router.jsx'
import Hero from '../components/Hero.jsx'
import Accordion from '../components/Accordion.jsx'
import Clients from '../components/Clients.jsx'
import Card from '../components/Card.jsx'
import VideoTile from '../components/VideoTile.jsx'

export default function Home({ setView }) {
  const f = home.feature
  const film = { video: f.video, title: f.title }
  return (
    <>
      <Hero />
      <section className="dark reel">
        <div className="wrap">
          <h2 className="h2">{f.heading}</h2>
          <VideoTile big {...film} onPlay={() => setView({ items: [film], i: 0 })} />
          <div className="reel__foot">
            <h3>{f.title}</h3>
            <p>{f.note}</p>
            <Link to={`/work/${f.page}`} className="more">About the film</Link>
          </div>
        </div>
      </section>
      <section className="how wrap">
        <div>
          <h2 className="h2">{home.workTitle}</h2>
          <p className="how__intro">{home.intro}</p>
          <dl className="stats">
            {home.stats.map(([n, l]) => <div key={l}><dt>{l}</dt><dd>{n}</dd></div>)}
          </dl>
        </div>
        <Accordion items={process} numbered />
      </section>

      <Clients />

      <section className="wrap recent">
        <div className="head">
          <h2 className="h2 h2--big">Recent work</h2>
          <Link to="/work" className="more">See all work</Link>
        </div>
        <div className="cards">{projects.filter((p) => p.featured).slice(0, 6).map((p) => <Card key={p.slug} project={p} />)}</div>
      </section>

      <section className="monthly">
        <div className="wrap">
          <h2 className="h2 h2--big">{retainer.title}</h2>
          <div>
            <p>{retainer.copy}</p>
            <Link to="/contact" className="btn btn--dark">Ask about monthly content</Link>
          </div>
        </div>
      </section>
    </>
  )
}
