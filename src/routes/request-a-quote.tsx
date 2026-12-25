import { createFileRoute } from '@tanstack/react-router'
import { ArrowRight, Check, Clock3 } from 'lucide-react'
import { useState } from 'react'

import { SiteFooter } from '../components/SiteFooter'
import { SiteHeader } from '../components/SiteHeader'

const pageTitle = 'Request a Cleaning Quote in Pinellas County | Solara Cleaning'
const pageDescription = 'Tell Solara Cleaning Services about your home or workspace and request a personal cleaning quote in St. Petersburg and Pinellas County.'
const pageUrl = 'https://solaracleaningfl.com/request-a-quote'

const serviceOptions = [
  'Standard Cleaning',
  'Deep Cleaning',
  'Recurring Cleaning',
  'Move In/Out Cleaning',
  'Airbnb Cleaning',
  'Office Cleaning',
  'Post Construction Cleaning',
  'Not sure yet',
]

export const Route = createFileRoute('/request-a-quote')({
  validateSearch: (search: Record<string, unknown>): { service?: string } => ({
    service: serviceOptions.find((option) => option === search.service),
  }),
  component: RequestQuotePage,
  head: () => ({
    meta: [
      { title: pageTitle },
      { name: 'description', content: pageDescription },
      { property: 'og:title', content: pageTitle },
      { property: 'og:description', content: pageDescription },
      { property: 'og:type', content: 'website' },
      { property: 'og:url', content: pageUrl },
    ],
    links: [{ rel: 'canonical', href: pageUrl }],
  }),
})

function RequestQuotePage() {
  const { service } = Route.useSearch()
  const [formStatus, setFormStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle')

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setFormStatus('sending')
    const form = event.currentTarget
    const body = new URLSearchParams()
    new FormData(form).forEach((value, key) => body.append(key, String(value)))

    try {
      const response = await fetch('/__forms.html', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: body.toString(),
      })

      if (!response.ok) throw new Error('Unable to submit quote request')
      form.reset()
      setFormStatus('success')
    } catch {
      setFormStatus('error')
    }
  }

  return (
    <div className="site-shell" id="top">
      <SiteHeader />
      <main>
        <header className="booking-page-intro">
          <span className="booking-page-rays" aria-hidden="true" />
          <div className="booking-page-intro-copy">
            <p className="eyebrow">Personal quotes</p>
            <h1>Request <em>a quote.</em></h1>
            <p>Tell us about your space and what you need. We’ll get back to you the same day with a quote.</p>
          </div>
          <div className="booking-page-note">
            <Clock3 size={30} aria-hidden="true" />
            <div>
              <strong>Same-day quotes</strong>
              <span>Send your request and get your price without the wait.</span>
            </div>
          </div>
        </header>

        <section className="application-section section" aria-labelledby="quote-request-title">
          <div className="application-intro">
            <p className="eyebrow light">Your fresh start</p>
            <h2 id="quote-request-title">Tell us about<br /><em>your space.</em></h2>
            <p>Share a few details about the clean you need. The more we know, the more accurate your quote.</p>
            <ul className="application-checklist">
              <li><Check size={18} aria-hidden="true" /> Homes, rentals, and offices</li>
              <li><Check size={18} aria-hidden="true" /> No commitment to book</li>
            </ul>
            <div className="quote-contact" data-nosnippet="">
              <span>Prefer to chat?</span>
              <a href="tel:+17275948636">(727) 594-8636</a>
              <a href="mailto:hello@solaracleaningfl.com">hello@solaracleaningfl.com</a>
            </div>
          </div>

          <form className="quote-form application-form" name="quote-request" method="POST" data-netlify="true" netlify-honeypot="bot-field" onSubmit={handleSubmit}>
            <input type="hidden" name="form-name" value="quote-request" />
            <p className="hidden-field" aria-hidden="true"><label>Don’t fill this out: <input name="bot-field" tabIndex={-1} autoComplete="off" /></label></p>
            <div className="form-grid">
              <label>Full name<input type="text" name="name" autoComplete="name" required placeholder="Your name" /></label>
              <label>Phone<input type="tel" name="phone" autoComplete="tel" required placeholder="(555) 123-4567" /></label>
              <label>Email<input type="email" name="email" autoComplete="email" required placeholder="you@example.com" /></label>
              <label>ZIP code<input type="text" name="zip-code" inputMode="numeric" autoComplete="postal-code" pattern="[0-9]{5}" maxLength={5} title="Enter a 5-digit ZIP code" required placeholder="33701" /></label>
              <label>Cleaning service<select name="service" required defaultValue={service ?? ''}><option value="" disabled>Select a service</option>{serviceOptions.map((option) => <option key={option}>{option}</option>)}</select></label>
              <label>Cleaning frequency<select name="cleaning-frequency" required defaultValue=""><option value="" disabled>Select a frequency</option><option>One-time</option><option>Weekly</option><option>Bi-weekly</option><option>Monthly</option><option>Not sure yet</option></select></label>
              <label className="full-field">Anything else we should know? (optional)<textarea name="details" rows={5} placeholder="Size of your space, pets, preferred dates, or areas that need extra attention" /></label>
            </div>
            <button className="button button-dark form-button" type="submit" disabled={formStatus === 'sending'}>
              {formStatus === 'sending' ? 'SENDING YOUR REQUEST...' : 'REQUEST MY QUOTE'} <ArrowRight size={18} aria-hidden="true" />
            </button>
            {formStatus === 'success' && <p className="form-message success" role="status">Thank you! We’ve received your request and will get back to you the same day with your quote.</p>}
            {formStatus === 'error' && <p className="form-message error" role="alert">We couldn’t send your request. Please try again or call us at <a href="tel:+17275948636">(727) 594-8636</a>.</p>}
          </form>
        </section>
      </main>
      <SiteFooter commercial />
    </div>
  )
}
