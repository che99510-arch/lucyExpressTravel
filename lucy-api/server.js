'use strict'

require('dotenv').config()

const express     = require('express')
const cors        = require('cors')
const nodemailer  = require('nodemailer')
const rateLimit   = require('express-rate-limit')

const app  = express()
const PORT = process.env.PORT || 3001

// Trust the first proxy (required on Render/Railway/Heroku etc.)
app.set('trust proxy', 1)

// ─── Middleware ────────────────────────────────────────────────────────────────

app.use(express.json({ limit: '16kb' }))

// Only allow requests from the React dev server and the production domain.
// Update ALLOWED_ORIGIN in .env for production.
const allowedOrigins = [
  'http://localhost:5173',
  'http://localhost:5174',
  process.env.ALLOWED_ORIGIN,
].filter(Boolean)

app.use(cors({
  origin: (origin, cb) => {
    // Allow requests with no origin (e.g. same-origin in production, curl)
    if (!origin || allowedOrigins.includes(origin)) return cb(null, true)
    cb(new Error('Not allowed by CORS'))
  },
  methods: ['POST'],
}))

// Rate-limit: max 5 contact submissions per IP per 15 minutes
const contactLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 5,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: 'Too many requests. Please try again later.' },
})

// ─── Input sanitiser ──────────────────────────────────────────────────────────
// Strip HTML tags and trim whitespace to prevent injection in email body.
function sanitise(str) {
  if (typeof str !== 'string') return ''
  return str.replace(/<[^>]*>/g, '').trim().slice(0, 5000)
}

// ─── Nodemailer transporter ───────────────────────────────────────────────────
// Uses Gmail with an App Password (not your main account password).
// See .env.example for setup instructions.
function createTransporter() {
  return nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: process.env.GMAIL_USER,
      pass: process.env.GMAIL_APP_PASSWORD,
    },
  })
}

// ─── POST /api/contact ────────────────────────────────────────────────────────
app.post('/api/contact', contactLimiter, async (req, res) => {
  const { firstName, lastName, email, phone, message } = req.body || {}

  // Server-side validation
  const errors = {}
  if (!firstName || !sanitise(firstName)) errors.firstName = 'Required'
  if (!lastName  || !sanitise(lastName))  errors.lastName  = 'Required'
  if (!email     || !sanitise(email))     errors.email     = 'Required'
  if (!message   || !sanitise(message))   errors.message   = 'Required'

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  if (email && !emailRegex.test(sanitise(email))) errors.email = 'Invalid email address'

  if (Object.keys(errors).length > 0) {
    return res.status(422).json({ error: 'Validation failed', fields: errors })
  }

  const safeFirst   = sanitise(firstName)
  const safeLast    = sanitise(lastName)
  const safeEmail   = sanitise(email)
  const safePhone   = sanitise(phone) || 'Not provided'
  const safeMessage = sanitise(message)

  const mailOptions = {
    from: `"Lucy Express Travel — Contact Form" <${process.env.GMAIL_USER}>`,
    to:   process.env.RECIPIENT_EMAIL || 'lucyexpresstravel@gmail.com',
    replyTo: safeEmail,
    subject: 'New Contact Request — Lucy Express Travel',
    text: [
      'New contact request received from the Lucy website.',
      '',
      `First Name : ${safeFirst}`,
      `Last Name  : ${safeLast}`,
      `Email      : ${safeEmail}`,
      `Phone      : ${safePhone}`,
      '',
      'Message:',
      safeMessage,
      '',
      '--------------------------------------------------',
      'Sent from lucyexpresstravel.com contact form',
    ].join('\n'),
    html: `
      <div style="font-family:Arial,sans-serif;max-width:600px;margin:0 auto;border:1px solid #e0dbd3;border-radius:4px;overflow:hidden;">
        <div style="background:#0F1F3D;padding:28px 32px;">
          <h1 style="color:#C9A96E;font-family:Georgia,serif;font-size:22px;margin:0;letter-spacing:0.15em;">LUCY</h1>
          <p style="color:rgba(255,255,255,0.7);font-size:12px;margin:6px 0 0;letter-spacing:0.1em;text-transform:uppercase;">Express Travel</p>
        </div>
        <div style="padding:32px;">
          <h2 style="color:#0F1F3D;font-size:18px;margin:0 0 6px;">New Contact Request</h2>
          <p style="color:#6B6B6B;font-size:14px;margin:0 0 28px;">Received from the Lucy website contact form.</p>

          <table style="width:100%;border-collapse:collapse;">
            <tr>
              <td style="padding:10px 0;border-bottom:1px solid #E8E4DE;color:#6B6B6B;font-size:12px;text-transform:uppercase;letter-spacing:0.08em;width:110px;">First Name</td>
              <td style="padding:10px 0;border-bottom:1px solid #E8E4DE;color:#2A2A2A;font-size:15px;">${safeFirst}</td>
            </tr>
            <tr>
              <td style="padding:10px 0;border-bottom:1px solid #E8E4DE;color:#6B6B6B;font-size:12px;text-transform:uppercase;letter-spacing:0.08em;">Last Name</td>
              <td style="padding:10px 0;border-bottom:1px solid #E8E4DE;color:#2A2A2A;font-size:15px;">${safeLast}</td>
            </tr>
            <tr>
              <td style="padding:10px 0;border-bottom:1px solid #E8E4DE;color:#6B6B6B;font-size:12px;text-transform:uppercase;letter-spacing:0.08em;">Email</td>
              <td style="padding:10px 0;border-bottom:1px solid #E8E4DE;color:#2A2A2A;font-size:15px;"><a href="mailto:${safeEmail}" style="color:#C9A96E;">${safeEmail}</a></td>
            </tr>
            <tr>
              <td style="padding:10px 0;border-bottom:1px solid #E8E4DE;color:#6B6B6B;font-size:12px;text-transform:uppercase;letter-spacing:0.08em;">Phone</td>
              <td style="padding:10px 0;border-bottom:1px solid #E8E4DE;color:#2A2A2A;font-size:15px;">${safePhone}</td>
            </tr>
          </table>

          <div style="margin-top:24px;">
            <p style="color:#6B6B6B;font-size:12px;text-transform:uppercase;letter-spacing:0.08em;margin:0 0 8px;">Message</p>
            <div style="background:#FAF8F5;border:1px solid #E8E4DE;border-radius:3px;padding:16px 20px;color:#2A2A2A;font-size:15px;line-height:1.7;white-space:pre-wrap;">${safeMessage}</div>
          </div>

          <div style="margin-top:32px;padding-top:20px;border-top:1px solid #E8E4DE;">
            <a href="mailto:${safeEmail}" style="display:inline-block;background:#C9A96E;color:#fff;font-size:12px;font-weight:600;letter-spacing:0.12em;text-transform:uppercase;padding:12px 24px;text-decoration:none;border-radius:2px;">Reply to ${safeFirst}</a>
          </div>
        </div>
        <div style="background:#FAF8F5;padding:16px 32px;border-top:1px solid #E8E4DE;">
          <p style="color:#ADADAD;font-size:11px;margin:0;">Lucy Express Travel · lucyexpresstravel@gmail.com</p>
        </div>
      </div>
    `,
  }

  try {
    const transporter = createTransporter()
    await transporter.verify()
    await transporter.sendMail(mailOptions)
    return res.status(200).json({ success: true })
  } catch (err) {
    console.error('[contact] Email send failed:', err.message)
    return res.status(500).json({ error: 'Failed to send email. Please try again.' })
  }
})

// ─── Health check ─────────────────────────────────────────────────────────────
app.get('/api/health', (_req, res) => res.json({ status: 'ok' }))

// ─── 404 catch-all ────────────────────────────────────────────────────────────
app.use((_req, res) => res.status(404).json({ error: 'Not found' }))

// ─── Start ────────────────────────────────────────────────────────────────────
app.listen(PORT, () => {
  console.log(`✓ Lucy API running on http://localhost:${PORT}`)
})
