import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import ScrollReveal from '../components/ScrollReveal/ScrollReveal'
import Button from '../components/Button/Button'
import CTABanner from '../components/CTABanner/CTABanner'
import styles from './TravelAgentServices.module.css'

const services = [
  {
    id: 'cruises',
    num: '01',
    title: 'Cruises',
    image: 'https://images.unsplash.com/photo-1548574505-5e239809ee19?w=900&auto=format&fit=crop&q=80',
    alt: 'Cruise ship at sea',
    body: 'From the sun-soaked ports of the Mediterranean to the dramatic fjords of Norway, cruising is one of the most elegant ways to explore the world. Lucy specialises in matching you with the right cruise line, itinerary, and cabin category — whether you prefer the grandeur of a large ocean liner or the intimacy of a small-ship river cruise.',
    list: [
      'Mediterranean & European cruises',
      'Caribbean & transatlantic voyages',
      'River cruises through France, Germany & beyond',
      'Luxury & ultra-luxury cruise lines',
      'Shore excursion planning & booking',
    ],
  },
  {
    id: 'resorts',
    num: '02',
    title: 'All-Inclusive Resorts',
    image: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=900&auto=format&fit=crop&q=80',
    alt: 'All-inclusive resort pool',
    body: 'The beauty of an all-inclusive resort is arriving and simply unwinding — knowing everything has been taken care of. Lucy selects resorts where quality genuinely matches the promise: exceptional food, stunning settings, and service that makes you feel at home from the moment you arrive.',
    list: [
      'Caribbean & Mexican beach resorts',
      'European and Mediterranean retreats',
      'Couples, family & adults-only properties',
      'Luxury & boutique all-inclusive options',
      'Room category recommendations & upgrades',
    ],
  },
  {
    id: 'weddings',
    num: '03',
    title: 'Destination Weddings & Honeymoons',
    image: 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=900&auto=format&fit=crop&q=80',
    alt: 'Destination wedding',
    body: 'Your wedding and honeymoon deserve the extraordinary. Whether you\'re envisioning vows on a Tuscan hillside, a cliffside ceremony in Santorini, or a romantic retreat along the Amalfi Coast, Lucy coordinates every element — from the venue and accommodation to travel arrangements for your entire guest list.',
    list: [
      'European destination wedding planning',
      'Honeymoon itinerary design',
      'Group travel coordination for wedding guests',
      'Romantic hotel & villa arrangements',
      'Anniversary & milestone trip planning',
    ],
  },
  {
    id: 'packages',
    num: '04',
    title: 'Flight & Hotel Packages',
    image: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=900&auto=format&fit=crop&q=80',
    alt: 'Airplane in flight',
    body: 'Bundling your flights and accommodations isn\'t just about convenience — it often results in better pricing, smoother transitions, and fewer things to manage independently. Lucy sources the best combinations across premium suppliers to create packages that feel effortless from departure to return.',
    list: [
      'Business & first class flight arrangements',
      '4 & 5-star hotel selection',
      'City breaks & multi-destination itineraries',
      'American city packages: NYC, Miami, LA, Vegas',
      'European capitals: Paris, Rome, London, Barcelona',
    ],
  },
  {
    id: 'tours',
    num: '05',
    title: 'Tours & Activities',
    image: 'https://images.unsplash.com/photo-1467269204594-9661b134dd2b?w=900&auto=format&fit=crop&q=80',
    alt: 'Guided tour of European city',
    body: 'The best travel memories are made in the moments between destinations. Lucy curates tours, cultural experiences, and activities that go beyond the surface — connecting you with local life, history, and beauty in a way that independent travel rarely achieves.',
    list: [
      'Guided city tours & private excursions',
      'Wine tasting, culinary, and cultural experiences',
      'Art, architecture & history tours in Europe',
      'National Park tours across America',
      'Adventure activities & outdoor experiences',
    ],
  },
  {
    id: 'transport',
    num: '06',
    title: 'Transportation',
    image: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=900&auto=format&fit=crop&q=80',
    alt: 'Luxury transportation',
    body: 'How you travel between destinations shapes the entire journey. Lucy arranges premium ground transportation, private transfers, scenic rail routes, and luxury car services so every movement from one destination to the next is as comfortable and considered as the destination itself.',
    list: [
      'Private airport & hotel transfers',
      'European rail & Eurostar bookings',
      'Luxury car hire & chauffeur services',
      'Yacht & private boat charters',
      'Helicopter & scenic flight transfers',
    ],
  },
]

export default function TravelAgentServices() {
  const { hash } = useLocation()

  useEffect(() => {
    if (hash) {
      const el = document.querySelector(hash)
      if (el) setTimeout(() => el.scrollIntoView({ behavior: 'smooth', block: 'start' }), 100)
    }
  }, [hash])

  return (
    <>
      {/* Page Hero */}
      <div className="page-hero">
        <div className="page-hero__bg">
          <img
            src="https://images.unsplash.com/photo-1488085061387-422e29b40080?w=1800&auto=format&fit=crop&q=80"
            alt="Travel services"
          />
          <div className="page-hero__overlay" />
        </div>
        <div className="page-hero__content">
          <ScrollReveal>
            <p className="label label--light">What Lucy Arranges</p>
            <h1 className="heading-serif heading-serif--light">Travel Agent Services</h1>
            <p>Every service tailored to your preferences — handled from start to finish.</p>
          </ScrollReveal>
        </div>
      </div>

      {/* Intro */}
      <section className="section">
        <div className="container">
          <ScrollReveal className={styles.introText}>
            <p>
              Whether you're dreaming of a Mediterranean cruise, a romantic European getaway, or an
              all-inclusive escape, Lucy brings together the destinations, accommodations, and
              experiences that match your vision — while handling every detail in between.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Service Sections */}
      {services.map((s, i) => (
        <section
          key={s.id}
          id={s.id}
          className={`section ${styles.serviceSection} ${i % 2 === 1 ? styles.alt : ''}`}
        >
          <div className={`container ${styles.grid}`}>
            <ScrollReveal className={styles.imgWrap}>
              <img src={s.image} alt={s.alt} />
            </ScrollReveal>
            <ScrollReveal className={styles.text} delay={100}>
              <p className="label">{s.num}</p>
              <h2 className="heading-serif">{s.title}</h2>
              <p className="body-text">{s.body}</p>
              <ul className={styles.list}>
                {s.list.map(item => <li key={item}>{item}</li>)}
              </ul>
              <Button to="/contact" variant="navy">Plan This Trip</Button>
            </ScrollReveal>
          </div>
        </section>
      ))}

      <CTABanner
        heading="Have Something Specific"
        headingEm="in Mind?"
        subtext="Get in touch and Lucy will put together something designed just for you."
      />
    </>
  )
}
