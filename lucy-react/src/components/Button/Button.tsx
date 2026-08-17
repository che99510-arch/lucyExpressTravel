import { Link } from 'react-router-dom'
import styles from './Button.module.css'

type Variant = 'gold' | 'navy' | 'outline'

interface ButtonProps {
  children: React.ReactNode
  variant?: Variant
  to?: string
  href?: string
  onClick?: () => void
  type?: 'button' | 'submit'
  fullWidth?: boolean
  disabled?: boolean
}

export default function Button({
  children,
  variant = 'gold',
  to,
  href,
  onClick,
  type = 'button',
  fullWidth = false,
  disabled = false,
}: ButtonProps) {
  const cls = [
    styles.btn,
    styles[variant],
    fullWidth ? styles.full : '',
  ].filter(Boolean).join(' ')

  if (to) return <Link to={to} className={cls}>{children}</Link>
  if (href) return <a href={href} className={cls}>{children}</a>
  return (
    <button type={type} className={cls} onClick={onClick} disabled={disabled}>
      {children}
    </button>
  )
}
