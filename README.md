# Zee Portfolio

Personal portfolio — built with vanilla HTML, CSS, JS. Deployed on Vercel.

## Project Structure

```
zee-portfolio/
├── index.html          # Main portfolio page
├── api/
│   └── contact.js      # Serverless: contact form, AI triage, email alert
└── vercel.json         # Vercel config
```

## Setup

### 1. Formspree (contact form)
1. Sign up at formspree.io
2. Create a new form → copy endpoint URL
3. In `index.html`, find `FORMSPREE_ENDPOINT` and replace the placeholder

### 2. Admin panel login
Set `ADMIN_PASSWORD` and `ADMIN_COOKIE_SECRET` (a long random string) in Vercel. The password is checked by `/api/admin`; nothing secret is in `index.html`. Without both variables the login is refused.

## Deploy
Push to GitHub → Vercel auto-deploys on every commit.
