import { useEffect, useState } from 'react'
import { MapPin, Menu, X, ArrowRight } from 'lucide-react'
import Home from './pages/Home'
import About from './pages/About'
import Services from './pages/Services'
import Contact from './pages/Contact'
import { pagePath, sitePath } from './paths'

const navigation = [
  { label: 'Home', path: '/', page: <Home /> },
  { label: 'Services', path: '/services', page: <Services /> },
  { label: 'About', path: '/about', page: <About /> },
  { label: 'Contact', path: '/contact', page: <Contact /> },
]

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [currentPath, setCurrentPath] = useState(() => window.location.hash.slice(1) || '/')
  useEffect(() => {
    const syncPath = () => setCurrentPath(window.location.hash.slice(1) || '/')
    window.addEventListener('hashchange', syncPath)
    return () => window.removeEventListener('hashchange', syncPath)
  }, [])
  const current = navigation.find(({ path }) => path === currentPath) ?? navigation[0]
  const closeMenu = () => setMenuOpen(false)

  return <>
    <div className="topline"><MapPin size={15} fill="currentColor" /><span>Bidibidi Zone Two, Yumbe District <i>·</i> West Nile, Northern Uganda</span><span className="topline-tag">Quality pictures. Memories that last forever.</span></div>
    <header className="header">
      <a className="brand" href={pagePath('/')} aria-label="Benda Lens Photography home"><img src={sitePath('/benda-lens-logo.png')} alt="Benda Lens Photography" /></a>
      <button className="menu-toggle" aria-label={menuOpen ? 'Close menu' : 'Open menu'} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</button>
      <nav className={menuOpen ? 'nav open' : 'nav'}>{navigation.map(({ label, path }) => <a key={path} className={current.path === path ? 'active' : ''} href={pagePath(path)} onClick={closeMenu}>{label}</a>)}<a className="nav-book" href={pagePath('/contact')} onClick={closeMenu}>Book a session <ArrowRight size={16} /></a></nav>
    </header>
    <main className={current.path === '/' ? 'site-main home-main' : `site-main page-main page-${current.path.slice(1)}`}>{current.page}</main>
    <footer><a className="footer-brand" href={pagePath('/')}>BENDA LENS <span>PHOTOGRAPHY</span></a><span className="footer-location"><MapPin size={14} /> Bidibidi Zone Two, Yumbe District, West Nile, Northern Uganda</span><a href="tel:+256792379163">0792 379 163</a><span className="copyright">© {new Date().getFullYear()} Benda Lens Photography</span></footer>
  </>
}
