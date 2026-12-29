import { createFileRoute } from '@tanstack/react-router'
import { ArrowRight, Check, Heart, ShieldCheck, Sparkles } from 'lucide-react'

import { FaqList } from '../components/FaqList'
import type { GuideItem } from '../components/GuideSection'
import { GuideSection } from '../components/GuideSection'
import { SiteFooter } from '../components/SiteFooter'
import { SiteHeader } from '../components/SiteHeader'
import { SunMark } from '../components/SunMark'

const pageDescription = 'About Solara Cleaning Services, a family-owned house cleaning company in St. Petersburg, FL. See how we work, who we send, and where we clean in Pinellas County.'

export const Route = createFileRoute('/about')({
  component: AboutPage,
  head: () => ({
    meta: [
      { title: 'About Solara | Family-Owned House Cleaning in St. Petersburg' },
      { name: 'description', content: pageDescription },
      { property: 'og:title', content: 'About Solara | Family-Owned House Cleaning in St. Petersburg' },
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

const howWeWork: GuideItem[] = [
  { heading: '1. See your price first', text: <>Enter your bedrooms, bathrooms, service, and frequency on the <a href="/book-now">booking form</a> to see a quote before you schedule. Offices and post-construction projects are priced individually, so we ask for a few more details.</> },
  { heading: '2. Tell us about your home', text: 'Share your priorities, pets, delicate surfaces, parking, and entry instructions. You do not need to be home. Many clients use a door code or lockbox, and we confirm the details before the visit.' },
  { heading: '3. We bring what we need', text: 'Our cleaners arrive with professional tools and products. They follow the checklist for the service you booked, along with your notes. If you would like us to use a product of your own, leave it out with instructions.' },
  { heading: '4. We follow up', text: 'We message you when your home is ready. If something was missed, contact us within 24 hours. When appropriate, our happiness guarantee may include returning to address eligible areas within the booked scope.' },
]

const homesWeClean: GuideItem[] = [
  { heading: 'Houses and condos', text: <>We clean everything from downtown condos to older bungalows and larger family homes. A <a href="/standard-cleaning">standard clean</a> suits a maintained home. A <a href="/deep-cleaning">deep clean</a> adds baseboards, trim, vents, and interior glass.</> },
  { heading: 'Busy households', text: <><a href="/recurring-cleaning">Recurring cleaning</a> is 15% off weekly, 10% off biweekly, and 5% off monthly. We keep your preferences on file and aim to send the same cleaner each time.</> },
  { heading: 'Moves and renovations', text: <><a href="/move-in-out-cleaning">Move-in and move-out cleaning</a> includes empty cabinets and the inside of the oven and refrigerator. <a href="/post-construction-cleaning">Post-construction cleaning</a> removes the fine dust that contractors leave behind.</> },
  { heading: 'Rentals and workplaces', text: <>We offer Airbnb cleaning for vacation rentals and <a href="/office-cleaning">office cleaning</a> for small workplaces. Contact us before your first rental turnover to agree on timing, linens, and restocking.</> },
]

const aboutFaqs = [
  { question: 'Is Solara Cleaning Services locally owned?', answer: 'Yes. Solara is a local, family-owned cleaning company serving St. Petersburg and Pinellas County, Florida.' },
  { question: 'Who will clean my home?', answer: 'A vetted, insured cleaner who has been trained to our standards. We aim to send the same person to recurring visits, although another team member may step in for illness, vacation, or scheduling.' },
  { question: 'What makes a good first cleaning?', answer: 'Choose a deep clean if you see buildup on trim, fixtures, or shower walls. Choose a standard clean if your home is cleaned regularly. Clear clutter from the surfaces and floors you want us to reach.' },
  { question: 'Do I have to sign up for regular visits?', answer: 'No. You can book a one-time cleaning. If you would like regular help, choose weekly, biweekly, or monthly visits and save 5% to 15%.' },
  { question: 'How can I contact Solara?', answer: 'You can call us at (727) 594-8636. Our office is open from 8 AM to 8 PM. You can also get a quote and book online.' },
]

function AboutPage() {
  const pageUrl = 'https://solaracleaningfl.com/about'
  const structuredData = [
    { '@context': 'https://schema.org', '@type': 'AboutPage', name: 'About Solara Cleaning Services', description: pageDescription, url: pageUrl, mainEntity: { '@type': 'LocalBusiness', '@id': 'https://solaracleaningfl.com/#business', name: 'Solara Cleaning Services', url: 'https://solaracleaningfl.com/', telephone: '+1-727-594-8636' } },
    { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: aboutFaqs.map((faq) => ({ '@type': 'Question', name: faq.question, acceptedAnswer: { '@type': 'Answer', text: faq.answer } })) },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://solaracleaningfl.com/' },
      { '@type': 'ListItem', position: 2, name: 'About', item: pageUrl },
    ] },
  ]

  return (
    <div className="site-shell about-page-shell" id="top">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, '\\u003c') }} />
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
              <img src="/images/team-cleaning.jpg" alt="Vacuum cleaning colorful confetti from a carpet" width={1400} height={1050} loading="eager" fetchPriority="high" />
            </div>
            <div className="about-accent-image">
              <img src="/images/cleaning-sun.jpg" alt="Sunlight and greenery through a home window" width={540} height={360} loading="lazy" />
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

        <GuideSection
          id="how-we-work"
          eyebrow="How we work"
          title="What to expect with Solara"
          intro="From your first quote to the message that your home is ready, here is how a visit works."
          items={howWeWork}
        />

        <section className="about-areas section" aria-labelledby="about-areas-title">
          <div>
            <div>
              <p className="eyebrow">Where we clean</p>
              <h2 id="about-areas-title">A local cleaning company for Pinellas County</h2>
            </div>
            <div className="about-areas-copy">
              <p>We clean homes throughout St. Petersburg, Gulfport, South Pasadena, Kenneth City, and Pinellas Park, and north through Seminole, Largo, Belleair, Belleair Bluffs, and Clearwater. Along the coast, we serve Tierra Verde, St. Pete Beach, Treasure Island, Madeira Beach, and Indian Rocks Beach.</p>
              <p>Working close to the Gulf shapes how we clean. Sand can scratch floors if it is mopped before it is vacuumed. Humidity helps soap film linger in bathrooms, and salt air leaves a haze on glass near balcony doors. Tell us how your household uses its entries and bathrooms, and we can put those areas first.</p>
              <p>See our <a href="/service-areas">Pinellas County service areas</a> for local cleaning tips, or enter your ZIP code when you book to check availability at your address.</p>
            </div>
          </div>
        </section>

        <GuideSection
          id="homes-we-clean"
          eyebrow="Who we help"
          title="Homes and spaces we clean"
          items={homesWeClean}
          linksLabel="Helpful guides"
          links={[
            { href: '/blog/hiring-house-cleaning-company-st-petersburg', label: 'How to choose a house cleaning company in St. Petersburg' },
            { href: '/blog/house-cleaning-cost-st-petersburg-fl', label: 'What house cleaning costs in St. Petersburg' },
          ]}
        />

        <section className="service-faq section" aria-labelledby="about-faq-title">
          <div className="service-faq-heading">
            <p className="eyebrow">Good to know</p>
            <h2 id="about-faq-title">Questions about Solara</h2>
            <p>See our <a href="/faq">full cleaning FAQ</a> for pricing, pets, supplies, and cancellations.</p>
          </div>
          <FaqList items={aboutFaqs.map((faq) => ({ ...faq, category: 'About Solara' }))} />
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
