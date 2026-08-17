import { Link } from 'react-router-dom'
import styles from './Footer.module.css'
import logoImg from '../../assets/logo.jpeg'

function FacebookIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  )
}

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  )
}

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>

        {/* Brand */}
        <div className={styles.brand}>
          <Link to="/" className={styles.logoWrap}>
            <img src={logoImg} alt="LUCY logo" className={styles.logoImg} />
            <span className={styles.logo}>LUCY</span>
          </Link>
          <p>Your personal travel advisor for premium European and American travel experiences.</p>

          {/* Social icons */}
          <div className={styles.social}>
            <a
              href="https://www.facebook.com/profile.php?id=61593481947133"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.socialIcon}
              aria-label="Lucy on Facebook"
            >
              <FacebookIcon />
            </a>
            {/* Instagram */}
            <a
              href="https://www.instagram.com/lucy_express_travel?igsh=eDVnOXVoNTF3YTE4"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.socialIcon}
              aria-label="Lucy on Instagram"
            >
              <InstagramIcon />
            </a>
          </div>
        </div>

        {/* Navigation */}
        <div className={styles.nav}>
          <h4>Explore</h4>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/travel-agent-services">Travel Agent Services</Link></li>
            <li><Link to="/why-have-a-travel-agent">Why Have a Travel Agent</Link></li>
            <li><Link to="/contact">Contact</Link></li>
          </ul>
        </div>

        {/* Contact */}
        <div className={styles.contact}>
          <h4>Get In Touch</h4>
          <p>
            <a href="tel:+15842222411" className={styles.phoneLink}>
              +1 (584) 222-2411
            </a>
          </p>
          <p>
            <a href="mailto:lucyexpresstravel@gmail.com" className={styles.emailLink}>
              lucyexpresstravel@gmail.com
            </a>
          </p>
          <p>
            <a
              href="https://www.facebook.com/profile.php?id=61593481947133"
              target="_blank"
              rel="noopener noreferrer"
            >
              Facebook
            </a>
          </p>
          <p>
            <a
              href="https://www.instagram.com/lucy_express_travel?igsh=eDVnOXVoNTF3YTE4"
              target="_blank"
              rel="noopener noreferrer"
            >
              Instagram
            </a>
          </p>
          <p>Available every day<br />9:00 AM – 6:00 PM EST</p>
        </div>

      </div>
      <div className={styles.bottom}>
        <p>© {new Date().getFullYear()} LUCY Travel. All rights reserved.</p>
      </div>
    </footer>
  )
}
