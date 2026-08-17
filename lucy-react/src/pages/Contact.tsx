import ContactForm from '../components/ContactForm/ContactForm'
import ScrollReveal from '../components/ScrollReveal/ScrollReveal'
import styles from './Contact.module.css'
import contactImg from '../assets/image7.jpeg'

export default function Contact() {
  return (
    <>
      {/* Page Hero */}
      <div className="page-hero page-hero--slim">
        <div className="page-hero__bg">
          <img
            src="https://images.unsplash.com/photo-1499856871958-5b9627545d1a?w=1800&auto=format&fit=crop&q=80"
            alt="Paris"
          />
          <div className="page-hero__overlay" />
        </div>
        <div className="page-hero__content">
          <ScrollReveal>
            <p className="label label--light">Let's Start the Conversation</p>
            <h1 className="heading-serif heading-serif--light">Get In Touch</h1>
          </ScrollReveal>
        </div>
      </div>

      <section className={`section ${styles.section}`}>
        <div className={`container ${styles.grid}`}>

          {/* Left: info */}
          <ScrollReveal className={styles.info}>
            <p className="label">Contact Lucy</p>
            <h2 className="heading-serif">
              Ready to Start<br /><em>Planning?</em>
            </h2>
            <p className="body-text">
              Whether you have a specific destination in mind or simply know you want an exceptional
              trip, I'd love to hear from you. Fill out the form and I'll be in touch shortly to
              start planning something extraordinary.
            </p>

            <ul className={styles.details}>
              <li>
                <span className={styles.detailIcon}>
                  <LocationIcon />
                </span>
                <div>
                  <strong>Location</strong>
                  <p>United States</p>
                </div>
              </li>
              <li>
                <span className={styles.detailIcon}>
                  <PhoneIcon />
                </span>
                <div>
                  <strong>Phone</strong>
                  <p>
                    <a href="tel:+15842222411" className={styles.emailLink}>
                      +1 (584) 222-2411
                    </a>
                  </p>
                </div>
              </li>
              <li>
                <span className={styles.detailIcon}>
                  <EmailIcon />
                </span>
                <div>
                  <strong>Email</strong>
                  <p>
                    <a href="mailto:lucyexpresstravel@gmail.com" className={styles.emailLink}>
                      lucyexpresstravel@gmail.com
                    </a>
                  </p>
                </div>
              </li>
              <li>
                <span className={styles.detailIcon}>
                  <ClockIcon />
                </span>
                <div>
                  <strong>Hours</strong>
                  <p>Available every day, 9AM – 6PM EST</p>
                </div>
              </li>
            </ul>

            {/* Social Media */}
            <div className={styles.social}>
              <p className={styles.socialLabel}>Follow Lucy</p>
              <div className={styles.socialLinks}>
                <a
                  href="https://www.facebook.com/profile.php?id=61593481947133"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.socialBtn}
                  aria-label="Lucy on Facebook"
                >
                  <FacebookIcon />
                  <span>Facebook</span>
                </a>
                {/* Instagram */}
                <a
                  href="https://www.instagram.com/lucy_express_travel?igsh=eDVnOXVoNTF3YTE4"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.socialBtn}
                  aria-label="Lucy on Instagram"
                >
                  <InstagramIcon />
                  <span>Instagram</span>
                </a>
              </div>
            </div>

            <div className={styles.infoImg}>
              <img
                src={contactImg}
                alt="Lucy — travel advisor"
              />
            </div>
          </ScrollReveal>

          {/* Right: form */}
          <ScrollReveal className={styles.formWrap} delay={100}>
            <ContactForm />
          </ScrollReveal>
        </div>
      </section>
    </>
  )
}

function LocationIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5S10.62 6.5 12 6.5s2.5 1.12 2.5 2.5S13.38 11.5 12 11.5z" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function PhoneIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.6 1.28h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L7.91 8.9a16 16 0 0 0 6 6l.92-.92a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 21.73 16.92z" />
    </svg>
  )
}

function EmailIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <rect x="2" y="4" width="20" height="16" rx="2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M2 8l10 6 10-6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function ClockIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <circle cx="12" cy="12" r="10" strokeLinecap="round" />
      <path d="M12 6v6l4 2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function FacebookIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  )
}

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  )
}
