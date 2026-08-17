# Lucy API — Contact Form Email Server

Small Express server that receives the contact form submission from the Lucy website and sends a notification email to `lucyexpresstravel@gmail.com`.

---

## One-time Gmail setup (required before the form works)

The server sends email through Gmail using an **App Password** — this is NOT your regular Gmail password. It is a separate 16-character code generated inside your Google account.

### Steps

1. Sign in to **lucyexpresstravel@gmail.com**
2. Go to **myaccount.google.com → Security**
3. Make sure **2-Step Verification is ON** (required)
4. Go to **Security → App passwords**
5. Click **Create app password**
6. Give it any name (e.g. "Lucy Website")
7. Google shows a **16-character password** — copy it
8. Open `lucy-api/.env` and paste it as the value of `GMAIL_APP_PASSWORD`:

```
GMAIL_APP_PASSWORD=abcd efgh ijkl mnop
```

(spaces are fine — Gmail ignores them)

---

## Running locally

Open **two terminals**:

**Terminal 1 — API server:**
```
cd lucy-api
npm start
```
Runs on http://localhost:3001

**Terminal 2 — React app:**
```
cd lucy-react
npm run dev
```
Runs on http://localhost:5173

Vite proxies `/api/*` requests from the React app to the API automatically.

---

## How the form submission flows

```
User fills form → clicks Send Message
        ↓
React validates fields client-side
        ↓
POST /api/contact  (JSON body)
        ↓
Express validates + sanitises server-side
        ↓
Nodemailer sends email via Gmail SMTP
        ↓
Server returns { success: true }
        ↓
React shows success message
```

If the email send fails, the server returns an error and the form shows a clear error message — it never falsely claims success.

---

## Production deployment

When deploying to a live server:

1. Set `ALLOWED_ORIGIN` in `.env` to your real domain, e.g. `https://lucyexpresstravel.com`
2. Run the API server with a process manager like **PM2**: `pm2 start server.js --name lucy-api`
3. Point your domain's API path to port 3001, or configure a reverse proxy (Nginx/Caddy)
4. **Never commit `.env` to git** — it contains your Gmail App Password
