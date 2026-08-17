import ScrollReveal from '../components/ScrollReveal/ScrollReveal'
import CTABanner from '../components/CTABanner/CTABanner'
import styles from './WhyTravelAgent.module.css'

const reasons = [
  {
    num: '01',
    title: 'Expertise & Destination Knowledge',
    body1: 'Lucy has deep, firsthand knowledge of destinations across Europe and America — the neighbourhoods worth staying in, the hotels that genuinely deliver on their promise, and the experiences that don\'t appear on travel blogs. This expertise is drawn from real travel experience and trusted supplier relationships built over years in the industry.',
    body2: 'When you work with Lucy, you\'re drawing on a knowledge base that saves you weeks of research and helps you avoid the disappointments that come from relying on incomplete information.',
  },
  {
    num: '02',
    title: 'Time Saved & Effortless Planning',
    body1: 'Planning a real trip takes significant time. Comparing cruise itineraries, researching resort categories, understanding visa requirements, coordinating flights across multiple cities, reading the fine print on cancellation policies — these things consume hours that most people simply don\'t have.',
    body2: 'Lucy handles all of it. From the initial destination conversation to the final confirmation documents in your inbox, the entire planning process is managed professionally, so your energy stays focused on the anticipation of the trip itself.',
  },
  {
    num: '03',
    title: 'Personalization at Every Level',
    body1: 'No two travelers are the same, and Lucy\'s approach reflects that. Before any planning begins, Lucy takes time to understand who you are as a traveler — your preferences, budget, travel style, and what kind of experience you\'re genuinely looking for.',
    body2: 'That understanding shapes every recommendation. The result is a trip that feels designed for you specifically, not assembled from a generic template. This is the kind of personalization that algorithms can\'t replicate.',
  },
  {
    num: '04',
    title: 'Coordination & Seamless Logistics',
    body1: 'A well-planned trip involves dozens of moving parts: flights, hotels, transfers, restaurant reservations, tours, visa requirements, and insurance. Managing this independently means tracking multiple bookings across different providers with no single point of contact when something goes wrong.',
    body2: 'Lucy coordinates all elements of your trip under one professional relationship. Every component works together, and when unexpected changes arise — as they sometimes do — there\'s one person to call who knows your full itinerary.',
  },
  {
    num: '05',
    title: 'Access to Exclusive Value',
    body1: 'Professional travel advisors work with a network of suppliers, hotel brands, cruise lines, and tour operators that provide access not available through public booking platforms. This can mean complimentary upgrades, special amenities, priority access, and packages with greater included value.',
    body2: 'Lucy\'s relationships in the industry are an asset that directly benefits you — and in many cases, the advisor fee is covered entirely by supplier commissions, meaning the expertise comes at no additional cost to you.',
  },
  {
    num: '06',
    title: 'Support Before, During & After',
    body1: 'Lucy\'s relationship with you doesn\'t end when you board your flight. If a connection is missed, a hotel booking is wrong, or anything unexpected happens during your trip, you have a professional to contact who is invested in making things right.',
    body2: 'Pre-trip, during travel, and on return, Lucy is available to ensure everything goes smoothly and that your experience meets the standard it was planned to.',
  },
]

export default function WhyTravelAgent() {
  return (
    <>
      {/* Page Hero */}
      <div className="page-hero">
        <div className="page-hero__bg">
          <img
            src="https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=1800&auto=format&fit=crop&q=80"
            alt="Luxury hotel"
          />
          <div className="page-hero__overlay" />
        </div>
        <div className="page-hero__content">
          <ScrollReveal>
            <p className="label label--light">The Value of Professional Guidance</p>
            <h1 className="heading-serif heading-serif--light">
              Why Have a<br /><em>Travel Agent?</em>
            </h1>
            <p>There's a better way to travel — and it starts with having the right person in your corner.</p>
          </ScrollReveal>
        </div>
      </div>

      {/* Intro */}
      <section className="section">
        <div className="container">
          <ScrollReveal className={styles.intro}>
            <p>
              In an age where you can book anything online in minutes, working with a professional
              travel advisor might seem unnecessary. But the travelers who work with Lucy discover
              very quickly that having an expert on your side transforms the entire experience —
              from the first conversation to the final day of the trip.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Reasons */}
      <section className={`section ${styles.reasons}`}>
        <div className="container">
          {reasons.map((r, i) => (
            <ScrollReveal key={r.num} className={`${styles.card} ${i % 2 === 1 ? styles.cardAlt : ''}`}>
              <div className={styles.cardIcon}>
                <span>{r.num}</span>
              </div>
              <div className={styles.cardBody}>
                <h2 className="heading-serif">{r.title}</h2>
                <p className="body-text">{r.body1}</p>
                <p className="body-text">{r.body2}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* Quote */}
      <section className={styles.quote}>
        <div className={styles.quoteBg}>
          <img
            src="https://images.unsplash.com/photo-1534430480872-3498386e7856?w=1800&auto=format&fit=crop&q=80"
            alt="Santorini at sunset"
          />
          <div className={styles.quoteOverlay} />
        </div>
        <div className={`container ${styles.quoteContent}`}>
          <ScrollReveal>
            <blockquote>
              "The world is a book, and those who do not travel read only one page."
            </blockquote>
            <cite>— Saint Augustine</cite>
          </ScrollReveal>
        </div>
      </section>

      <CTABanner
        heading="Let's Plan Something"
        headingEm="Worth Remembering"
        subtext="Start a conversation with Lucy and discover what professional travel planning really means."
      />
    </>
  )
}
