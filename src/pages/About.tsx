import { Aperture, Eye, Flag, HeartHandshake, Target } from 'lucide-react'

const principles = [
  { icon: Aperture, title: 'Our mission', text: 'To capture meaningful moments with creativity, professionalism, and care, creating photographs people can return to for years to come.' },
  { icon: HeartHandshake, title: 'Our purpose', text: 'To help people celebrate their stories and feel seen through honest, high quality photography and a welcoming experience.' },
  { icon: Eye, title: 'Our vision', text: 'To become a trusted photography studio in Yumbe and the wider West Nile region, known for memorable images and excellent service.' },
  { icon: Target, title: 'Our goals', text: 'Grow our creative skills, serve more families and businesses, deliver dependable work, and build lasting relationships with every client.' },
]

export default function About() {
  return <div className="page-content about-page">
    <section className="page-heading"><span className="eyebrow">THE STORY BEHIND THE LENS</span><h1>About <em>Benda Lens</em></h1><p>We believe the moments that matter deserve to be remembered beautifully.</p></section>
    <section className="about-story"><div className="about-photo" role="img" aria-label="Benda Lens photographer holding a camera"/><div><span className="eyebrow">CAPTURE · CREATE · INSPIRE</span><h2>Rooted in Bidibidi.<br /><em>Here for your story.</em></h2><p>Benda Lens Photography is based in Bidibidi Zone Two, Yumbe District, in Northern Uganda’s West Nile region. We photograph life as it happens—from the milestone celebrations to the everyday portraits you’ll treasure.</p><p>Our approach is simple: listen to what matters to you, bring care and creativity to every session, and make photographs that keep those memories close.</p></div></section>
    <section className="principles"><div className="section-heading"><span className="eyebrow">WHAT GUIDES OUR WORK</span><h2>Our mission, purpose<br />and <em>direction.</em></h2></div><div className="principle-grid">{principles.map(({ icon: Icon, title, text }) => <article key={title}><Icon /><h3>{title}</h3><p>{text}</p></article>)}</div></section>
    <section className="values-strip"><Flag /><p><strong>Our promise:</strong> professional photography, high quality images, timely delivery, and excellent customer care.</p></section>
  </div>
}
