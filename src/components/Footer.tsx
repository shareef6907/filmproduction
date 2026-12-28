'use client'

import Link from 'next/link'

const services = [
  { name: 'Film production in Bahrain', href: '/' },
  { name: 'Planning a shoot in Bahrain', href: '/film-production-bahrain' },
  { name: 'Corporate Video', href: '/corporate-video-production' },
  { name: 'Commercial Production', href: '/commercial-production' },
  { name: 'TV Commercials', href: '/tv-commercial-production' },
  { name: 'Event Videography', href: '/event-videography' },
  { name: 'Music Videos', href: '/music-video-production' },
  { name: 'Real Estate Tours', href: '/real-estate-video-tours' },
  { name: 'Restaurant Videos', href: '/food-and-restaurant-video' },
  { name: 'Wedding Films', href: '/wedding-videography' },
  { name: 'Video Production Bahrain', href: '/video-production-bahrain' },
  { name: 'Brand Films', href: '/brand-film-production' },
  { name: 'Documentaries', href: '/documentary-film-production' },
  { name: 'Product Videos', href: '/product-video-production' },
  { name: 'Social Media Video', href: '/social-media-video-content' },
  { name: 'Animation & Motion', href: '/animation-motion-graphics' },
  { name: 'Explainer Videos', href: '/explainer-video-production' },
  { name: 'Testimonial Videos', href: '/testimonial-video-production' },
  { name: 'Promotional Video', href: '/promotional-video-bahrain' },
  { name: 'Video Editing', href: '/video-editing-services' },
  { name: 'Live Streaming', href: '/live-streaming-bahrain' },
  { name: 'Virtual Events', href: '/virtual-event-production' },
  { name: 'Construction Timelapse', href: '/construction-timelapse-video' },
  { name: 'Hotel & Hospitality', href: '/hospitality-hotel-video' },
  { name: 'Healthcare Video', href: '/healthcare-medical-video' },
  { name: 'Education Video', href: '/educational-video-production' },
  { name: 'Automotive Video', href: '/automotive-video-production' },
  { name: 'Fashion Video', href: '/fashion-video-production' },
  { name: 'Sports Video', href: '/sports-video-production' },
  { name: 'Influencer Video', href: '/influencer-video-content' },
  { name: 'Behind the Scenes', href: '/behind-the-scenes-content' },
  { name: 'Photography', href: '/photography-services-bahrain' },
]

const ourSites = [
  { name: 'Cinematic Web Works', href: 'https://cinematicwebworks.com', external: true },
  { name: 'Bahrain Nights', href: 'https://bahrainnights.com', external: true },
  { name: 'Premiera Live', href: 'https://www.premieralive.com', external: true },
]

const resources = [
  { name: 'Our Work', href: '/#work' },
  { name: 'Blog', href: '/blog' },
  { name: 'Contact', href: '/#contact' },
]

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-film-dark border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 py-16">
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand Column */}
          <div className="lg:col-span-1">
            <h3 className="font-display text-2xl text-white mb-4">
              Film Production <span className="text-film-gold">Bahrain</span>
            </h3>
            <p className="text-film-light/60 text-sm mb-6 leading-relaxed">
              Commercial-grade video production for brands that demand more. 
              A Premiera Live company.
            </p>
            {/* Social Links */}
            <div className="flex gap-4">
              <Link
                href="https://instagram.com/hdvideos"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-film-gold/20 hover:text-film-gold transition-all"
                aria-label="Instagram"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                </svg>
              </Link>
              <Link
                href="https://wa.me/97339007750"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-film-gold/20 hover:text-film-gold transition-all"
                aria-label="WhatsApp"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
              </Link>
            </div>
          </div>

          {/* Services Column */}
          <div>
            <h4 className="heading-display text-white text-sm tracking-wider mb-6">
              Services
            </h4>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-2.5">
              {services.map((service) => (
                <li key={service.href}>
                  <Link
                    href={service.href}
                    className="text-film-light/60 text-sm hover:text-film-gold transition-colors"
                  >
                    {service.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Our Sites Column */}
          <div>
            <h4 className="heading-display text-white text-sm tracking-wider mb-6">
              Our Sites
            </h4>
            <ul className="space-y-3">
              {ourSites.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    target={link.external ? '_blank' : undefined}
                    rel={link.external ? 'noopener noreferrer' : undefined}
                    className="text-film-light/60 text-sm hover:text-film-gold transition-colors inline-flex items-center gap-1"
                  >
                    {link.name}
                    {link.external && (
                      <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                      </svg>
                    )}
                  </Link>
                </li>
              ))}
            </ul>

            <h4 className="heading-display text-white text-sm tracking-wider mt-8 mb-6">
              Resources
            </h4>
            <ul className="space-y-3">
              {resources.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-film-light/60 text-sm hover:text-film-gold transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div>
            <h4 className="heading-display text-white text-sm tracking-wider mb-6">
              Contact
            </h4>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start gap-3">
                <svg className="w-5 h-5 text-film-gold mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                <Link href="tel:+97339007750" className="text-film-light/60 hover:text-film-gold transition-colors">
                  +973 3900 7750
                </Link>
              </li>
              <li className="flex items-start gap-3">
                <svg className="w-5 h-5 text-film-gold mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                <Link href="mailto:ceo@bahrainnights.com" className="text-film-light/60 hover:text-film-gold transition-colors break-all">
                  ceo@bahrainnights.com
                </Link>
              </li>
              <li className="flex items-start gap-3">
                <svg className="w-5 h-5 text-film-gold mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <span className="text-film-light/60">
                  Manama, Kingdom of Bahrain
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/5">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-film-light/40">
            <p>
              © {currentYear} Film Production Bahrain by Premiera Live. Bahrain Nights Premiera Live · CR 113587-1.
            </p>
            <p>
              @hdvideos
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
