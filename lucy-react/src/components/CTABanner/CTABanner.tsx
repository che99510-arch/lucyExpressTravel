import Button from '../Button/Button'
import ScrollReveal from '../ScrollReveal/ScrollReveal'
import styles from './CTABanner.module.css'

interface Props {
  heading: string
  headingEm: string
  subtext: string
  buttonLabel?: string
  buttonTo?: string
}

export default function CTABanner({
  heading,
  headingEm,
  subtext,
  buttonLabel = 'Start Your Journey',
  buttonTo = '/contact',
}: Props) {
  return (
    <section className={`cta-banner section ${styles.banner}`}>
      <div className="container cta-banner__inner">
        <ScrollReveal className={styles.text}>
          <h2 className="heading-serif">
            {heading}<br /><em>{headingEm}</em>
          </h2>
          <p>{subtext}</p>
        </ScrollReveal>
        <ScrollReveal delay={100}>
          <Button to={buttonTo} variant="gold">{buttonLabel}</Button>
        </ScrollReveal>
      </div>
    </section>
  )
}
