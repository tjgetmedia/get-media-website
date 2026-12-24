import { photo, srcSet } from '../data/photos.js'
import { Link } from '../router.jsx'

export default function Card({ project: p }) {
  return (
    <Link to={`/work/${p.slug}`} className="card">
      <img src={photo(p.cover, 1000)} srcSet={srcSet(p.cover)} sizes="(max-width: 640px) 160vw, (max-width: 1000px) 80vw, 60vw" alt="" loading="lazy" style={{ objectPosition: p.pos }} />
      <span className="card__text">
        <strong>{p.name}</strong>
        <span>{p.note}</span>
      </span>
    </Link>
  )
}
