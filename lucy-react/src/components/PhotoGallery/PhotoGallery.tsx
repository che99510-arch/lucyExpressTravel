import styles from './PhotoGallery.module.css'
import img3 from '../../assets/image3.jpeg'
import img4 from '../../assets/image4.jpeg'
import img5 from '../../assets/image5.jpeg'

const photos = [
  { src: img3, alt: 'Lucy — travel experiences' },
  { src: img4, alt: 'Lucy — curated journeys' },
  { src: img5, alt: 'Lucy — personal travel advisor' },
]

export default function PhotoGallery() {
  return (
    <section className={styles.gallery}>
      {photos.map((p, i) => (
        <div key={i} className={styles.item}>
          <img src={p.src} alt={p.alt} />
        </div>
      ))}
    </section>
  )
}
