import { ArrowRight, MapPin } from 'lucide-react'
import { Link } from '@tanstack/react-router'

import { SunMark } from './SunMark'

type SiteFooterProps = {
  commercial?: boolean
}

export const googleBusinessProfileUrl = 'https://share.google/GHzEAK3FgMMjvyhge'

export function SiteFooter({ commercial = false }: SiteFooterProps) {
  return (
    <footer>
      <div className="footer-brand">
        <a className="brand inverse" href="/"><SunMark /><span className="brand-copy"><strong>Solara</strong><small>cleaning services</small></span></a>
        <p>{commercial ? 'House and office cleaning services in St. Petersburg and nearby Pinellas County, Florida.' : 'House cleaning services in St. Petersburg and nearby Pinellas County, Florida.'}</p>
      </div>
      <div className="footer-links"><h3>Explore</h3><a href="/#services">Cleaning services</a><a href="/request-a-quote">Request a quote</a><a href="/service-areas">Service areas</a><a href="/about">Our approach</a><a href="/blog">Blog</a><a href="/faq">Cleaning FAQ</a></div>
      <div className="footer-links" data-nosnippet=""><h3>Say hello</h3><a href="tel:+17275948636">(727) 594-8636</a><a href="mailto:hello@solaracleaningfl.com">hello@solaracleaningfl.com</a><a className="footer-google" href={googleBusinessProfileUrl} target="_blank" rel="noreferrer"><MapPin size={16} aria-hidden="true" /> Find us on Google</a><span>Office Hours: 8AM - 8PM</span><span>Serving Pinellas County</span></div>
      <div className="cleaner-callout">
        <div><h3>Become a Cleaner</h3><p>Looking for flexible cleaning work? Partner with us to provide professional cleaning across Pinellas County.</p></div>
        <Link className="button cleaner-button" to="/apply">Apply Now <ArrowRight size={17} /></Link>
      </div>
      <div className="footer-bottom"><span>© 2026 Solara Cleaning Services</span><div className="footer-legal"><Link to="/privacy">Privacy Policy</Link><Link to="/terms">Terms of Service</Link></div><span>Insured · Detail obsessed · Locally loved</span></div>
    </footer>
  )
}
