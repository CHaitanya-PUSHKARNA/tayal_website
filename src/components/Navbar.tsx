import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, X, Phone, Building2, Cog, Rocket, Layers, Mail, BarChart3, Image as ImageIcon, Newspaper } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const location = useLocation()

  const navLinks = [
    { name: 'About', href: '/#about', icon: Building2 },
    { name: 'Machines', href: '/#machines', icon: Cog },
    { name: 'Capabilities', href: '/#capabilities', icon: Rocket },
    { name: 'Gallery', href: '/gallery', icon: ImageIcon },
    { name: 'Blog', href: '/blog', icon: Newspaper },
    { name: 'Analytics', href: '/analytics', icon: BarChart3 },
  ]

  const isActive = (path: string) => location.pathname === path

  const handleLinkClick = () => setIsOpen(false)

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/70 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-4">
        <Link to="/" className="flex items-center gap-3">
          <img src="/images/logo.png" alt="Shri Laxmi Enterprises" className="h-10 w-10 rounded-xl object-cover md:h-11 md:w-11" />
          <div className="hidden xs:block">
            <p className="text-base font-semibold md:text-lg">Shri Laxmi Enterprises</p>
            <p className="text-[10px] uppercase tracking-[0.2em] text-slate-500 md:text-xs md:tracking-[0.3em]">Since 1999 · Faridabad</p>
          </div>
        </Link>

        <nav className="hidden items-center gap-6 text-sm font-medium text-slate-600 lg:flex">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.href}
              className={`transition hover:text-blue-600 ${isActive(link.href) ? 'text-blue-600' : ''}`}
            >
              {link.name}
            </Link>
          ))}
          <a href="/#contact" className="transition hover:text-blue-600">Contact</a>
        </nav>

        <div className="flex items-center gap-2 md:gap-3">
          <div className="hidden items-center gap-2 rounded-full border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700 md:flex">
            <Phone className="h-4 w-4 text-blue-600" />
            <span>+91 8887373451</span>
          </div>
          <button
            onClick={() => {
              const contactSection = document.getElementById('contact')
              if (contactSection) {
                contactSection.scrollIntoView({ behavior: 'smooth' })
              } else {
                window.location.href = '/#contact'
              }
            }}
            className="hidden rounded-full bg-blue-600 px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-blue-200 transition hover:bg-blue-500 md:inline-flex"
          >
            Get a Quote
          </button>
          
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="flex h-11 w-11 min-h-[44px] min-w-[44px] items-center justify-center rounded-xl bg-slate-50 text-slate-600 lg:hidden"
            aria-label="Toggle navigation menu"
          >
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 z-40 bg-slate-900/40 backdrop-blur-sm lg:hidden"
            />
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="absolute left-0 right-0 top-full z-50 overflow-hidden border-b border-slate-200 bg-white/95 shadow-2xl backdrop-blur-xl lg:hidden"
            >
              <nav className="flex flex-col gap-1 p-6 text-sm font-semibold text-slate-700">
                {navLinks.map((link) => (
                  <Link
                    key={link.name}
                    to={link.href}
                    onClick={handleLinkClick}
                    className="flex items-center gap-4 rounded-xl px-4 py-3 transition-colors active:bg-slate-50"
                  >
                    <link.icon className="h-5 w-5 text-blue-600" /> {link.name}
                  </Link>
                ))}
                <a href="/#contact" onClick={handleLinkClick} className="flex items-center gap-4 rounded-xl px-4 py-3 transition-colors active:bg-slate-50">
                  <Mail className="h-5 w-5 text-blue-600" /> Contact
                </a>
                <div className="mt-4 flex flex-col gap-3 pt-4 border-t border-slate-100">
                  <a
                    href="tel:+918887373451"
                    className="flex items-center justify-center gap-2 rounded-xl border border-slate-200 py-3.5 text-sm font-bold text-slate-700 active:bg-slate-50"
                  >
                    <Phone className="h-4 w-4 text-blue-600" /> Call Now
                  </a>
                  <button
                    onClick={() => {
                        setIsOpen(false)
                        const contactSection = document.getElementById('contact')
                        if (contactSection) {
                          contactSection.scrollIntoView({ behavior: 'smooth' })
                        } else {
                          window.location.href = '/#contact'
                        }
                      }}
                    className="flex items-center justify-center gap-2 rounded-xl bg-blue-600 py-3.5 text-sm font-bold text-white shadow-lg shadow-blue-200 active:bg-blue-700"
                  >
                    Request for Quotation (RFQ)
                  </button>
                </div>
              </nav>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  )
}
