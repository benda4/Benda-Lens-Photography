import { ArrowRight, BriefcaseBusiness, Cake, Camera, GraduationCap, Heart, Users, CalendarDays } from 'lucide-react'
import { sitePath } from '../paths'

const services = [
  { name: 'Wedding photography', icon: Heart, copy: 'The vows, the happy tears, the dancing, and all the little moments in between. We document your day with care.' },
  { name: 'Graduation photography', icon: GraduationCap, copy: 'Mark the achievement with portraits for graduates, families, and friends to celebrate together.' },
  { name: 'Birthday photography', icon: Cake, copy: 'Keep the color, the candles, and the joy of your celebration in photographs you can revisit.' },
  { name: 'Portrait photography', icon: Users, copy: 'Personal, family, and group portraits with a relaxed approach and thoughtful direction.' },
  { name: 'Business photography', icon: BriefcaseBusiness, copy: 'Professional images of your team, workspace, products, and the people behind your business.' },
  { name: 'Event coverage', icon: CalendarDays, copy: 'From community gatherings to special occasions, we capture the atmosphere and key moments.' },
]

export default function Services() {
  return <div className="page-content services-page">
    <section className="page-heading"><span className="eyebrow">OUR PHOTOGRAPHY SERVICES</span><h1>For every <em>occasion.</em></h1><p>Tell us what you’re planning, and we’ll help you make the memories last.</p></section>
    <section className="service-list">{services.map(({ name, icon: Icon, copy }, index) => <article className="service-detail" key={name}><div className="service-index">0{index + 1}</div><div className="service-icon"><Icon /></div><div className="service-description"><h2>{name}</h2><p>{copy}</p></div><a href={sitePath('/contact')} aria-label={`Book ${name}`}><ArrowRight /></a></article>)}</section>
    <section className="services-note"><Camera /><div><h2>Have something else in mind?</h2><p>Get in touch to tell us about your occasion and what you’d like photographed.</p></div><a className="button button-primary" href={sitePath('/contact')}>Ask about a session <ArrowRight size={17} /></a></section>
  </div>
}
