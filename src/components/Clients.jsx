import { clients } from '../data/site.js'

const Row = ({ copy }) => (
  <ul className="logos__row" aria-hidden={copy || undefined}>
    {clients.map((c) => (
      <li key={c.name}>
        {c.logo ? <img src={c.logo} alt={copy ? '' : c.name} className={c.light ? 'is-light' : ''} /> : <span>{c.name}</span>}
      </li>
    ))}
  </ul>
)

export default function Clients() {
  return (
    <section className="logos" aria-labelledby="trusted">
      <h2 id="trusted" className="logos__title">Trusted by</h2>
      <div className="logos__track"><Row /><Row copy /></div>
    </section>
  )
}
