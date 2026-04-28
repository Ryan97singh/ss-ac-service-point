import Link from "next/link";

const quickLinks = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/about", label: "About Us" },
  { href: "/areas", label: "Service Areas" },
  { href: "/contact", label: "Contact" },
];

const serviceLinks = [
  { href: "/services", label: "Split AC Repair" },
  { href: "/services", label: "Gas Refilling" },
  { href: "/services", label: "AC Installation" },
  { href: "/services", label: "Deep Cleaning" },
  { href: "/services", label: "AMC Plans" },
];

const areaLinks = [
  "HSR Layout",
  "Koramangala",
  "BTM Layout",
  "Indiranagar",
  "Whitefield",
  "Electronic City",
];

export default function Footer() {
  return (
    <footer className="bg-[#0B2545] text-white" aria-label="Site footer">
      <div className="max-w-7xl mx-auto px-4 py-12 md:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-10">
          {/* Brand column */}
          <div>
            <Link href="/" className="flex items-center gap-2 mb-4" aria-label="SS AC Service Point home">
              <div className="w-9 h-9 bg-[#1F6FEB] rounded-lg flex items-center justify-center">
                <svg
                  className="w-5 h-5 text-white"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2.5}
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                  />
                </svg>
              </div>
              <div className="flex flex-col leading-tight">
                <span className="text-white font-bold text-base leading-none">SS AC Service</span>
                <span className="text-blue-300 text-xs font-medium leading-none mt-0.5">Point — Bangalore</span>
              </div>
            </Link>
            <p className="text-blue-200 text-sm leading-relaxed mb-4">
              Bangalore&apos;s most trusted AC repair and service company. Certified technicians, transparent pricing, 30-day warranty.
            </p>

            {/* Contact info */}
            <div className="space-y-2">
              <a
                href="tel:+919876543210"
                className="flex items-center gap-2 text-blue-200 hover:text-white text-sm transition-colors group"
                aria-label="Call +91 98765 43210"
              >
                <svg className="w-4 h-4 text-[#1F6FEB] flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                +91 98765 43210
              </a>
              <a
                href="https://wa.me/919876543210?text=Hi%2C%20I%20need%20AC%20repair%20service"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-blue-200 hover:text-white text-sm transition-colors"
                aria-label="WhatsApp SS AC Service Point"
              >
                <svg className="w-4 h-4 text-green-400 flex-shrink-0" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
                WhatsApp Us
              </a>
              <div className="flex items-start gap-2 text-blue-200 text-sm">
                <svg className="w-4 h-4 text-[#1F6FEB] flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <span>Bangalore, Karnataka — 560001</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-bold text-sm uppercase tracking-wider mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.href + link.label}>
                  <Link
                    href={link.href}
                    className="text-blue-200 hover:text-white text-sm transition-colors hover:translate-x-1 inline-flex items-center gap-1.5 group"
                  >
                    <svg className="w-3 h-3 text-[#1F6FEB] opacity-0 group-hover:opacity-100 transition-opacity" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3} aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                    </svg>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-white font-bold text-sm uppercase tracking-wider mb-4">
              Our Services
            </h3>
            <ul className="space-y-2">
              {serviceLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-blue-200 hover:text-white text-sm transition-colors inline-flex items-center gap-1.5 group"
                  >
                    <svg className="w-3 h-3 text-[#1F6FEB] opacity-0 group-hover:opacity-100 transition-opacity" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3} aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                    </svg>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Hours + Areas */}
          <div>
            <h3 className="text-white font-bold text-sm uppercase tracking-wider mb-4">
              Hours &amp; Areas
            </h3>
            <div className="space-y-1 mb-6">
              <p className="text-blue-200 text-sm">
                <span className="text-white font-medium">Mon – Sat:</span> 8:00 AM – 8:00 PM
              </p>
              <p className="text-blue-200 text-sm">
                <span className="text-white font-medium">Sunday:</span> 9:00 AM – 6:00 PM
              </p>
            </div>

            <h4 className="text-white font-semibold text-sm mb-2">Service Areas</h4>
            <div className="flex flex-wrap gap-1.5">
              {areaLinks.map((area) => (
                <Link
                  key={area}
                  href="/areas"
                  className="text-xs text-blue-300 hover:text-white bg-white/5 hover:bg-white/10 border border-white/10 rounded-full px-2.5 py-1 transition-colors"
                >
                  {area}
                </Link>
              ))}
              <Link
                href="/areas"
                className="text-xs text-[#1F6FEB] hover:text-white font-medium px-2.5 py-1 transition-colors"
              >
                +more →
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 py-4 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="text-blue-300 text-xs text-center sm:text-left">
            &copy; {new Date().getFullYear()} SS AC Service Point. All rights reserved. Bangalore, Karnataka.
          </p>
          <p className="text-blue-400 text-xs">
            Licensed &amp; Insured AC Service Provider
          </p>
        </div>
      </div>

      {/* Mobile bottom padding to account for fixed CTA bar */}
      <div className="h-16 md:h-0" aria-hidden="true" />
    </footer>
  );
}
