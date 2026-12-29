import { createFileRoute, notFound } from '@tanstack/react-router'
import { ArrowLeft, ArrowRight, MapPin } from 'lucide-react'

import { FaqList } from '../components/FaqList'
import { GuideSection } from '../components/GuideSection'
import { SiteFooter } from '../components/SiteFooter'
import { SiteHeader } from '../components/SiteHeader'
import { SunMark } from '../components/SunMark'
import { getBlogPost } from '../data/blog'
import type { CityLocation } from '../data/locations'
import { getLocationBySlug } from '../data/locations'
import { locationDetails } from '../data/locationDetails'
import { locationExtras } from '../data/locationExtras'
import { cleaningComparison } from '../data/serviceGuides'
import { getServiceBySlug } from '../data/services'

const siteUrl = 'https://solaracleaningfl.com'

function getHeading(location: CityLocation) {
  return location.h1 ?? `House Cleaning in ${location.name}, FL`
}

export const Route = createFileRoute('/service-areas/$citySlug')({
  loader: ({ params }) => {
    if (!getLocationBySlug(params.citySlug)) throw notFound()
  },
  component: LocationPage,
  notFoundComponent: LocationNotFound,
  head: ({ params }) => {
    const location = getLocationBySlug(params.citySlug)
    if (!location) return { meta: [{ title: 'Page Not Found | Solara Cleaning' }, { name: 'robots', content: 'noindex' }] }
    const title = location.seoTitle ?? `House Cleaning ${location.name}, FL | Solara Cleaning`
    const url = `${siteUrl}/service-areas/${location.slug}`
    return {
      meta: [
        { title },
        { name: 'description', content: location.metaDescription },
        { property: 'og:title', content: title },
        { property: 'og:description', content: location.metaDescription },
        { name: 'twitter:description', content: location.metaDescription },
        { property: 'og:type', content: 'website' },
        { property: 'og:url', content: url },
      ],
      links: [{ rel: 'canonical', href: url }],
    }
  },
})

function LocationNotFound() {
  return (
    <div className="site-shell service-page-shell">
      <SiteHeader />
      <main className="service-not-found">
        <SunMark />
        <p className="eyebrow">Page not found</p>
        <h1>That area isn’t listed.</h1>
        <a className="button button-dark" href="/service-areas">See all service areas <ArrowRight size={18} /></a>
      </main>
    </div>
  )
}

function LocationPage() {
  const { citySlug } = Route.useParams()
  const location = getLocationBySlug(citySlug)

  if (!location) return <LocationNotFound />

  const { name } = location
  const details = locationDetails[location.slug]
  const extras = locationExtras[location.slug]
  const faqs = [...location.faqs, ...details.faqs, extras.faq]
  const pageUrl = `${siteUrl}/service-areas/${location.slug}`
  const heading = getHeading(location)
  const structuredData = [
    { '@context': 'https://schema.org', '@type': 'Service', name: heading, description: location.metaDescription, url: pageUrl, serviceType: 'House cleaning', provider: { '@type': 'LocalBusiness', '@id': `${siteUrl}/#business`, name: 'Solara Cleaning Services', url: `${siteUrl}/`, telephone: '+1-727-594-8636' }, areaServed: { '@type': 'Place', name: `${name}, Florida` } },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${siteUrl}/` },
      { '@type': 'ListItem', position: 2, name: 'Service Areas', item: `${siteUrl}/service-areas` },
      { '@type': 'ListItem', position: 3, name, item: pageUrl },
    ] },
    { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faqs.map((faq) => ({ '@type': 'Question', name: faq.question, acceptedAnswer: { '@type': 'Answer', text: faq.answer } })) },
  ]

  return (
    <div className="site-shell faq-page-shell location-page" id="top">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, '\\u003c') }} />
      <SiteHeader />
      <main>
        <section className="faq-page-hero service-areas-hero">
          <div className="faq-page-rays" aria-hidden="true" />
          <div>
            <a className="service-back-link" href="/service-areas"><ArrowLeft size={17} /> All service areas</a>
            <h1>{heading.replace('St. ', 'St.\u00a0')}</h1>
            <p>{location.intro}</p>
            <div className="hero-actions location-actions">
              <a className="button button-dark" href="/book-now">GET AN INSTANT QUOTE <ArrowRight size={18} /></a>
              <a className="text-link" href="tel:+17275948636">(727) 594-8636</a>
            </div>
          </div>
        </section>

        <section className="location-overview section" aria-labelledby="overview-title">
          <div>
            <p className="eyebrow">Cleaning in {name}</p>
            <h2 id="overview-title">{location.overviewTitle}</h2>
            {location.overview.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          </div>
          <aside className="location-facts" aria-label={`${name} service details`}>
            <h3><MapPin size={20} aria-hidden="true" /> {name} at a glance</h3>
            <dl>
              <div><dt>{location.zips.length > 1 ? 'ZIP codes' : 'ZIP code'}</dt><dd>{location.zips.join(', ')}</dd></div>
              <div><dt>Schedule</dt><dd>One-time, weekly, biweekly, or monthly</dd></div>
              <div><dt>Supplies</dt><dd>Included with your cleaning</dd></div>
              <div><dt>Office hours</dt><dd>8 AM to 8 PM</dd></div>
            </dl>
            <p>Availability depends on your address and date. Enter your ZIP code when you book to confirm.</p>
            {location.officialSite && <p>For trash, bulk pickup, and parking rules, visit <a href={location.officialSite.href} target="_blank" rel="noreferrer">{location.officialSite.label}</a>.</p>}
          </aside>
        </section>

        <GuideSection
          id="local-priorities"
          eyebrow="Local cleaning tips"
          title={`What to plan for in ${name}`}
          items={location.priorities}
          linksLabel="Helpful guides"
          links={location.relatedPosts.flatMap((slug) => {
            const post = getBlogPost(slug)
            return post ? [{ href: `/blog/${slug}`, label: post.title }] : []
          })}
        />

        <GuideSection id="local-areas" eyebrow="Areas and home types" title={details.areasTitle} items={details.areas} />

        <section className="other-services section">
          <div className="other-services-heading">
            <p className="eyebrow">Recommended services</p>
            <h2>Good fits for {name}</h2>
          </div>
          <div className="location-services">
            {location.services.flatMap(({ slug, text }) => {
              const service = getServiceBySlug(slug)
              if (!service) return []
              return [
                <article key={slug}>
                  <h3><a href={`/${slug}`}>{service.title} <ArrowRight size={19} aria-hidden="true" /></a></h3>
                  <p>{text}</p>
                </article>,
              ]
            })}
          </div>
          <a className="text-link service-area-link" href="/#services">Compare all cleaning services <ArrowRight size={17} /></a>
        </section>

        <GuideSection
          id="more-services"
          eyebrow="More ways we can help"
          title={`More cleaning services in ${name}`}
          items={extras.options.map(({ slug, heading: optionHeading, text }) => ({
            heading: optionHeading,
            text: <>{text} <a href={`/${slug}`}>See the {getServiceBySlug(slug)?.title.toLowerCase()} checklist</a>.</>,
          }))}
        />

        <section className="location-compare section" aria-labelledby="compare-title">
          <h2 id="compare-title">What each clean includes</h2>
          <table>
            <thead>
              <tr><th scope="col">Task</th><th scope="col"><a href="/standard-cleaning">Standard</a></th><th scope="col"><a href="/deep-cleaning">Deep</a></th><th scope="col"><a href="/move-in-out-cleaning">Move in/out</a></th></tr>
            </thead>
            <tbody>
              {cleaningComparison.map((row) => <tr key={row.task}><th scope="row">{row.task}</th><td>{row.standard}</td><td>{row.deep}</td><td>{row.move}</td></tr>)}
            </tbody>
          </table>
          <p>Recurring visits are 15% off weekly, 10% off biweekly, or 5% off monthly. Add-ons must be chosen when you book.</p>
        </section>

        <section className="location-routine section" aria-labelledby="routine-title">
          <div>
            <p className="eyebrow">Between cleanings</p>
            <h2 id="routine-title">{details.routineTitle}</h2>
          </div>
          <dl>
            {details.routine.map((step) => <div key={step.heading}><dt>{step.heading}</dt><dd>{step.text}</dd></div>)}
          </dl>
        </section>

        <section className="service-faq section" aria-labelledby="location-faq-title">
          <div className="service-faq-heading">
            <p className="eyebrow">Good to know</p>
            <h2 id="location-faq-title">{name} cleaning questions</h2>
            <p>See our <a href="/faq">full cleaning FAQ</a> for pricing, pets, supplies, and cancellations.</p>
          </div>
          <FaqList items={faqs.map((faq) => ({ ...faq, category: name }))} />
        </section>

        <nav className="location-nearby section" aria-labelledby="nearby-title">
          <h2 id="nearby-title">Nearby areas we serve</h2>
          <ul>
            {location.nearby.flatMap((slug) => {
              const nearby = getLocationBySlug(slug)
              return nearby ? [<li key={slug}><a href={`/service-areas/${slug}`}>{nearby.name} <ArrowRight size={16} aria-hidden="true" /></a></li>] : []
            })}
          </ul>
        </nav>

        <section className="final-cta">
          <SunMark />
          <p>Tell us about your {name} home.</p>
          <h2>See your price online.</h2>
          <a className="button button-dark" href="/book-now">GET AN INSTANT QUOTE <ArrowRight size={18} /></a>
        </section>
      </main>
      <SiteFooter commercial />
    </div>
  )
}
