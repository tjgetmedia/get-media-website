import { photo, srcSet } from '../data/photos.js'

export default function Masonry({ items, setView }) {
  return (
    <div className="masonry">
      {items.map((x, i) => (
        <button key={x.photo} onClick={() => setView({ items, i })} aria-label={`Open photo: ${x.title}`}>
          <img src={photo(x.photo, 1000)} srcSet={srcSet(x.photo)} sizes="(max-width: 640px) 50vw, 33vw" alt={x.title} loading="lazy" />
        </button>
      ))}
    </div>
  )
}
