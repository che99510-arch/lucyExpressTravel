import Button from '../Button/Button'
import styles from './Hero.module.css'
import heroBg from '../../assets/image2.jpeg'

export default function Hero() {
  return (
    <section className={styles.hero}>
      <div className={styles.bg}>
        <img
          src={heroBg}
          alt="Lucy — luxury travel advisor"
          className={styles.img}
        />
        <div className={styles.overlay} />
      </div>

      <div className={styles.content}>
        <p className={styles.eyebrow}>Your Personal Travel Advisor</p>
        <h1 className={styles.title}>
          Your Journey Begins<br /><em>with Lucy</em>
        </h1>
        <p className={styles.sub}>
          Personalized travel planning designed around the way<br />
          you want to experience the world.
        </p>
        <div className={styles.actions}>
          <Button to="/contact" variant="gold">Start Your Journey</Button>
          <Button to="/travel-agent-services" variant="outline">Explore Our Services</Button>
        </div>
      </div>

      <div className={styles.scrollIndicator}>
        <span />
      </div>
    </section>
  )
}
