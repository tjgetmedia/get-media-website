import { site } from '../data/site.js'
import ContactForm from '../components/ContactForm.jsx'

export default function ContactPage() {
  return (
    <section className="wrap page contact">
      <div>
        <h1 className="h1">Get in touch</h1>
        <p className="lead">Tell us what you're planning. We reply within two business days with next steps.</p>
        {site.bookingUrl && <a className="btn btn--line" href={site.bookingUrl} target="_blank" rel="noreferrer">Book a call</a>}
      </div>
      <ContactForm />
    </section>
  )
}
