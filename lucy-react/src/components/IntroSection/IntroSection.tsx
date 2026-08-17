import Button from '../Button/Button'
import ScrollReveal from '../ScrollReveal/ScrollReveal'
import styles from './IntroSection.module.css'
import lucyPhoto from '../../assets/image1.jpeg'

export default function IntroSection() {
  return (
    <section className={`section ${styles.intro}`}>
      <div className={`container ${styles.grid}`}>
        <ScrollReveal className={styles.imgWrap}>
          <img
            src={lucyPhoto}
            alt="Lucy — your personal travel advisor"
            className={styles.img}
          />
          <div className={styles.badge}>
            <span className={styles.badgeNum}>10+</span>
            <span className={styles.badgeText}>Years of Travel Expertise</span>
          </div>
        </ScrollReveal>

        <ScrollReveal className={styles.text} delay={120}>
          <p className="label">About Lucy</p>
          <h2 className="heading-serif">
            Travel Crafted Around <em>You</em>
          </h2>
          <p className="body-text">
            I'm Lucy — a dedicated travel advisor with a passion for curating unforgettable
            journeys across Europe and America. From the sun-drenched shores of the Amalfi
            Coast to the glittering skyline of New York City, I design travel experiences
            that reflect your personal style, preferences, and dreams.
          </p>
          <p className="body-text">
            With deep destination knowledge, exclusive access to premium suppliers, and a
            genuine love for the art of travel, I take care of every detail so you can
            focus entirely on the experience.
          </p>
          <Button to="/why-have-a-travel-agent" variant="navy">
            Why Work With a Travel Advisor
          </Button>
        </ScrollReveal>
      </div>
    </section>
  )
}
