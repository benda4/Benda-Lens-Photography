import { Aperture, ArrowRight, ArrowDown, Camera, Clock3, Gem, Handshake, MapPin } from 'lucide-react'
import { sitePath } from '../paths'

export default function Home() {
  return <>
    <section className="hero home-hero">
      <div className="hero-photo" role="img" aria-label="Benda Lens photographer ready to capture your moment" />
      <div className="hero-copy">
        <span className="eyebrow"><span /> BIDIBIDI · YUMBE DISTRICT</span>
        <h1>Every moment<br />has a <em>story.</em></h1>
        <p className="hero-lede">We capture yours with care.</p>
        <p className="hero-description">From once-in-a-lifetime celebrations to the portraits you’ll treasure, Benda Lens Photography turns real moments into lasting memories.</p>
        <div className="hero-actions"><a className="button button-primary" href={sitePath('/contact')}>Book your session <ArrowRight size={18} /></a><a className="text-link" href={sitePath('/services')}>Explore our services <ArrowDown size={15} /></a></div>
        <div className="hero-note"><Aperture size={20} /><span>CAPTURE <b>·</b> CREATE <b>·</b> INSPIRE</span></div>
      </div>
      <div className="photo-caption"><span>BENDA LENS PHOTOGRAPHY</span><i /> REAL MOMENTS.</div>
    </section>
    <section className="home-intro"><div><span className="eyebrow">PHOTOGRAPHY FOR ALL YOUR OCCASIONS</span><h2>Quality pictures.<br /><em>Memories that last forever.</em></h2></div><p>Weddings, graduations, birthdays, portraits, business and event coverage—made with professional care in Bidibidi and beyond.</p><a className="round-link" href={sitePath('/about')} aria-label="Learn about Benda Lens"><ArrowRight /></a></section>
    <section className="home-values"><article><Camera /><h3>Professional photography</h3><p>Thoughtful, attentive coverage for your occasion.</p></article><article><Gem /><h3>High quality images</h3><p>Carefully made photographs you’ll be proud to share.</p></article><article><Clock3 /><h3>Timely delivery</h3><p>A reliable process from your session to your images.</p></article><article><Handshake /><h3>Excellent customer care</h3><p>A friendly experience from first call to final photo.</p></article></section>
    <section className="home-location"><MapPin size={18} /><span>Based in Bidibidi Zone Two, Yumbe District, West Nile, Northern Uganda</span><a href={sitePath('/contact')}>Let’s talk <ArrowRight size={16} /></a></section>
  </>
}
