import { useEffect, useState } from 'react'
import { Link, useRoute } from './router.jsx'
import { categories, projects } from './data/site.js'
import Nav from './components/Nav.jsx'
import Footer from './components/Footer.jsx'
import Lightbox from './components/Lightbox.jsx'
import Home from './pages/Home.jsx'
import Work from './pages/Work.jsx'
import Photo from './pages/Photo.jsx'
import Video from './pages/Video.jsx'
import Project from './pages/Project.jsx'
import Services from './pages/Services.jsx'
import About from './pages/About.jsx'
import ContactPage from './pages/ContactPage.jsx'

const NotFound = () => (
  <section className="wrap page">
    <h1 className="h1">Page not found</h1>
    <p className="lead">That page moved or never existed.</p>
    <Link to="/work" className="btn btn--dark">See our work</Link>
  </section>
)

export default function App() {
  const path = useRoute()
  const [view, setView] = useState(null)
  const [, section, slug] = path.split('/')

  const project = section === 'work' && slug && projects.find((p) => p.slug === slug)
  const cat = section === 'portfolio' && categories.find((c) => c.slug === slug)
  const pages = {
    '': [<Home setView={setView} />],
    work: slug ? (project ? [<Project project={project} setView={setView} />, project.name] : null) : [<Work />, 'Work'],
    // Old links from the previous site keep working.
    portfolio: slug === 'films' ? [<Video setView={setView} />, 'Video'] : [<Work category={cat || undefined} />, cat ? cat.title : 'Work'],
    photo: [<Photo setView={setView} />, 'Photo'],
    video: [<Video setView={setView} />, 'Video'],
    services: [<Services />, 'Services'],
    about: [<About />, 'About'],
    contact: [<ContactPage />, 'Contact'],
  }
  const [page, title] = pages[section] || [<NotFound />, 'Page not found']

  useEffect(() => {
    document.title = title ? `${title} | GET Media Productions` : 'GET Media Productions | Video & Photo Production in Kent, Ohio'
    setView(null)
  }, [title, path])

  return (
    <>
      <Nav path={section === 'portfolio' ? '/work' : path} />
      <main key={path}>{page}</main>
      <Footer onContact={section === 'contact'} />
      <Lightbox view={view} setView={setView} />
    </>
  )
}
