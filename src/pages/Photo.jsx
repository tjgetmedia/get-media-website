import { projects } from '../data/site.js'
import Masonry from '../components/Masonry.jsx'

// Deal photos out one project at a time so the wall mixes sports, brands, and couples.
const sets = projects.filter((p) => p.gallery).map((p) => p.gallery.map((g) => ({ photo: g, title: p.name })))
const wall = []
for (let i = 0; sets.some((s) => s[i]); i++) sets.forEach((s) => s[i] && wall.push(s[i]))

export default function Photo({ setView }) {
  return (
    <section className="wrap page">
      <h1 className="h1">Photo</h1>
      <p className="lead">Sports, events, brands, and engagements. Pick any frame to see it full size.</p>
      <Masonry items={wall} setView={setView} />
    </section>
  )
}
