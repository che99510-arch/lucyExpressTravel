import { Link } from 'react-router-dom'
import styles from './ServiceCard.module.css'

interface Props {
  title: string
  description: string
  image: string
  to: string
}

export default function ServiceCard({ title, description, image, to }: Props) {
  return (
    <Link to={to} className={styles.card}>
      <div className={styles.imgWrap}>
        <img src={image} alt={title} />
      </div>
      <div className={styles.body}>
        <h3>{title}</h3>
        <p>{description}</p>
        <span className={styles.arrow}>Learn More →</span>
      </div>
    </Link>
  )
}
