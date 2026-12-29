import { createFileRoute } from '@tanstack/react-router'
import {
  ArrowRight,
  Heart,
  SprayCan,
  Sparkles,
  Star,
} from 'lucide-react'
import { useEffect, useState } from 'react'

import { FaqList } from '../components/FaqList'
import { GuideSection } from '../components/GuideSection'
import { googleBusinessProfileUrl, SiteFooter } from '../components/SiteFooter'
import { SiteHeader } from '../components/SiteHeader'
import { SunMark } from '../components/SunMark'
import { faqQuestions } from '../data/faqs'
import { locations } from '../data/locations'
import { services } from '../data/services'

const pageDescription = 'House cleaning services in St. Petersburg, FL. Book standard, deep, recurring, or move-out cleaning with insured, vetted cleaners. Get an instant quote.'

function ShieldHeartIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 3 5 6v5c0 4.8 2.8 8.1 7 10 4.2-1.9 7-5.2 7-10V6l-7-3Z" />
      <path d="M12 15.5s-3-1.7-3-3.9c0-1.8 2.2-2.3 3-1 .8-1.3 3-0.8 3 1 0 2.2-3 3.9-3 3.9Z" fill="currentColor" fillOpacity=".16" />
    </svg>
  )
}

function TrustFeatures({ mobile = false }: { mobile?: boolean }) {
  return (
    <div className={mobile ? 'trust-row mobile-trust-row' : 'trust-row desktop-trust-row'}>
      <article><ShieldHeartIcon /><strong>Insured &amp;<br />trusted</strong><p>Your home is in safe hands with our fully insured team.</p></article>
      <article><Heart aria-hidden="true" /><strong>Pet friendly</strong><p>We love pets and clean with them in mind.</p></article>
      <article><Sparkles aria-hidden="true" /><strong>Quality<br />you can see</strong><p>We don’t just clean homes—we care for them.</p></article>
      <article><SprayCan aria-hidden="true" /><strong>Supplies<br />included</strong><p>We bring everything needed for a thorough clean.</p></article>
    </div>
  )
}

export const Route = createFileRoute('/')({
  component: HomePage,
  head: () => ({
    meta: [
      { title: 'Top-Rated House Cleaning Services in St. Petersburg | Solara' },
      { name: 'description', content: pageDescription },
      { property: 'og:title', content: 'Top-Rated House Cleaning Services in St. Petersburg | Solara' },
      { property: 'og:description', content: pageDescription },
      { name: 'twitter:description', content: pageDescription },
      { property: 'og:type', content: 'website' },
      { property: 'og:url', content: 'https://solaracleaningfl.com/' },
      { property: 'og:image', content: 'https://solaracleaningfl.com/images/solara-living-room-thumbnail.png' },
    ],
    links: [{ rel: 'canonical', href: 'https://solaracleaningfl.com/' }],
  }),
})

const googleReviews = [
  {
    authorName: 'Chris Galli',
    rating: 5,
    text: 'Really happy with the cleaning. The showers came out so good, especially the glass and all the buildup around the corners. Honestly the whole place looked and felt so much cleaner when they were done. They did a great job and I’m definitely using Solara again.',
  },
  {
    authorName: 'Nate Carney',
    rating: 5,
    text: 'Jennifer was amazing. She was very thorough and did everything we asked for above expectations. Would highly recommend.',
  },
  {
    authorName: 'Matt Brumfield',
    rating: 5,
    text: 'Really happy with the cleaning! They did a great job, especially with the little things that are easy to overlook. The house looked amazing when they were done, and it was such a relief not having to worry about cleaning myself. Super easy to work with and would definitely recommend them!',
  },
  {
    authorName: 'Kathleen Maggio',
    rating: 5,
    text: 'Ashley was very punctual which I haven’t had with others. She worked miracles here today. Bathrooms are spotless. Very friendly too.',
  },
] satisfies Array<{
  authorName: string
  rating: number
  text: string
}>

const googleReviewsUrl = 'https://share.google/jxgiHxf2ucUH0PbER'

function HomePage() {
  const [activeReview, setActiveReview] = useState(0)

  useEffect(() => {
    const reviewTimer = window.setInterval(() => {
      setActiveReview((currentReview) => (currentReview + 1) % googleReviews.length)
    }, 5000)

    return () => window.clearInterval(reviewTimer)
  }, [])

  return (
    <div className="site-shell" id="top">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'LocalBusiness',
        '@id': 'https://solaracleaningfl.com/#business',
        name: 'Solara Cleaning Services',
        url: 'https://solaracleaningfl.com/',
        logo: 'https://solaracleaningfl.com/images/solara-thumbnail-logo.png',
        image: 'https://solaracleaningfl.com/images/solara-living-room-thumbnail.png',
        mainEntityOfPage: {
          '@type': 'WebPage',
          '@id': 'https://solaracleaningfl.com/',
          primaryImageOfPage: {
            '@type': 'ImageObject',
            url: 'https://solaracleaningfl.com/images/solara-living-room-thumbnail.png',
            width: 1454,
            height: 1082,
            caption: 'Sunlit living room with Solara Cleaning Services branding',
          },
        },
        telephone: '+1-727-594-8636',
        email: 'hello@solaracleaningfl.com',
        description: 'Professional residential and small-office cleaning serving St. Petersburg and surrounding areas in Pinellas County, Florida.',
        areaServed: [...locations.map((location) => ({ '@type': 'Place', name: `${location.name}, Florida` })), { '@type': 'AdministrativeArea', name: 'Pinellas County, Florida' }],
        sameAs: [googleBusinessProfileUrl],
        hasOfferCatalog: { '@type': 'OfferCatalog', name: 'Cleaning services', itemListElement: services.map((service) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: service.title, url: `https://solaracleaningfl.com/${service.slug}` } })) },
      }).replace(/</g, '\\u003c') }} />
      <div className="announcement">
        <span>Now welcoming new recurring clients</span>
        <a href="/book-now">BOOK NOW <ArrowRight size={15} /></a>
      </div>

      <SiteHeader />

      <main>
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero-copy reveal reveal-one">
            <span className="mobile-home-rays" aria-hidden="true" />
            <h1 id="hero-title">Top-Rated House Cleaning Services <br /><em>In St.&nbsp;Petersburg</em></h1>
            <p className="hero-intro">
              Solara is a local, family-owned cleaning company serving St. Petersburg and Pinellas County. Our insured, vetted cleaners bring the supplies for one-time, recurring, deep, and move-in/out cleaning.
            </p>
            <TrustFeatures />
          </div>

          <div className="hero-visual reveal reveal-two">
            <div className="hero-sun" aria-hidden="true" />
            <div className="hero-quote-card">
              <div className="quote-card-brand"><SunMark /><strong>Solara</strong><small>Cleaning Services</small></div>
              <Sparkles className="quote-card-sparkles" size={32} aria-hidden="true" />
              <h2><span>Get an</span><em>Instant Quote</em></h2>
              <p>Tell us about your home and get a custom price in seconds.</p>
              <a className="button quote-card-button" href="/book-now">BOOK NOW <ArrowRight size={20} /></a>
              <small className="quote-card-note">Quick. Easy. No commitment.</small>
            </div>
            <div className="hero-note">
              <span className="script">hello, fresh start</span>
              <span className="note-line" />
            </div>
          </div>
          <TrustFeatures mobile />
        </section>

        <section className="promise-strip" aria-label="Our promise">
          <div className="promise-track">
            <div className="promise-set">
              <p>Come home to calm</p><SunMark /><p>Spend time where it matters</p><SunMark /><p>Leave the details to us</p><SunMark /><p>Satisfaction guaranteed</p><SunMark />
            </div>
            <div className="promise-set" aria-hidden="true">
              <p>Come home to calm</p><SunMark /><p>Spend time where it matters</p><SunMark /><p>Leave the details to us</p><SunMark /><p>Satisfaction guaranteed</p><SunMark />
            </div>
          </div>
        </section>

        <section className="services section" id="services">
          <div className="section-heading services-heading">
            <div className="services-heading-title">
              <p className="eyebrow">Our cleaning services</p>
              <h2>House cleaning,<br /><em>tailored to you</em></h2>
            </div>
            <div className="services-heading-note">
              <Sparkles size={24} aria-hidden="true" />
              <p>Compare our home, move, office, and post-construction cleaning services. Each page lists what is included, room by room, so you know what to expect.</p>
            </div>
          </div>

          <div className="service-list">
            {services.map((service) => (
              <a className="service-card" href={`/${service.slug}`} key={service.number}>
                <div className="service-card-top">
                  <span className="service-number">{service.number}</span>
                  <span className="service-card-arrow" aria-hidden="true"><ArrowRight /></span>
                </div>
                <div className="service-card-copy">
                  <p className="service-note"><span>{service.note}</span></p>
                  <h3>{service.shortTitle}</h3>
                  <p>{service.text}</p>
                </div>
              </a>
            ))}
          </div>
        </section>

        <section className="process section">
          <div className="process-heading">
            <p className="eyebrow">Easy from the start</p>
            <h2>Three steps to<br /><em>more free time.</em></h2>
          </div>
          <div className="process-steps">
            <article><span>1</span><h3>Share Your Cleaning Needs</h3><p>Tell us a little about your home and the kind of clean you’re looking for.</p></article>
            <article><span>2</span><h3>Get an Instant Quote</h3><p>See your price instantly and book your cleaning with confidence.</p></article>
            <article><span>3</span><h3>You Relax, We Clean</h3><p>We take care of the details while you enjoy coming home to a space that feels fresh, clean, and cared for.</p></article>
          </div>
        </section>

        <GuideSection
          id="local-guide"
          eyebrow="Local cleaning guide"
          title={<>House cleaning in<br /><em>St. Petersburg, FL</em></>}
          intro="Whether you live in a downtown condo, a bungalow in Kenwood, or a family home near the beaches, here is how to choose the right clean and know what you will pay for."
          items={[
            { heading: 'Which cleaning do I need?', text: <>Choose <a href="/standard-cleaning">standard cleaning</a> for a home in good shape, <a href="/deep-cleaning">deep cleaning</a> for buildup or a first visit, and <a href="/move-in-out-cleaning">move-in/out cleaning</a> for an empty home. Not sure? Our <a href="/blog/standard-cleaning-vs-deep-cleaning">standard vs. deep cleaning guide</a> compares them.</> },
            { heading: 'How much does it cost?', text: <>Your price depends on bedrooms, bathrooms, the type of clean, and add-ons. <a href="/recurring-cleaning">Recurring service</a> saves 15% weekly, 10% biweekly, or 5% monthly. See <a href="/blog/house-cleaning-cost-st-petersburg-fl">what affects house cleaning costs</a> or <a href="/book-now">get an instant quote</a>.</> },
            { heading: 'What happens on cleaning day?', text: <>We arrive with supplies and follow the checklist for your service. You do not need to be home; many clients share a door code or lockbox. Clear surfaces and secure pets first, and see <a href="/blog/prepare-home-professional-cleaning">how to prepare for a cleaning</a> for more tips.</> },
            { heading: 'Where do you clean?', text: <>We serve St. Petersburg, St. Pete Beach, Treasure Island, Tierra Verde, Madeira Beach, Clearwater, Largo, Pinellas Park, Seminole, Gulfport, Kenneth City, Belleair, Belleair Bluffs, Indian Rocks Beach, and South Pasadena. Visit our <a href="/service-areas">service areas page</a> or enter your ZIP code when you book to confirm availability.</> },
          ]}
        />

        <section className="reviews section" id="reviews">
          <div className="review-quote">
            <div className="big-quote">“</div>
            <div className="review-slide" key={activeReview}>
              <div className="stars coral" aria-label={`${googleReviews[activeReview].rating} out of 5 stars`}>
                {[1, 2, 3, 4, 5].map((star) => <Star key={star} size={17} fill="currentColor" />)}
              </div>
              <blockquote>“{googleReviews[activeReview].text}”</blockquote>
              <p className="reviewer">— {googleReviews[activeReview].authorName} <span>Google review</span></p>
            </div>
            <div className="review-controls" aria-label="Choose a customer review">
              {googleReviews.map((review, index) => (
                <button
                  className={activeReview === index ? 'is-active' : ''}
                  type="button"
                  aria-label={`Show review from ${review.authorName}`}
                  aria-pressed={activeReview === index}
                  key={review.authorName}
                  onClick={() => setActiveReview(index)}
                />
              ))}
            </div>
            <span className="review-counter">{String(activeReview + 1).padStart(2, '0')} / {String(googleReviews.length).padStart(2, '0')}</span>
          </div>
          <div className="review-side">
            <p className="eyebrow">Google reviews</p>
            <h2>Loved by busy<br /><em>local households.</em></h2>
            <div className="review-stat"><strong className="google-rating">5.0 ★ (24 Google reviews)</strong></div>
            <div className="review-stat"><strong>100%</strong><span>Insured &amp; Vetted</span></div>
            <a className="button button-dark google-reviews-link" href={googleReviewsUrl} target="_blank" rel="noreferrer">READ ALL REVIEWS ON GOOGLE <ArrowRight size={17} /></a>
            <small className="google-attribution">Reviews provided by Google Maps</small>
          </div>
        </section>

        <section className="quote-section section" id="quote">
          <div className="quote-intro">
            <p className="eyebrow light">Your fresh start</p>
            <h2>Tell us about<br /><em>your home.</em></h2>
            <p>Share a few details, then continue to our booking form with your selections already filled in.</p>
            <div className="quote-contact" data-nosnippet="">
              <span>Prefer to chat?</span>
              <a href="tel:+17275948636">(727) 594-8636</a>
              <a href="mailto:hello@solaracleaningfl.com">hello@solaracleaningfl.com</a>
            </div>
          </div>

          <form className="quote-form" action="/book-now" method="GET">
            <div className="form-grid quote-form-grid">
              <label className="full-field">Cleaning service<select name="service_id" required defaultValue=""><option value="" disabled>Select a service</option><option value="6">Standard Cleaning</option><option value="2">Deep Cleaning</option><option value="3">Move In/Out Cleaning</option><option value="7">Airbnb Cleaning</option><option value="5">Post Construction Cleaning</option><option value="4">Office Cleaning</option></select></label>
              <label className="full-field">Cleaning frequency<select name="frequency_id" required defaultValue=""><option value="" disabled>Select a frequency</option><option value="1">One-Time</option><option value="3">Weekly (15% Off)</option><option value="4">Bi-Weekly (10% Off)</option><option value="2">Monthly (5% Off)</option></select></label>
              <label>Number of bedrooms<select name="pricing_parameter[1]" required defaultValue=""><option value="" disabled>Select bedrooms</option><option value="32">0 / Studio</option><option value="3">1</option><option value="2">2</option><option value="5">3</option><option value="4">4</option><option value="6">5</option><option value="35">6</option></select></label>
              <label>Number of bathrooms<select name="pricing_parameter[2]" required defaultValue=""><option value="" disabled>Select bathrooms</option><option value="33">0</option><option value="34">1</option><option value="8">1.5</option><option value="9">2</option><option value="10">2.5</option><option value="11">3</option><option value="12">3.5</option><option value="13">4</option><option value="14">4.5</option><option value="15">5</option><option value="16">5.5</option><option value="17">6</option><option value="18">6.5</option><option value="19">7</option></select></label>
              <label className="full-field">ZIP code<input type="text" name="zipcode" inputMode="numeric" autoComplete="postal-code" pattern="[0-9]{5}" maxLength={5} required placeholder="33701" /></label>
            </div>
            <button className="button button-dark form-button" type="submit">
              GET AN INSTANT QUOTE <ArrowRight size={18} />
            </button>
            <p className="form-helper">You’ll review pricing and availability before booking.</p>
          </form>
        </section>

        <section className="faq section" id="faq">
          <div className="faq-heading"><p className="eyebrow">Good to know</p><h2>A few common<br /><em>questions.</em></h2><a className="text-link" href="/faq">View all questions <ArrowRight size={17} /></a></div>
          <FaqList items={faqQuestions.slice(0, 4)} />
        </section>

        <section className="final-cta home-final-cta">
          <SunMark />
          <p>Life is too bright to spend it cleaning.</p>
          <h2>Take back your Saturday.</h2>
          <a className="button button-dark" href="/book-now">BOOK NOW <ArrowRight size={18} /></a>
        </section>
      </main>

      <SiteFooter />
    </div>
  )
}
