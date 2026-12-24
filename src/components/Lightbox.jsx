import { useEffect, useRef } from 'react'
import { photo } from '../data/photos.js'

// view: { items: [{ video, title } | { photo, title }], i }
export default function Lightbox({ view, setView }) {
  const box = useRef(null)
  const many = view && view.items.length > 1
  const open = !!view

  useEffect(() => {
    if (!open) return
    const before = document.activeElement
    document.body.style.overflow = 'hidden'
    box.current?.querySelector('button')?.focus()
    return () => {
      document.body.style.overflow = ''
      before?.focus?.()
    }
  }, [open])

  useEffect(() => {
    if (!view) return
    const go = (d) => setView({ ...view, i: (view.i + d + view.items.length) % view.items.length })
    const key = (e) => {
      if (e.key === 'Escape') setView(null)
      else if (e.key === 'ArrowRight' && many) go(1)
      else if (e.key === 'ArrowLeft' && many) go(-1)
      else if (e.key === 'Tab') {
        const f = [...box.current.querySelectorAll('button, iframe')]
        const at = f.indexOf(document.activeElement)
        if (e.shiftKey ? at <= 0 : at === f.length - 1) {
          e.preventDefault()
          f[e.shiftKey ? f.length - 1 : 0].focus()
        }
      }
    }
    window.addEventListener('keydown', key)
    return () => window.removeEventListener('keydown', key)
  }, [view, many, setView])

  if (!view) return null
  const it = view.items[view.i]
  const v = it.video
  const step = (d) => (e) => {
    e.stopPropagation()
    setView({ ...view, i: (view.i + d + view.items.length) % view.items.length })
  }
  const src = v && (v.youtube
    ? `https://www.youtube-nocookie.com/embed/${v.youtube}?autoplay=1&rel=0&playsinline=1`
    : `https://player.vimeo.com/video/${v.vimeo}?autoplay=1&title=0&byline=0&portrait=0${v.hash ? `&h=${v.hash}` : ''}`)

  return (
    <div className="box" role="dialog" aria-modal="true" aria-label={it.title} ref={box} onClick={() => setView(null)}>
      <button className="box__btn box__close" aria-label="Close" onClick={() => setView(null)}>
        <svg viewBox="0 0 24 24" width="22" height="22" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19" /></svg>
      </button>
      {many && (
        <>
          <button className="box__btn box__prev" aria-label="Previous" onClick={step(-1)}>
            <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M15 4l-8 8 8 8" /></svg>
          </button>
          <button className="box__btn box__next" aria-label="Next" onClick={step(1)}>
            <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M9 4l8 8-8 8" /></svg>
          </button>
        </>
      )}
      {v ? (
        <div className="box__video" onClick={(e) => e.stopPropagation()}>
          <iframe key={src} src={src} title={it.title} allow="autoplay; encrypted-media; fullscreen; picture-in-picture" allowFullScreen referrerPolicy="strict-origin-when-cross-origin" />
        </div>
      ) : (
        <img key={it.photo} src={photo(it.photo, 2500)} alt={it.title} onClick={(e) => e.stopPropagation()} />
      )}
    </div>
  )
}
