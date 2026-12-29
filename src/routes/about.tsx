import { createFileRoute } from '@tanstack/react-router'
import { ArrowRight, Check, Heart, ShieldCheck, Sparkles } from 'lucide-react'

import { SiteFooter } from '../components/SiteFooter'
import { SiteHeader } from '../components/SiteHeader'
import { SunMark } from '../components/SunMark'

const pageDescription = 'Discover the people and values behind Solara Cleaning Services in St. Petersburg: thoughtful home care, trusted cleaners, and attention to every detail.'

export const Route = createFileRoute('/about')({
  component: AboutPage,
  head: () => ({
    meta: [
      { title: 'About Solara Cleaning Services | St. Petersburg, FL' },
      { name: 'description', content: pageDescription },
      { property: 'og:title', content: 'About Solara Cleaning Services | St. Petersburg, FL' },
      { property: 'og:description', content: pageDescription },
      { name: 'twitter:description', content: pageDescription },
      { property: 'og:type', content: 'website' },
      { property: 'og:url', content: 'https://solaracleaningfl.com/about' },
      { property: 'og:image', content: 'https://solaracleaningfl.com/images/solara-thumbnail-logo.png' },
    ],
    links: [{ rel: 'canonical', href: 'https://solaracleaningfl.com/about' }],
  }),
})

const values = [
  {
    icon: ShieldCheck,
    title: 'Carefully trusted',
    text: 'Our cleaners are vetted, insured, and trained to care for every home with consistency and respect.',
  },
  {
    icon: Heart,
    title: 'Genuinely human',
    text: 'Clear communication, familiar faces whenever possible, and thoughtful service guide every visit.',
  },
  {
    icon: Sparkles,
    title: 'Detail devoted',
    text: 'We notice the finishing touches that make a room feel lighter, calmer, and ready to enjoy.',
  },
]

function AboutPage() {
  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://solaracleaningfl.com/' },
      { '@type': 'ListItem', position: 2, name: 'About', item: 'https://solaracleaningfl.com/about' },
    ],
  }

  return (
    <div className="site-shell about-page-shell" id="top">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema).replace(/</g, '\\u003c') }} />
      <SiteHeader />
      <main>
        <section className="about-page-hero" aria-labelledby="about-title">
          <div className="about-page-rays" aria-hidden="true" />
          <div className="about-page-heading reveal reveal-one">
            <p className="eyebrow"><Sparkles size={16} /> Care you can feel</p>
            <h1 id="about-title">Local House Cleaners <br /><em>in St. Petersburg</em></h1>
            <p>Solara Cleaning Services is a family-owned company cleaning homes and small offices across St. Petersburg and Pinellas County, with insured, vetted cleaners and all supplies included.</p>
            <a className="button button-dark" href="/book-now">BOOK NOW <ArrowRight size={18} /></a>
          </div>

          <div className="about-page-images reveal reveal-two">
            <div className="about-main-image">
              <img src="/images/team-cleaning.jpg" alt="Friendly home cleaning professional at work" width={1400} height={1050} loading="eager" fetchPriority="high" />
            </div>
            <div className="about-accent-image">
              <img src="/images/cleaning-sun.jpg" alt="Bright, freshly cleaned home in the sunshine" width={540} height={360} loading="lazy" />
            </div>
            <span className="handwritten">the little things<br />matter here</span>
          </div>
        </section>

        <section className="about-page-story section">
          <div className="about-story-intro">
            <p className="eyebrow">Why Solara</p>
            <h2>More ease in<br /><em>every visit.</em></h2>
          </div>
          <div className="about-copy">
            <p className="lead">Solara Cleaning was built around one simple belief: a clean home should make life easier, not add another thing to your to-do list.</p>
            <p>As a local, family-owned company serving St. Petersburg, we created Solara to bring a higher standard of residential cleaning—one built on reliability, attention to detail, and genuine care. Our team is carefully vetted, insured, and trained to our standards, treating every home with the same respect and care we’d want for our own.</p>
            <p>We offer <a href="/standard-cleaning">standard</a>, <a href="/deep-cleaning">deep</a>, <a href="/recurring-cleaning">recurring</a>, and <a href="/move-in-out-cleaning">move-in/out cleaning</a>, along with <a href="/office-cleaning">office</a> and <a href="/post-construction-cleaning">post-construction cleaning</a>. Every service has a published checklist, so you can see what is covered before you book.</p>
            <p>Our office is open from 8 AM to 8 PM. If something needs attention after a visit, tell us within 24 hours so we can review it and work on a solution.</p>
            <ul className="check-list">
              <li><Check size={17} /> The same familiar faces whenever possible</li>
              <li><Check size={17} /> Clear communication before and after each visit</li>
              <li><Check size={17} /> A 24-hour happiness guarantee</li>
            </ul>
          </div>
        </section>

        <section className="about-values section" aria-labelledby="values-title">
          <div className="about-values-heading">
            <p className="eyebrow">What guides us</p>
            <h2 id="values-title">Thoughtful care,<br /><em>made visible.</em></h2>
          </div>
          <div className="about-values-grid">
            {values.map((value) => {
              const ValueIcon = value.icon
              return (
                <article key={value.title}>
                  <ValueIcon aria-hidden="true" />
                  <h3>{value.title}</h3>
                  <p>{value.text}</p>
                </article>
              )
            })}
          </div>
        </section>

        <section className="final-cta home-final-cta">
          <SunMark />
          <p>Your brighter home starts here.</p>
          <h2>Ready for a fresh start?</h2>
          <a className="button button-dark" href="/book-now">BOOK NOW <ArrowRight size={18} /></a>
        </section>
      </main>
      <SiteFooter />
    </div>
  )
}
