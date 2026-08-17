import styles from './DestinationsMarquee.module.css'

const destinations = [
  'Paris', 'Rome', 'Santorini', 'New York', 'Venice', 'Amalfi Coast',
  'Hawaii', 'Barcelona', 'Swiss Alps', 'Miami', 'Prague', 'Iceland',
  'London', 'Amsterdam', 'Vienna', 'Las Vegas', 'French Riviera', 'Alaska',
]

export default function DestinationsMarquee() {
  // Duplicate for seamless loop
  const items = [...destinations, ...destinations]

  return (
    <div className={styles.wrapper}>
      <div className={styles.track}>
        {items.map((d, i) => (
          <span key={i} className={i % 2 === 1 ? styles.dot : ''}>
            {i % 2 === 1 ? '·' : d}
          </span>
        ))}
      </div>
    </div>
  )
}
