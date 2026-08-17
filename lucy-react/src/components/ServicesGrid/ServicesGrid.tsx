import Button from '../Button/Button'
import ServiceCard from '../ServiceCard/ServiceCard'
import ScrollReveal from '../ScrollReveal/ScrollReveal'
import styles from './ServicesGrid.module.css'

const services = [
  {
    title: 'Cruises',
    description: 'Luxury and river cruises across the Mediterranean, Caribbean, and beyond.',
    image: 'https://images.unsplash.com/photo-1548574505-5e239809ee19?w=800&auto=format&fit=crop&q=80',
    to: '/travel-agent-services#cruises',
  },
  {
    title: 'All-Inclusive Resorts',
    description: 'Handpicked resorts where everything is taken care of from arrival to departure.',
    image: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800&auto=format&fit=crop&q=80',
    to: '/travel-agent-services#resorts',
  },
  {
    title: 'Destination Weddings & Honeymoons',
    description: "Romantic celebrations and honeymoons planned in the world\u2019s most beautiful settings.",
    image: 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=800&auto=format&fit=crop&q=80',
    to: '/travel-agent-services#weddings',
  },
  {
    title: 'Flight & Hotel Packages',
    description: 'Seamlessly bundled flights and curated accommodations for effortless travel.',
    image: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=800&auto=format&fit=crop&q=80',
    to: '/travel-agent-services#packages',
  },
  {
    title: 'Tours & Activities',
    description: 'Guided experiences and curated local activities that bring every destination to life.',
    image: 'https://images.unsplash.com/photo-1467269204594-9661b134dd2b?w=800&auto=format&fit=crop&q=80',
    to: '/travel-agent-services#tours',
  },
  {
    title: 'Transportation',
    description: 'Private transfers, rail journeys, and luxury ground transport arranged with precision.',
    image: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=800&auto=format&fit=crop&q=80',
    to: '/travel-agent-services#transport',
  },
]

export default function ServicesGrid() {
  return (
    <section className={`section ${styles.section}`}>
      <div className="container">
        <ScrollReveal className="section-head">
          <p className="label">What We Offer</p>
          <h2 className="heading-serif">Travel Experiences We Arrange</h2>
          <p className="section-sub">
            From ocean voyages to mountain retreats — every service handled with precision and care.
          </p>
        </ScrollReveal>

        <div className={styles.grid}>
          {services.map((s, i) => (
            <ScrollReveal key={s.title} delay={i * 60}>
              <ServiceCard {...s} />
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal className="section-cta">
          <Button to="/travel-agent-services" variant="navy">View All Services</Button>
        </ScrollReveal>
      </div>
    </section>
  )
}
