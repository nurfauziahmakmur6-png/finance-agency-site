import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { FadeUp, StaggerContainer, StaggerItem } from '../components/ui/AnimateInView'
import CTABanner from '../components/home/CTABanner'
import { services } from '../data/services'

export default function Services() {
  return (
    <main className="pt-20">
      {/* Hero */}
      <section className="bg-cream py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#e5e7eb33_1px,transparent_1px),linear-gradient(to_bottom,#e5e7eb33_1px,transparent_1px)] bg-[size:48px_48px]" />
        <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl" />
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <FadeUp>
            <span className="inline-block bg-emerald-50 border border-emerald-200 text-emerald-700 text-sm font-medium px-4 py-1.5 rounded-full mb-6">
              Our Services
            </span>
            <h1 className="text-5xl lg:text-6xl font-black text-navy mb-6">
              Comprehensive financial services for every stage
            </h1>
            <p className="text-xl text-gray-500 leading-relaxed max-w-2xl mx-auto mb-10">
              From foundational bookkeeping to high-level CFO strategy, we offer a full suite of accounting and financial services that grow with your business.
            </p>
            <Link
              to="/contact"
              className="inline-block bg-navy text-white font-semibold px-8 py-4 rounded-xl hover:bg-navy-light hover:-translate-y-0.5 hover:shadow-xl transition-all duration-200"
            >
              Book a Free Consultation
            </Link>
          </FadeUp>
        </div>
      </section>

      {/* Services grid */}
      <section className="bg-white py-24 lg:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <StaggerContainer className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((svc) => (
              <StaggerItem key={svc.slug}>
                <motion.div
                  whileHover={{ y: -6, boxShadow: '0 24px 60px rgba(11,31,58,0.12)' }}
                  transition={{ duration: 0.25 }}
                  className="bg-white border border-gray-100 rounded-2xl p-8 h-full flex flex-col shadow-sm"
                >
                  {/* Icon */}
                  <div className={`w-12 h-12 rounded-xl ${svc.color} flex items-center justify-center mb-5`}>
                    {svc.icon}
                  </div>

                  <h3 className="text-xl font-bold text-navy mb-2">{svc.fullName}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed flex-1 mb-6">{svc.description}</p>

                  {/* Included bullet preview */}
                  <ul className="space-y-2 mb-6">
                    {svc.included.slice(0, 3).map((item) => (
                      <li key={item.title} className="flex items-center gap-2 text-sm text-gray-600">
                        <span className="w-4 h-4 rounded-full bg-emerald-500 text-white text-[10px] flex items-center justify-center shrink-0">✓</span>
                        {item.title}
                      </li>
                    ))}
                  </ul>

                  <Link
                    to={`/services/${svc.slug}`}
                    className="mt-auto inline-flex items-center gap-2 text-sm font-semibold text-navy hover:text-emerald-600 transition-colors group"
                  >
                    Learn more
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="group-hover:translate-x-1 transition-transform">
                      <line x1="5" y1="12" x2="19" y2="12" /><polyline points="12 5 19 12 12 19" />
                    </svg>
                  </Link>
                </motion.div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      <CTABanner />
    </main>
  )
}
