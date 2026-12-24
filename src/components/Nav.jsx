import { useEffect, useRef, useState } from 'react'
import { Link } from '../router.jsx'

const items = [
  ['/', 'Home'],
  ['/work', 'Work'],
  ['/photo', 'Photo'],
  ['/video', 'Video'],
  ['/services', 'Services'],
  ['/about', 'About'],
]
const isOn = (path, to) => (to === '/' ? path === '/' : path.startsWith(to))

export function NavLinks({ path }) {
  return (
    <>
      {items.map(([to, label]) => (
        <Link key={to} to={to} className="navlink" aria-current={isOn(path, to) ? 'page' : undefined}>{label}</Link>
      ))}
      <Link to="/contact" className="btn btn--pill">Get in touch</Link>
    </>
  )
}

// On the home page the links sit inside the hero, and this bar slides in once
// they scroll away. On every other page it is always there.
export default function Nav({ path }) {
  const home = path === '/'
  const [past, setPast] = useState(false)
  const [open, setOpen] = useState(false)
  const toggle = useRef(null)

  useEffect(() => setOpen(false), [path])
  useEffect(() => {
    const on = () => setPast(window.scrollY > window.innerHeight * 0.75)
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [path])
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    if (!open) return
    const key = (e) => {
      if (e.key === 'Escape') {
        setOpen(false)
        toggle.current?.focus()
      }
    }
    window.addEventListener('keydown', key)
    return () => window.removeEventListener('keydown', key)
  }, [open])

  const overHero = home && !past
  return (
    <header className={`bar ${overHero ? 'bar--hero' : ''} ${open ? 'is-open' : ''}`}>
      <Link to="/" className="bar__logo" aria-label="GET Media Productions, home">
        <img src="images/logo-light.png" alt="" width="900" height="360" />
      </Link>
      <nav className="bar__links" aria-label="Main"><NavLinks path={path} /></nav>
      <button ref={toggle} className="bar__toggle" aria-expanded={open} aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen(!open)}>
        <span /><span />
      </button>
      {open && <nav className="sheet" aria-label="Menu"><NavLinks path={path} /></nav>}
    </header>
  )
}
