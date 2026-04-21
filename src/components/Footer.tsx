import { Link } from 'react-router-dom'
import { Phone, Mail, MapPin, Linkedin, Facebook, Twitter } from 'lucide-react'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-slate-900 pt-16 pb-8 text-white">
      <div className="mx-auto max-w-6xl px-4">
        <div className="grid gap-12 lg:grid-cols-4">
          {/* Brand Col */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3">
              <img src="/images/logo.png" alt="Logo" className="h-10 w-10 rounded-xl" />
              <div>
                <p className="text-lg font-bold">Shri Laxmi Enterprises</p>
                <p className="text-[10px] uppercase tracking-widest text-slate-400">Since 1999</p>
              </div>
            </div>
            <p className="mt-6 text-sm leading-relaxed text-slate-400">
              Faridabad's leading precision CNC machining workshop serving automotive, oil & gas, and industrial machinery sectors with excellence.
            </p>
            <div className="mt-6 flex gap-4">
              <a href="#" className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-800 text-white transition hover:bg-blue-600">
                <Linkedin className="h-5 w-5" />
              </a>
              <a href="#" className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-800 text-white transition hover:bg-blue-600">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-800 text-white transition hover:bg-blue-600">
                <Twitter className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-widest text-blue-400">Quick Links</h4>
            <ul className="mt-6 space-y-3 text-sm text-slate-300">
              <li><Link to="/#about" className="hover:text-white transition">About Us</Link></li>
              <li><Link to="/#machines" className="hover:text-white transition">Machines</Link></li>
              <li><Link to="/#capabilities" className="hover:text-white transition">Capabilities</Link></li>
              <li><Link to="/gallery" className="hover:text-white transition">Gallery</Link></li>
              <li><Link to="/blog" className="hover:text-white transition">Blog</Link></li>
              <li><Link to="/analytics" className="hover:text-white transition">Market Insights</Link></li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-widest text-blue-400">Services</h4>
            <ul className="mt-6 space-y-3 text-sm text-slate-300">
              <li><Link to="/#machines" className="hover:text-white transition">CNC Turning</Link></li>
              <li><Link to="/#capabilities" className="hover:text-white transition">Precision Machining</Link></li>
              <li><Link to="/#capabilities" className="hover:text-white transition">Prototype to Batch</Link></li>
              <li><Link to="/#contact" className="hover:text-white transition">Quality Inspection</Link></li>
              <li><Link to="/#contact" className="hover:text-white transition">RFQ Request</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-widest text-blue-400">Contact Us</h4>
            <ul className="mt-6 space-y-4 text-sm text-slate-300">
              <li className="flex items-start gap-3">
                <Phone className="h-5 w-5 text-blue-400 shrink-0" />
                <span>+91 8887373451</span>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="h-5 w-5 text-blue-400 shrink-0" />
                <span>sales@shrilaxmienterprises.in</span>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-blue-400 shrink-0" />
                <span className="text-xs leading-relaxed">
                  E55, SEC- 23, 24, Opp. Punjab Rolling Mill Chowk, Faridabad, Haryana
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 border-t border-slate-800 pt-8 flex flex-col items-center justify-between gap-4 md:flex-row">
          <p className="text-xs text-slate-500">
            © {currentYear} Shri Laxmi Enterprises. All rights reserved.
          </p>
          <div className="flex gap-6 text-xs text-slate-500">
            <a href="#" className="hover:text-white">Privacy Policy</a>
            <a href="#" className="hover:text-white">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
