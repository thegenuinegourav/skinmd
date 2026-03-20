import { MapPin, Phone, Mail, Clock, Instagram, Facebook } from 'lucide-react'

const quickLinks = [
  { name: 'Medical Dermatology', href: '#services' },
  { name: 'Injectables', href: '#services' },
  { name: 'Advanced Aesthetics', href: '#services' },
  { name: 'Patient Portal', href: '#' },
  { name: 'Insurance & Forms', href: '#' },
]

export default function Footer() {
  return (
    <footer id="contact" className="relative bg-slate-deep text-white/80">
      {/* Top accent gradient line */}
      <div className="h-1 bg-gradient-to-r from-teal via-teal-dark to-clinical" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16 lg:py-20">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          {/* Brand column */}
          <div className="lg:col-span-1">
            <span className="font-display text-3xl font-semibold text-white tracking-tight">
              Skin<span className="text-teal">MD</span>
            </span>
            <p className="mt-4 text-white/50 text-sm leading-relaxed font-light">
              Nashville&apos;s premier dermatology clinic &mdash; where 30 years
              of medical expertise meets modern aesthetic innovation.
            </p>
            <div className="flex gap-3 mt-6">
              <a
                href="#"
                className="p-2.5 rounded-full bg-white/5 hover:bg-teal/20 transition-colors"
                aria-label="Instagram"
              >
                <Instagram size={18} />
              </a>
              <a
                href="#"
                className="p-2.5 rounded-full bg-white/5 hover:bg-teal/20 transition-colors"
                aria-label="Facebook"
              >
                <Facebook size={18} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-semibold text-white tracking-wider uppercase mb-6">
              Services
            </h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-sm text-white/50 hover:text-teal transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-sm font-semibold text-white tracking-wider uppercase mb-6">
              Contact
            </h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin size={16} className="text-teal mt-0.5 shrink-0" />
                <span className="text-sm text-white/50 leading-relaxed">
                  4535 Harding Pike, Suite 200
                  <br />
                  Nashville, TN 37205
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={16} className="text-teal shrink-0" />
                <span className="text-sm text-white/50">
                  (615) 555-1234
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={16} className="text-teal shrink-0" />
                <a
                  href="mailto:hello@skinmd.com"
                  className="text-sm text-white/50 hover:text-teal transition-colors"
                >
                  hello@skinmd.com
                </a>
              </li>
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h4 className="text-sm font-semibold text-white tracking-wider uppercase mb-6">
              Hours
            </h4>
            <ul className="space-y-3">
              <li className="flex items-center gap-3">
                <Clock size={16} className="text-teal shrink-0" />
                <div className="text-sm text-white/50">
                  <span className="block">Mon – Fri: 8am – 5pm</span>
                  <span className="block mt-1">Sat: 9am – 1pm</span>
                  <span className="block mt-1">Sun: Closed</span>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-16 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-white/30">
            &copy; {new Date().getFullYear()} SkinMD. All rights reserved.
          </p>
          <div className="flex gap-6 text-xs text-white/30">
            <a href="#" className="hover:text-white/60 transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-white/60 transition-colors">
              Terms of Service
            </a>
            <a href="#" className="hover:text-white/60 transition-colors">
              Accessibility
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
