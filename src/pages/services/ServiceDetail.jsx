import { useParams, Link, Navigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { services } from '../../data/services'
import { FadeUp, StaggerContainer, StaggerItem } from '../../components/ui/AnimateInView'
import CTABanner from '../../components/home/CTABanner'

const CheckIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="20 6 9 17 4 12" />
  </svg>
)

export default function ServiceDetail() {
  const { slug } = useParams()
  const svc = services.find((s) => s.slug === slug)

  if (!svc) return <Navigate to="/services" replace />

  const currentIndex = services.findIndex((s) => s.slug === slug)
  const prev = services[currentIndex - 1] ?? null
  const next = services[currentIndex + 1] ?? null

  return (
    <main className="pt-20">
      {/* ── Hero ── */}
      <section className="bg-cream pt-16 pb-0 relative overflow-hidden">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#e5e7eb33_1px,transparent_1px),linear-gradient(to_bottom,#e5e7eb33_1px,transparent_1px)] bg-[size:48px_48px]" />
        <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-500/8 rounded-full blur-3xl" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-12 lg:gap-20 items-end pb-0">
          {/* Copy */}
          <div className="pb-16 lg:pb-24">
            <FadeUp>
              {/* Breadcrumb */}
              <nav className="flex items-center gap-2 text-sm text-gray-400 mb-8">
                <Link to="/services" className="hover:text-navy transition-colors">Services</Link>
                <span>/</span>
                <span className="text-navy font-medium">{svc.fullName}</span>
              </nav>

              {/* Badge */}
              <div className={`inline-flex items-center gap-2 ${svc.color} text-sm font-semibold px-3 py-1.5 rounded-full mb-6`}>
                {svc.icon}
                {svc.name}
              </div>

              <h1 className="text-5xl lg:text-6xl font-black text-navy mb-5 leading-[1.05]">
                {svc.fullName}
              </h1>
              <p className="text-xl text-gray-500 leading-relaxed mb-10 max-w-lg">
                {svc.description}
              </p>

              <div className="flex flex-wrap gap-4">
                <Link
                  to="/contact"
                  className="bg-navy text-white font-semibold px-8 py-4 rounded-xl hover:bg-navy-light hover:-translate-y-0.5 hover:shadow-xl hover:shadow-navy/20 transition-all duration-200"
                >
                  Get Started
                </Link>
                <Link
                  to="/pricing"
                  className="bg-white border-2 border-gray-200 text-navy font-semibold px-8 py-4 rounded-xl hover:border-navy transition-all duration-200"
                >
                  View Pricing
                </Link>
              </div>
            </FadeUp>
          </div>

          {/* Hero image — flush to bottom */}
          <FadeUp delay={0.15} className="hidden lg:block">
            <div className="rounded-t-3xl overflow-hidden shadow-2xl shadow-navy/10 aspect-[4/3]">
              <img
                src={svc.image}
                alt={svc.fullName}
                className="w-full h-full object-cover"
              />
            </div>
          </FadeUp>
        </div>
      </section>

      {/* ── What's included ── */}
      <section className="bg-white py-24 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeUp className="max-w-2xl mb-14">
            <span className="text-emerald-600 font-semibold text-sm uppercase tracking-wider">What you get</span>
            <h2 className="text-4xl lg:text-5xl font-black text-navy mt-3 mb-4">
              Everything included
            </h2>
            <p className="text-lg text-gray-500">
              Every engagement covers these core deliverables as standard — no upsells, no surprises.
            </p>
          </FadeUp>

          <StaggerContainer className="grid sm:grid-cols-2 gap-6">
            {svc.included.map((item, i) => (
              <StaggerItem key={i}>
                <motion.div
                  whileHover={{ y: -4, boxShadow: '0 16px 40px rgba(11,31,58,0.08)' }}
                  transition={{ duration: 0.2 }}
                  className="bg-gray-50 border border-gray-100 rounded-2xl p-7 flex gap-5"
                >
                  <div className="w-10 h-10 rounded-xl bg-emerald-500 text-white flex items-center justify-center shrink-0 mt-0.5">
                    <CheckIcon />
                  </div>
                  <div>
                    <h3 className="font-bold text-navy text-lg mb-1.5">{item.title}</h3>
                    <p className="text-gray-500 leading-relaxed">{item.desc}</p>
                  </div>
                </motion.div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* ── How it works ── */}
      <section className="bg-navy py-24 lg:py-28 relative overflow-hidden">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)] bg-[size:48px_48px]" />
        <div className="absolute right-0 top-0 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl" />
        <div className="absolute left-0 bottom-0 w-64 h-64 bg-blue-500/8 rounded-full blur-3xl" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeUp className="max-w-2xl mb-14">
            <span className="text-emerald-400 font-semibold text-sm uppercase tracking-wider">The process</span>
            <h2 className="text-4xl lg:text-5xl font-black text-white mt-3 mb-4">
              How it works
            </h2>
            <p className="text-lg text-gray-400">
              A clear, structured process from day one — so you always know what to expect.
            </p>
          </FadeUp>

          <StaggerContainer className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {svc.steps.map((step, i) => (
              <StaggerItem key={i}>
                <div className="relative">
                  {/* Connector line */}
                  {i < svc.steps.length - 1 && (
                    <div className="hidden lg:block absolute top-8 left-full w-full h-px bg-white/10 z-0" style={{ width: 'calc(100% - 2rem)' }} />
                  )}
                  <div className="relative z-10">
                    <div className="w-14 h-14 rounded-2xl bg-white/10 border border-white/20 flex items-center justify-center mb-5">
                      <span className="text-emerald-400 font-black text-lg">{step.step}</span>
                    </div>
                    <h3 className="font-bold text-white text-lg mb-2">{step.title}</h3>
                    <p className="text-gray-400 text-sm leading-relaxed">{step.body}</p>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* ── Related services ── */}
      <section className="bg-cream py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeUp className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-black text-navy">Other services</h2>
            <Link to="/services" className="text-sm font-semibold text-emerald-600 hover:text-emerald-700 flex items-center gap-1 group">
              All services
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="group-hover:translate-x-0.5 transition-transform">
                <line x1="5" y1="12" x2="19" y2="12" /><polyline points="12 5 19 12 12 19" />
              </svg>
            </Link>
          </FadeUp>

          <StaggerContainer className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {services
              .filter((s) => s.slug !== slug)
              .slice(0, 3)
              .map((s) => (
                <StaggerItem key={s.slug}>
                  <Link
                    to={`/services/${s.slug}`}
                    className="flex items-center gap-4 bg-white border border-gray-100 rounded-2xl p-5 hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 group"
                  >
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${s.color}`}>
                      {s.icon}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold text-navy group-hover:text-emerald-600 transition-colors">{s.name}</p>
                      <p className="text-xs text-gray-400 truncate mt-0.5">{s.tagline}</p>
                    </div>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-gray-300 group-hover:text-emerald-500 transition-colors shrink-0">
                      <line x1="5" y1="12" x2="19" y2="12" /><polyline points="12 5 19 12 12 19" />
                    </svg>
                  </Link>
                </StaggerItem>
              ))}
          </StaggerContainer>

          {/* Prev / Next navigation */}
          {(prev || next) && (
            <FadeUp delay={0.1} className="flex items-center justify-between mt-8 pt-8 border-t border-gray-200">
              {prev ? (
                <Link
                  to={`/services/${prev.slug}`}
                  className="flex items-center gap-3 text-gray-500 hover:text-navy transition-colors group"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="group-hover:-translate-x-1 transition-transform">
                    <line x1="19" y1="12" x2="5" y2="12" /><polyline points="12 19 5 12 12 5" />
                  </svg>
                  <div className="text-left">
                    <p className="text-xs text-gray-400">Previous</p>
                    <p className="font-semibold text-sm">{prev.name}</p>
                  </div>
                </Link>
              ) : <div />}
              {next ? (
                <Link
                  to={`/services/${next.slug}`}
                  className="flex items-center gap-3 text-gray-500 hover:text-navy transition-colors group text-right"
                >
                  <div>
                    <p className="text-xs text-gray-400">Next</p>
                    <p className="font-semibold text-sm">{next.name}</p>
                  </div>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="group-hover:translate-x-1 transition-transform">
                    <line x1="5" y1="12" x2="19" y2="12" /><polyline points="12 5 19 12 12 19" />
                  </svg>
                </Link>
              ) : <div />}
            </FadeUp>
          )}
        </div>
      </section>

      <CTABanner />
    </main>
  )
}
