import { faqs, retainer, services } from '../data/site.js'
import { Link } from '../router.jsx'
import Accordion from '../components/Accordion.jsx'

export default function Services() {
  return (
    <div className="page">
      <section className="wrap">
        <h1 className="h1">Services</h1>
        <p className="lead">Every project is quoted individually. Tell us the goal and we'll tell you what it takes.</p>
        <dl className="svc">{services.map((s) => <div key={s.name}><dt>{s.name}</dt><dd>{s.copy}</dd></div>)}</dl>
      </section>
      <section className="monthly">
        <div className="wrap">
          <h2 className="h2 h2--big">{retainer.title}</h2>
          <div><p>{retainer.copy}</p><Link to="/contact" className="btn btn--dark">Ask about monthly content</Link></div>
        </div>
      </section>
      <section className="wrap how">
        <h2 className="h2">Common questions</h2>
        <Accordion items={faqs.map((f) => ({ title: f.q, copy: f.a }))} start={-1} />
      </section>
    </div>
  )
}
