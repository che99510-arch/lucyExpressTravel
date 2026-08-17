import { useState, FormEvent } from 'react'
import { Link } from 'react-router-dom'
import styles from './ContactForm.module.css'

// In development: Vite proxies /api → http://localhost:3001
// In production:  set VITE_API_URL to your Railway backend URL in Vercel env vars
//                 e.g. https://lucy-api.up.railway.app
const API_BASE = import.meta.env.VITE_API_URL ?? ''

type FormState = 'idle' | 'submitting' | 'success' | 'error'

interface Fields {
  firstName: string
  lastName: string
  email: string
  phone: string
  message: string
}

interface FieldErrors {
  firstName?: string
  lastName?: string
  email?: string
  message?: string
}

const emptyFields: Fields = {
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
  message: '',
}

// ─── Client-side validation ───────────────────────────────────────────────────
function validate(f: Fields): FieldErrors {
  const e: FieldErrors = {}
  if (!f.firstName.trim()) e.firstName = 'Required'
  if (!f.lastName.trim())  e.lastName  = 'Required'
  if (!f.email.trim()) {
    e.email = 'Required'
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email.trim())) {
    e.email = 'Enter a valid email address'
  }
  if (!f.message.trim()) e.message = 'Required'
  return e
}

// ─── Component ────────────────────────────────────────────────────────────────
export default function ContactForm() {
  const [fields,      setFields]      = useState<Fields>(emptyFields)
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({})
  const [status,      setStatus]      = useState<FormState>('idle')
  const [errorMsg,    setErrorMsg]    = useState('')

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFields(f => ({ ...f, [name]: value }))
    // Clear field-level error as user types
    if (fieldErrors[name as keyof FieldErrors]) {
      setFieldErrors(err => ({ ...err, [name]: undefined }))
    }
  }

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()

    // 1. Client-side validation
    const errs = validate(fields)
    if (Object.keys(errs).length > 0) {
      setFieldErrors(errs)
      return
    }

    setStatus('submitting')
    setErrorMsg('')

    try {
      // 2. POST to the API — proxied through Vite to http://localhost:3001 in dev
      const res = await fetch(`${API_BASE}/api/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          firstName: fields.firstName.trim(),
          lastName:  fields.lastName.trim(),
          email:     fields.email.trim(),
          phone:     fields.phone.trim(),
          message:   fields.message.trim(),
        }),
      })

      const data = await res.json()

      if (res.ok && data.success) {
        // 3. Real success confirmed by the server
        setStatus('success')
        setFields(emptyFields)
      } else {
        // Server returned a known error (validation, rate-limit, etc.)
        const msg = data?.error || 'Something went wrong. Please try again.'
        setErrorMsg(msg)
        // If the server sent back field-level errors, surface them
        if (data?.fields) setFieldErrors(data.fields)
        setStatus('error')
      }
    } catch {
      // Network failure or server completely unreachable
      setErrorMsg('Unable to send your message right now. Please check your connection and try again.')
      setStatus('error')
    }
  }

  // ─── Success state ──────────────────────────────────────────────────────────
  if (status === 'success') {
    return (
      <div className={styles.success}>
        <div className={styles.successIcon}>✓</div>
        <h3 className="heading-serif">Message Sent</h3>
        <p>
          Thank you for contacting Lucy. Your message has been sent successfully.
          We will get back to you soon.
        </p>
        <Link to="/" className={`btn btn--navy ${styles.successBtn}`}>Return Home</Link>
      </div>
    )
  }

  // ─── Form ───────────────────────────────────────────────────────────────────
  return (
    <form className={styles.form} onSubmit={handleSubmit} noValidate>

      <div className={styles.row}>
        <Field
          label="First Name"
          id="firstName"
          name="firstName"
          placeholder="Your first name"
          value={fields.firstName}
          error={fieldErrors.firstName}
          onChange={handleChange}
          required
          autoComplete="given-name"
        />
        <Field
          label="Last Name"
          id="lastName"
          name="lastName"
          placeholder="Your last name"
          value={fields.lastName}
          error={fieldErrors.lastName}
          onChange={handleChange}
          required
          autoComplete="family-name"
        />
      </div>

      <Field
        label="Email Address"
        id="email"
        name="email"
        type="email"
        placeholder="your@email.com"
        value={fields.email}
        error={fieldErrors.email}
        onChange={handleChange}
        required
        autoComplete="email"
      />

      <Field
        label="Phone Number"
        id="phone"
        name="phone"
        type="tel"
        placeholder="+1 (000) 000-0000"
        value={fields.phone}
        onChange={handleChange}
        autoComplete="tel"
      />

      <Field
        label="Message"
        id="message"
        name="message"
        placeholder="Tell me about your dream trip — destination, travel dates, number of travelers, and anything else you'd like me to know."
        value={fields.message}
        error={fieldErrors.message}
        onChange={handleChange}
        required
        textarea
        rows={6}
      />

      {/* Error banner — only shown on failed submission */}
      {status === 'error' && errorMsg && (
        <div className={styles.errorBanner} role="alert">
          <span className={styles.errorBannerIcon}>!</span>
          <p>{errorMsg}</p>
        </div>
      )}

      <button
        type="submit"
        className={`btn btn--gold ${styles.submit}`}
        disabled={status === 'submitting'}
        aria-busy={status === 'submitting'}
      >
        {status === 'submitting' ? (
          <span className={styles.spinner} aria-hidden="true" />
        ) : null}
        {status === 'submitting' ? 'Sending…' : 'Send Message'}
      </button>

      <p className={styles.privacy}>
        Your information is kept completely private and will never be shared with third parties.
      </p>
    </form>
  )
}

// ─── Field sub-component ──────────────────────────────────────────────────────
interface FieldProps {
  label: string
  id: string
  name: string
  type?: string
  placeholder?: string
  value: string
  error?: string
  onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void
  required?: boolean
  autoComplete?: string
  textarea?: boolean
  rows?: number
}

function Field({
  label, id, name, type = 'text', placeholder, value,
  error, onChange, required, autoComplete, textarea, rows,
}: FieldProps) {
  return (
    <div className={styles.field}>
      <label htmlFor={id} className={styles.label}>
        {label}{required && <span aria-hidden="true"> *</span>}
      </label>
      {textarea ? (
        <textarea
          id={id}
          name={name}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          rows={rows}
          className={`${styles.input} ${error ? styles.inputError : ''}`}
          required={required}
          autoComplete={autoComplete}
          aria-describedby={error ? `${id}-error` : undefined}
          aria-invalid={!!error}
        />
      ) : (
        <input
          id={id}
          name={name}
          type={type}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          className={`${styles.input} ${error ? styles.inputError : ''}`}
          required={required}
          autoComplete={autoComplete}
          aria-describedby={error ? `${id}-error` : undefined}
          aria-invalid={!!error}
        />
      )}
      {error && (
        <span id={`${id}-error`} className={styles.error} role="alert">
          {error}
        </span>
      )}
    </div>
  )
}
