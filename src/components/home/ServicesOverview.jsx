import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { FadeUp, StaggerContainer, StaggerItem } from '../ui/AnimateInView'

const services = [
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" />
        <polyline points="14 2 14 8 20 8" />
        <line x1="16" y1="13" x2="8" y2="13" />
        <line x1="16" y1="17" x2="8" y2="17" />
        <polyline points="10 9 9 9 8 9" />
      </svg>
    ),
    title: 'Bookkeeping',
    description: 'Accurate, real-time records of every transaction. We keep your books clean so you always know exactly where you stand.',
    color: 'bg-blue-50 text-blue-600',
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="3" width="20" height="14" rx="2" ry="2" />
        <line x1="8" y1="21" x2="16" y2="21" />
        <line x1="12" y1="17" x2="12" y2="21" />
      </svg>
    ),
    title: 'Tax Planning',
    description: 'Proactive strategies to minimize your tax burden year-round — not just during tax season. We find deductions others miss.',
    color: 'bg-emerald-50 text-emerald-600',
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="22 7 13.5 15.5 8.5 10.5 2 17" />
        <polyline points="16 7 22 7 22 13" />
      </svg>
    ),
    title: 'CFO Advisory',
    description: 'Fractional CFO services that give you executive-level financial leadership without the full-time executive price tag.',
    color: 'bg-purple-50 text-purple-600',
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" />
        <line x1="12" y1="8" x2="12" y2="12" />
        <line x1="12" y1="16" x2="12.01" y2="16" />
      </svg>
    ),
    title: 'Payroll Management',
    description: 'Stress-free, compliant payroll processing for your entire team — on time, every time, with full tax filing included.',
    color: 'bg-amber-50 text-amber-600',
  },
]

export default function ServicesOverview() {
  return (
    <section className="bg-cream py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeUp className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-emerald-600 font-semibold text-sm uppercase tracking-wider">What we do</span>
          <h2 className="text-4xl lg:text-5xl font-black text-navy mt-3 mb-5">
            Everything your finances need, under one roof
          </h2>
          <p className="text-lg text-gray-500">
            From day-to-day bookkeeping to high-level strategic planning, we cover the full spectrum of financial services your business requires.
          </p>
        </FadeUp>

        <StaggerContainer className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((svc) => (
            <StaggerItem key={svc.title}>
              <motion.div
                whileHover={{ y: -6, boxShadow: '0 20px 60px rgba(11,31,58,0.12)' }}
                transition={{ duration: 0.25 }}
                className="bg-white rounded-2xl p-6 border border-gray-100 cursor-pointer h-full flex flex-col"
              >
                <div className={`w-12 h-12 rounded-xl ${svc.color} flex items-center justify-center mb-4`}>
                  {svc.icon}
                </div>
                <h3 className="text-lg font-bold text-navy mb-2">{svc.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed flex-1">{svc.description}</p>
                <Link
                  to="/services"
                  className="mt-4 text-sm font-semibold text-emerald-600 hover:text-emerald-700 flex items-center gap-1 group"
                >
                  Learn more
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="group-hover:translate-x-1 transition-transform">
                    <line x1="5" y1="12" x2="19" y2="12" />
                    <polyline points="12 5 19 12 12 19" />
                  </svg>
                </Link>
              </motion.div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  )
}
