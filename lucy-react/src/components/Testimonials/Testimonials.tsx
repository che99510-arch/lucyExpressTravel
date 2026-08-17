import ScrollReveal from '../ScrollReveal/ScrollReveal'
import styles from './Testimonials.module.css'

const testimonials = [
  {
    text: '"Lucy arranged our entire Italian honeymoon and it was flawless. Every hotel, every transfer, every dinner reservation — she thought of everything we didn\'t know to ask for."',
    author: '— Sophie & James, London',
  },
  {
    text: '"I\'ve booked travel online for years and always ended up stressed. Working with Lucy was a completely different experience — professional, personal, and genuinely exceptional."',
    author: '— Michael T., New York',
  },
  {
    text: '"Our Mediterranean cruise was beyond what I could have imagined. Lucy knew exactly which cabin category, which excursions, and which nights to splurge on fine dining."',
    author: '— Claire & Robert, Boston',
  },
]

export default function Testimonials() {
  return (
    <section className={`section ${styles.section}`}>
      <div className="container">
        <ScrollReveal className="section-head">
          <p className="label">Client Stories</p>
          <h2 className="heading-serif">What Travelers Say</h2>
        </ScrollReveal>

        <div className={styles.grid}>
          {testimonials.map((t, i) => (
            <ScrollReveal key={i} delay={i * 80} className={styles.card}>
              <div className={styles.stars}>★★★★★</div>
              <p className={styles.text}>{t.text}</p>
              <p className={styles.author}>{t.author}</p>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
