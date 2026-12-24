import { photo } from '../data/photos.js'

export const hasVideo = (v) => !!(v && (v.youtube || v.vimeo))
const posterOf = (v) =>
  v.poster ? photo(v.poster, 1500)
  : v.youtube ? `https://i.ytimg.com/vi/${v.youtube}/maxresdefault.jpg`
  : `https://vumbnail.com/${v.vimeo}_large.jpg`

export default function VideoTile({ video, title, note, onPlay, big }) {
  return (
    <button className={`vid ${big ? 'vid--big' : ''}`} onClick={onPlay} aria-label={`Play ${title}`}>
      <span className="vid__frame">
        <img
          src={posterOf(video)}
          alt=""
          loading="lazy"
          onError={(e) => {
            const el = e.currentTarget
            if (video.youtube && !el.dataset.fb) {
              el.dataset.fb = 1
              el.src = `https://i.ytimg.com/vi/${video.youtube}/hqdefault.jpg`
            } else el.style.visibility = 'hidden'
          }}
        />
        <span className="vid__play" aria-hidden="true"><svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M7 4l13 8-13 8z" /></svg></span>
      </span>
      {note !== undefined && <span className="vid__text"><strong>{title}</strong><span>{note}</span></span>}
    </button>
  )
}
