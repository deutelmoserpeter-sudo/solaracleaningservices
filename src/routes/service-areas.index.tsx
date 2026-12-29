import { createFileRoute } from '@tanstack/react-router'
import { ArrowRight, MapPin } from 'lucide-react'

import { SiteFooter } from '../components/SiteFooter'
import { SiteHeader } from '../components/SiteHeader'
import { SunMark } from '../components/SunMark'
import { locations } from '../data/locations'
import { services } from '../data/services'

const pageDescription = 'Explore Solara’s cleaning service areas, from St. Petersburg and Gulfport to Largo, Clearwater, and the Gulf beaches. Check your ZIP code for availability.'

export const Route = createFileRoute('/service-areas/')({
  component: ServiceAreasPage,
  head: () => ({
    meta: [
      { title: 'Cleaning Service Areas in Pinellas County, FL | Solara' },
      { name: 'description', content: pageDescription },
      { property: 'og:title', content: 'House Cleaning in St. Petersburg & Nearby Communities' },
      { property: 'og:description', content: pageDescription },
      { name: 'twitter:description', content: pageDescription },
      { property: 'og:type', content: 'website' },
      { property: 'og:url', content: 'https://solaracleaningfl.com/service-areas' },
      { property: 'og:image', content: 'https://solaracleaningfl.com/images/solara-thumbnail-logo.png' },
    ],
    links: [{ rel: 'canonical', href: 'https://solaracleaningfl.com/service-areas' }],
  }),
})

function ServiceAreasPage() {
  const pageUrl = 'https://solaracleaningfl.com/service-areas'
  const schema = [
    { '@context': 'https://schema.org', '@type': 'CollectionPage', name: 'House Cleaning in St. Petersburg & Nearby Communities', url: pageUrl, description: pageDescription },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://solaracleaningfl.com/' },
      { '@type': 'ListItem', position: 2, name: 'Service Areas', item: pageUrl },
    ] },
  ]

  return (
    <div className="site-shell faq-page-shell" id="top">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }} />
      <SiteHeader />
      <main>
        <section className="faq-page-hero service-areas-hero">
          <div className="faq-page-rays" aria-hidden="true" />
          <div>
            <p className="eyebrow"><MapPin size={16} /> Local cleaning, close to home</p>
            <h1>House Cleaning in St. Petersburg &amp; Nearby Communities</h1>
            <p>Solara Cleaning Services provides professional residential cleaning across St. Petersburg, nearby beach communities, and cities north to Largo and Clearwater. Enter your ZIP code when requesting a quote to confirm availability for your home.</p>
          </div>
        </section>

        <section className="service-area-content section">
          <div>
            <p className="eyebrow">Our service area</p>
            <h2>Local care,<br /><em>from city to shore.</em></h2>
            <p>From homes in St. Petersburg and Gulfport to beach communities along the Gulf, our team brings reliable, detail-minded cleaning to these local areas. Choose yours for cleaning tips, recommended services, and answers to common questions.</p>
          </div>
          <ul className="area-list">
            {locations.map((location) => <li key={location.slug}><MapPin size={18} aria-hidden="true" /><div><h3><a href={`/service-areas/${location.slug}`}>{location.name}</a></h3><p>{location.summary}</p></div></li>)}
          </ul>
        </section>

        <section className="other-services section">
          <div className="other-services-heading">
            <p className="eyebrow">Cleaning options</p>
            <h2>Care for homes,<br /><em>moves, and workplaces.</em></h2>
          </div>
          <div className="other-service-links">
            {services.map((service) => {
              const Icon = service.icon
              return <a href={`/${service.slug}`} key={service.slug}><Icon size={22} aria-hidden="true" /><span>{service.title}</span><ArrowRight size={19} /></a>
            })}
          </div>
        </section>

        <section className="final-cta">
          <SunMark />
          <p>Not sure whether your address is in range?</p>
          <h2>Check your ZIP code for availability.</h2>
          <a className="button button-dark" href="/book-now">GET AN INSTANT QUOTE <ArrowRight size={18} /></a>
        </section>
      </main>
      <SiteFooter commercial />
    </div>
  )
}
