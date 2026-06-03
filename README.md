# Madd Enterprise LLC — Website

Static marketing website for **Madd Enterprise LLC** — a consulting company providing
strategic support and dispatch services.

## Structure

```
.
├── index.html        # Landing page (hero, about, services, why-us, FAQ, booking form)
├── thank-you.html    # Confirmation page shown after the booking form is submitted
├── terms.html        # Terms & Conditions
├── privacy.html      # Privacy Policy
└── assets/
    ├── styles.css    # Design system (clean, blue + warm accent)
    ├── script.js     # Nav, scroll reveal, form validation + submit handling
    ├── logo.svg
    ├── logo-white.svg
    ├── favicon.svg
    └── og-image.svg
```

## Tech

Plain HTML + CSS + vanilla JS. No build step, no dependencies — deploys as a static site.

## Booking form

The "Book a Call" form validates input and currently stores submissions in the
browser's `localStorage` (key `madd_leads`), then redirects to `thank-you.html`.

To connect a real CRM, replace the marked block in `assets/script.js` with a
`fetch()` POST to your CRM / webhook endpoint.

## Deploy

Hosted as a static site on Vercel. Pushing to the `main` branch triggers an
automatic redeploy. Custom domain: **madd-enterprise.site**.
