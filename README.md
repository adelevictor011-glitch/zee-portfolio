# Zee Portfolio

Personal portfolio — built with vanilla HTML, CSS, JS. Deployed on Vercel.

## Project Structure

```
zee-portfolio/
├── index.html          # Main portfolio page
├── public/
│   └── images/         # App screenshots + portrait
├── api/
│   └── contact.js      # Contact form: AI-triaged alert to Zee (auto-reply off)
└── vercel.json         # Vercel config
```

## Setup

### 1. Formspree (contact form)
1. Sign up at formspree.io
2. Create a new form → copy endpoint URL
3. In `index.html`, find `FORMSPREE_ENDPOINT` and replace the placeholder

## Deploy
Push to GitHub → Vercel auto-deploys on every commit.
