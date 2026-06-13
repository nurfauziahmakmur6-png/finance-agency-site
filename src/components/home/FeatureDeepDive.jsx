import { FadeUp } from '../ui/AnimateInView'
import { Link } from 'react-router-dom'

const features = [
  {
    tag: 'Bookkeeping',
    title: 'Books so clean they practically glow',
    body: `We don't just record transactions — we build a complete financial picture of your business. Every dollar is categorized, reconciled, and organized in real time so you never wonder where the money went. Our team catches discrepancies before they become problems, giving you peace of mind and board-ready financials whenever you need them.`,
    bullets: ['Automated bank reconciliation', 'Real-time P&L and balance sheet', 'Dedicated bookkeeper assigned'],
    image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=700&h=500&fit=crop',
    imageAlt: 'Professional reviewing financial reports',
    reverse: false,
  },
  {
    tag: 'Tax Strategy',
    title: 'Pay less tax, legally and confidently',
    body: `Most businesses overpay taxes simply because no one looked ahead. Our CPAs dig deep into your business structure, deductions, and timing strategies to build a tax plan that works year-round — not just in April. We handle filings for federal, state, and local, and represent you if questions arise.`,
    bullets: ['Entity structure optimization', 'Quarterly estimated payments', 'R&D tax credit analysis'],
    image: 'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=700&h=500&fit=crop',
    imageAlt: 'Tax and financial planning documents',
    reverse: true,
  },
  {
    tag: 'CFO Advisory',
    title: 'Executive financial strategy, on demand',
    body: `You don't need a full-time CFO to get CFO-level thinking. Our fractional CFO service gives you a seasoned financial executive who understands your industry, your goals, and your numbers — and translates them into actionable strategy. From fundraising readiness to acquisition prep, we've seen it all.`,
    bullets: ['Financial modeling & forecasting', 'Investor reporting packages', 'Budget vs. actuals analysis'],
    image: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=700&h=500&fit=crop',
    imageAlt: 'Business team in strategic meeting',
    reverse: false,
  },
]

export default function FeatureDeepDive() {
  return (
    <section className="bg-cream py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-24 lg:space-y-32">
        {features.map((f, idx) => (
          <div
            key={f.tag}
            className={`grid lg:grid-cols-2 gap-12 lg:gap-20 items-center ${f.reverse ? 'lg:grid-flow-dense' : ''}`}
          >
            {/* Image */}
            <FadeUp delay={0.1} className={f.reverse ? 'lg:col-start-2' : ''}>
              <div className="relative rounded-3xl overflow-hidden aspect-[4/3] shadow-2xl shadow-navy/10">
                <img
                  src={f.image}
                  alt={f.imageAlt}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy/20 to-transparent" />
              </div>
            </FadeUp>

            {/* Copy */}
            <FadeUp delay={0.2} className={f.reverse ? 'lg:col-start-1 lg:row-start-1' : ''}>
              <span className="inline-block bg-emerald-50 text-emerald-700 text-sm font-semibold px-3 py-1 rounded-full mb-4">
                {f.tag}
              </span>
              <h2 className="text-3xl lg:text-4xl font-black text-navy mb-5 leading-tight">
                {f.title}
              </h2>
              <p className="text-gray-500 leading-relaxed mb-6">{f.body}</p>
              <ul className="space-y-2.5 mb-8">
                {f.bullets.map((b) => (
                  <li key={b} className="flex items-center gap-3">
                    <span className="w-5 h-5 rounded-full bg-emerald-500 text-white text-xs flex items-center justify-center shrink-0">✓</span>
                    <span className="text-gray-700 font-medium">{b}</span>
                  </li>
                ))}
              </ul>
              <Link
                to="/services"
                className="inline-flex items-center gap-2 font-semibold text-navy hover:text-emerald-600 transition-colors group"
              >
                Explore this service
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="group-hover:translate-x-1 transition-transform">
                  <line x1="5" y1="12" x2="19" y2="12" />
                  <polyline points="12 5 19 12 12 19" />
                </svg>
              </Link>
            </FadeUp>
          </div>
        ))}
      </div>
    </section>
  )
}
