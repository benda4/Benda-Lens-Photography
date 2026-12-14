import { ArrowRight, MapPin, Phone } from 'lucide-react'

export default function Contact() {
  return <div className="page-content contact-page">
    <section className="page-heading"><span className="eyebrow">LET’S PLAN YOUR SESSION</span><h1>Your moment is <em>next.</em></h1><p>Call us to talk about your occasion, the photographs you have in mind, and how to book.</p></section>
    <section className="contact-panel"><div className="contact-card"><span className="eyebrow">CALL BENDA LENS</span><Phone size={27} /><a className="contact-number" href="tel:+256792379163">0792 379 163</a><p>Tap the number to call and discuss your session.</p><a className="button button-primary" href="tel:+256792379163">Call now <ArrowRight size={17} /></a></div><div className="contact-card contact-location"><span className="eyebrow">FIND US</span><MapPin size={27} /><h2>Bidibidi Zone Two</h2><p>Yumbe District<br />West Nile, Northern Uganda</p><span className="location-note">Please call ahead to arrange your session.</span></div></section>
  </div>
}
