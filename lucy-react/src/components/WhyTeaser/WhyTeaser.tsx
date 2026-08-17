import Button from '../Button/Button'
import ScrollReveal from '../ScrollReveal/ScrollReveal'
import styles from './WhyTeaser.module.css'
import whyBg from '../../assets/image6.jpeg'

export default function WhyTeaser() {
  return (
    <section className={styles.section}>
      <div className={styles.bg}>
        <img
          src={whyBg}
          alt="Lucy — travel advisor"
        />
        <div className={styles.overlay} />
      </div>
      <div className={`container ${styles.content}`}>
        <ScrollReveal>
          <p className="label label--light">The Lucy Advantage</p>
          <h2 className="heading-serif heading-serif--light">
            Why Work With a<br /><em>Travel Advisor?</em>
          </h2>
          <p className={styles.text}>
            Planning travel on your own can mean hours of research, missed deals, and costly
            mistakes. Lucy handles everything — so your only job is to enjoy the journey.
          </p>
          <Button to="/why-have-a-travel-agent" variant="gold">Discover the Difference</Button>
        </ScrollReveal>
      </div>
    </section>
  )
}
