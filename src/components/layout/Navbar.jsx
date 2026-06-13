import { useState, useEffect, useRef } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { services } from '../../data/services'

const navLinks = [
  { label: 'For Businesses', to: '/for-businesses' },
  { label: 'For Startups', to: '/for-startups' },
  { label: 'Pricing', to: '/pricing' },
  { label: 'Blog', to: '/blog' },
  { label: 'About', to: '/about' },
]

// Split services into 2 columns of 3
const col1 = services.slice(0, 3)
const col2 = services.slice(3, 6)

function ServicesDropdown({ open }) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0, y: 10, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 10, scale: 0.98 }}
          transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
          className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-[640px] bg-white rounded-2xl shadow-2xl shadow-navy/15 border border-gray-100 p-6"
        >
          {/* Header row */}
          <div className="flex items-center justify-between mb-4 pb-3 border-b border-gray-50">
            <p className="text-xs font-semibold text-gray-400 uppercase tracking-widest">All Services</p>
            <Link
              to="/services"
              className="text-xs font-semibold text-emerald-600 hover:text-emerald-700 flex items-center gap-1 group"
            >
              View all
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="group-hover:translate-x-0.5 transition-transform">
                <line x1="5" y1="12" x2="19" y2="12" /><polyline points="12 5 19 12 12 19" />
              </svg>
            </Link>
          </div>

          {/* 2-column grid */}
          <div className="grid grid-cols-2 gap-1">
            {[col1, col2].map((col, ci) => (
              <div key={ci} className="space-y-1">
                {col.map((svc) => (
                  <DropdownItem key={svc.slug} svc={svc} />
                ))}
              </div>
            ))}
          </div>

          {/* Footer CTA */}
          <div className="mt-4 pt-4 border-t border-gray-50 flex items-center justify-between">
            <p className="text-sm text-gray-500">Not sure which service you need?</p>
            <Link
              to="/contact"
              className="text-sm font-semibold bg-navy text-white px-4 py-2 rounded-lg hover:bg-navy-light transition-colors"
            >
              Talk to an advisor
            </Link>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

function DropdownItem({ svc }) {
  const location = useLocation()
  const isActive = location.pathname === `/services/${svc.slug}`

  return (
    <Link
      to={`/services/${svc.slug}`}
      className={`flex items-start gap-3 px-3 py-2.5 rounded-xl transition-all duration-150 group ${
        isActive ? 'bg-emerald-50' : 'hover:bg-gray-50'
      }`}
    >
      <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 mt-0.5 ${svc.color}`}>
        {svc.icon}
      </div>
      <div>
        <p className={`text-sm font-semibold leading-tight ${isActive ? 'text-emerald-700' : 'text-navy group-hover:text-emerald-600'} transition-colors`}>
          {svc.name}
        </p>
        <p className="text-xs text-gray-400 leading-relaxed mt-0.5 line-clamp-1">{svc.tagline}</p>
      </div>
    </Link>
  )
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [servicesOpen, setServicesOpen] = useState(false)
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false)
  const location = useLocation()
  const servicesRef = useRef(null)
  const hoverTimeout = useRef(null)

  const isServicesActive = location.pathname.startsWith('/services')

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    setMobileOpen(false)
    setServicesOpen(false)
    setMobileServicesOpen(false)
  }, [location])

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClick = (e) => {
      if (servicesRef.current && !servicesRef.current.contains(e.target)) {
        setServicesOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClick)
    return () => document.removeEventListener('mousedown', handleClick)
  }, [])

  const handleMouseEnter = () => {
    clearTimeout(hoverTimeout.current)
    setServicesOpen(true)
  }

  const handleMouseLeave = () => {
    hoverTimeout.current = setTimeout(() => setServicesOpen(false), 120)
  }

  const isActive = (to) => location.pathname === to

  return (
    <>
      <motion.header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled ? 'bg-white/95 backdrop-blur-md shadow-sm border-b border-gray-100' : 'bg-transparent'
        }`}
        initial={{ y: -80 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
      >
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group shrink-0">
            <div className="w-8 h-8 bg-emerald-500 rounded-lg flex items-center justify-center">
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                <path d="M9 2L15 6V12L9 16L3 12V6L9 2Z" fill="white" fillOpacity="0.9"/>
                <path d="M6 9H12M9 6V12" stroke="white" strokeWidth="1.5" strokeLinecap="round"/>
              </svg>
            </div>
            <span className="text-xl font-bold tracking-tight text-navy">
              Clear<span className="text-emerald-500">Ledger</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <ul className="hidden lg:flex items-center gap-1">
            {/* Services with dropdown */}
            <li
              ref={servicesRef}
              className="relative"
              onMouseEnter={handleMouseEnter}
              onMouseLeave={handleMouseLeave}
            >
              <button
                className={`relative flex items-center gap-1 px-4 py-2 text-sm font-medium transition-colors rounded-lg ${
                  isServicesActive ? 'text-emerald-600' : 'text-gray-600 hover:text-navy'
                }`}
                onClick={() => setServicesOpen(!servicesOpen)}
                aria-expanded={servicesOpen}
              >
                Services
                <motion.svg
                  width="12" height="12" viewBox="0 0 24 24" fill="none"
                  stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"
                  animate={{ rotate: servicesOpen ? 180 : 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <polyline points="6 9 12 15 18 9" />
                </motion.svg>
                {isServicesActive && (
                  <motion.span
                    layoutId="active-indicator"
                    className="absolute bottom-0 left-4 right-4 h-0.5 bg-emerald-500 rounded-full"
                  />
                )}
              </button>
              <ServicesDropdown open={servicesOpen} />
            </li>

            {/* Regular nav links */}
            {navLinks.map((link) => (
              <li key={link.to}>
                <Link
                  to={link.to}
                  className={`relative px-4 py-2 text-sm font-medium transition-colors rounded-lg ${
                    isActive(link.to) ? 'text-emerald-600' : 'text-gray-600 hover:text-navy'
                  }`}
                >
                  {link.label}
                  {isActive(link.to) && (
                    <motion.span
                      layoutId="active-indicator"
                      className="absolute bottom-0 left-4 right-4 h-0.5 bg-emerald-500 rounded-full"
                    />
                  )}
                </Link>
              </li>
            ))}
          </ul>

          {/* CTA */}
          <div className="hidden lg:flex items-center gap-3">
            <Link to="/contact" className="text-sm font-medium text-gray-600 hover:text-navy transition-colors">
              Sign in
            </Link>
            <Link
              to="/contact"
              className="bg-navy text-white text-sm font-semibold px-5 py-2.5 rounded-xl hover:bg-navy-light transition-all duration-200 hover:shadow-lg hover:shadow-navy/20 hover:-translate-y-0.5"
            >
              Book a Call
            </Link>
          </div>

          {/* Hamburger */}
          <button
            className="lg:hidden w-10 h-10 flex flex-col items-center justify-center gap-1.5 rounded-lg hover:bg-gray-100 transition-colors"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            <motion.span className="w-5 h-0.5 bg-navy block rounded-full origin-center"
              animate={mobileOpen ? { rotate: 45, y: 8 } : { rotate: 0, y: 0 }}
              transition={{ duration: 0.2 }} />
            <motion.span className="w-5 h-0.5 bg-navy block rounded-full"
              animate={mobileOpen ? { opacity: 0 } : { opacity: 1 }}
              transition={{ duration: 0.2 }} />
            <motion.span className="w-5 h-0.5 bg-navy block rounded-full origin-center"
              animate={mobileOpen ? { rotate: -45, y: -8 } : { rotate: 0, y: 0 }}
              transition={{ duration: 0.2 }} />
          </button>
        </nav>
      </motion.header>

      {/* ── Mobile overlay ── */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className="fixed inset-0 z-40 bg-white flex flex-col overflow-y-auto"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.25 }}
          >
            {/* Mobile header */}
            <div className="flex items-center justify-between px-6 h-16 shrink-0">
              <Link to="/" className="flex items-center gap-2">
                <div className="w-8 h-8 bg-emerald-500 rounded-lg flex items-center justify-center">
                  <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                    <path d="M9 2L15 6V12L9 16L3 12V6L9 2Z" fill="white" fillOpacity="0.9"/>
                    <path d="M6 9H12M9 6V12" stroke="white" strokeWidth="1.5" strokeLinecap="round"/>
                  </svg>
                </div>
                <span className="text-xl font-bold text-navy">Clear<span className="text-emerald-500">Ledger</span></span>
              </Link>
            </div>

            <nav className="flex-1 flex flex-col px-6 pt-2 pb-4">
              {/* Services accordion */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.05 }}
                className="border-b border-gray-100"
              >
                <button
                  onClick={() => setMobileServicesOpen(!mobileServicesOpen)}
                  className={`w-full flex items-center justify-between py-4 text-2xl font-semibold ${
                    isServicesActive ? 'text-emerald-600' : 'text-navy'
                  }`}
                >
                  Services
                  <motion.svg
                    width="18" height="18" viewBox="0 0 24 24" fill="none"
                    stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"
                    animate={{ rotate: mobileServicesOpen ? 180 : 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <polyline points="6 9 12 15 18 9" />
                  </motion.svg>
                </button>

                <AnimatePresence initial={false}>
                  {mobileServicesOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="pb-3 space-y-1">
                        <Link
                          to="/services"
                          className="flex items-center gap-2 px-3 py-2 rounded-xl text-sm font-semibold text-emerald-600 hover:bg-emerald-50 transition-colors"
                        >
                          View all services →
                        </Link>
                        {services.map((svc) => (
                          <Link
                            key={svc.slug}
                            to={`/services/${svc.slug}`}
                            className={`flex items-center gap-3 px-3 py-2.5 rounded-xl transition-colors ${
                              location.pathname === `/services/${svc.slug}`
                                ? 'bg-emerald-50 text-emerald-700'
                                : 'text-navy hover:bg-gray-50'
                            }`}
                          >
                            <div className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 ${svc.color}`}>
                              {svc.icon}
                            </div>
                            <div>
                              <p className="text-sm font-semibold leading-tight">{svc.name}</p>
                              <p className="text-xs text-gray-400 mt-0.5">{svc.tagline}</p>
                            </div>
                          </Link>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>

              {/* Other links */}
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.to}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: (i + 1) * 0.06 }}
                >
                  <Link
                    to={link.to}
                    className={`block py-4 text-2xl font-semibold border-b border-gray-100 ${
                      isActive(link.to) ? 'text-emerald-600' : 'text-navy'
                    }`}
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}
            </nav>

            <div className="px-6 pb-12 shrink-0">
              <Link
                to="/contact"
                className="block w-full py-3.5 bg-navy text-white text-center font-semibold rounded-xl"
              >
                Book a Call
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
