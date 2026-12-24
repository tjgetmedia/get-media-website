import { categories, projects } from '../data/site.js'
import { Link } from '../router.jsx'
import Card from '../components/Card.jsx'

export default function Work({ category }) {
  const list = category ? projects.filter((p) => p.category === category.slug) : projects
  return (
    <section className="wrap page">
      <h1 className="h1">{category ? category.title : 'Work'}</h1>
      <p className="lead">{category ? category.sub : 'Brand films, event coverage, weddings, and original films from across Northeast Ohio.'}</p>
      <nav className="tabs" aria-label="Filter work">
        <Link to="/work" aria-current={!category ? 'page' : undefined}>All</Link>
        {categories.map((c) => (
          <Link key={c.slug} to={`/portfolio/${c.slug}`} aria-current={category === c ? 'page' : undefined}>{c.name}</Link>
        ))}
      </nav>
      <div className="cards">{list.map((p) => <Card key={p.slug} project={p} />)}</div>
    </section>
  )
}
