import { useState } from 'react'
import { site } from '../data/site.js'
import { Link } from '../router.jsx'

export default function Footer({ onContact }) {
  const [copied, setCopied] = useState('')
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(site.email)
      setCopied('Copied')
    } catch {
      setCopied('Press and hold the address to copy')
    }
    setTimeout(() => setCopied(''), 2500)
  }
  return (
    <footer className="foot">
      <div className="wrap">
        {!onContact && (
          <div className="foot__ask">
            <h2>Let's make something worth watching.</h2>
            <Link to="/contact" className="btn btn--pill">Get in touch</Link>
          </div>
        )}
        <div className="foot__row">
          <div className="foot__mail">
            <a href={`mailto:${site.email}`}>{site.email}</a>
            <button onClick={copy}>Copy email</button>
            <span role="status">{copied}</span>
          </div>
          <ul className="foot__social">
            {Object.entries(site.socials).filter(([, u]) => u).map(([n, u]) => (
              <li key={n}><a href={u} target="_blank" rel="noreferrer">{{ instagram: 'Instagram', facebook: 'Facebook', linkedin: 'LinkedIn' }[n] || n}</a></li>
            ))}
          </ul>
        </div>
        <p className="foot__legal">© {new Date().getFullYear()} GET Media Productions LLC, {site.location}</p>
      </div>
    </footer>
  )
}
