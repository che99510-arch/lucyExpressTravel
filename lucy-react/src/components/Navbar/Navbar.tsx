import { useState, useEffect } from 'react'
import { NavLink, Link } from 'react-router-dom'
import styles from './Navbar.module.css'
import logoImg from '../../assets/logo.jpeg'

const links = [
  { to: '/',                          label: 'Home' },
  { to: '/travel-agent-services',     label: 'Travel Agent Services' },
  { to: '/why-have-a-travel-agent',   label: 'Why Have a Travel Agent' },
  { to: '/contact',                   label: 'Contact' },
]

export default function Navbar() {
  const [scrolled,   setScrolled]   = useState(false)
  const [menuOpen,   setMenuOpen]   = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [menuOpen])

  const closeMenu = () => setMenuOpen(false)

  return (
    <nav className={`${styles.nav} ${scrolled ? styles.scrolled : ''}`}>
      <div className={styles.inner}>
        <Link to="/" className={styles.logo} onClick={closeMenu}>
          <img src={logoImg} alt="LUCY logo" className={styles.logoImg} />
          <span className={styles.logoText}>LUCY</span>
        </Link>

        <ul className={`${styles.links} ${menuOpen ? styles.mobileOpen : ''}`}>
          {links.map(({ to, label }) => (
            <li key={to}>
              <NavLink
                to={to}
                end={to === '/'}
                className={({ isActive }) =>
                  `${styles.link} ${isActive ? styles.active : ''}`
                }
                onClick={closeMenu}
              >
                {label}
              </NavLink>
            </li>
          ))}
          {/* CTA inside mobile menu */}
          <li className={styles.mobileCta}>
            <Link to="/contact" className={`${styles.cta} btn btn--gold`} onClick={closeMenu}>
              Start Your Journey
            </Link>
          </li>
        </ul>

        <Link to="/contact" className={`${styles.cta} btn btn--gold ${styles.desktopCta}`}>
          Start Your Journey
        </Link>

        <button
          className={`${styles.hamburger} ${menuOpen ? styles.open : ''}`}
          onClick={() => setMenuOpen(o => !o)}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
        >
          <span /><span /><span />
        </button>
      </div>
    </nav>
  )
}
