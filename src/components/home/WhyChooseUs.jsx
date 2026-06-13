import { FadeUp, StaggerContainer, StaggerItem } from '../ui/AnimateInView'

const oldWay = [
  'Buried in spreadsheets and manual data entry',
  'Scrambling every April to file taxes',
  'No visibility into cash flow or burn rate',
  'Generic advice from an overloaded accountant',
]

const newWay = [
  'Real-time dashboards with live financial data',
  'Year-round proactive tax strategy and planning',
  'Weekly cash flow reports and 90-day forecasts',
  'Dedicated advisor who knows your business deeply',
]

const benefits = [
  {
    icon: '⚡',
    title: 'Faster close times',
    desc: 'We cut your monthly close from weeks to days with streamlined processes and automation.',
  },
  {
    icon: '🎯',
    title: 'Precision accuracy',
    desc: '99.8% accuracy rate backed by multiple review layers and advanced reconciliation tools.',
  },
  {
    icon: '🛡️',
    title: 'Audit-ready always',
    desc: 'Your books are organized and compliant year-round, so audits never catch you off-guard.',
  },
]

export default function WhyChooseUs() {
  return (
    <section className="bg-white py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeUp className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-emerald-600 font-semibold text-sm uppercase tracking-wider">Why ClearLedger</span>
          <h2 className="text-4xl lg:text-5xl font-black text-navy mt-3 mb-5">
            The better way to manage your finances
          </h2>
          <p className="text-lg text-gray-500">
            Traditional accounting is slow, reactive, and frustrating. We've redesigned the entire experience.
          </p>
        </FadeUp>

        {/* Comparison */}
        <div className="grid md:grid-cols-2 gap-6 mb-20">
          <FadeUp delay={0.1}>
            <div className="bg-gray-50 border border-gray-200 rounded-2xl p-8">
              <div className="flex items-center gap-2 mb-6">
                <span className="w-6 h-6 rounded-full bg-gray-200 flex items-center justify-center">
                  <span className="text-gray-500 text-xs font-bold">✕</span>
                </span>
                <h3 className="font-bold text-gray-500 text-lg">The old way</h3>
              </div>
              <ul className="space-y-4">
                {oldWay.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span className="w-5 h-5 rounded-full bg-red-100 text-red-500 flex items-center justify-center text-xs mt-0.5 shrink-0">✕</span>
                    <span className="text-gray-500">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </FadeUp>

          <FadeUp delay={0.2}>
            <div className="bg-navy rounded-2xl p-8 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-40 h-40 bg-emerald-500/10 rounded-full translate-x-10 -translate-y-10" />
              <div className="flex items-center gap-2 mb-6">
                <span className="w-6 h-6 rounded-full bg-emerald-500 flex items-center justify-center">
                  <span className="text-white text-xs font-bold">✓</span>
                </span>
                <h3 className="font-bold text-white text-lg">The ClearLedger way</h3>
              </div>
              <ul className="space-y-4">
                {newWay.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span className="w-5 h-5 rounded-full bg-emerald-500 text-white flex items-center justify-center text-xs mt-0.5 shrink-0">✓</span>
                    <span className="text-gray-300">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </FadeUp>
        </div>

        {/* Benefits row */}
        <StaggerContainer className="grid md:grid-cols-3 gap-8">
          {benefits.map((b) => (
            <StaggerItem key={b.title}>
              <div className="text-center">
                <div className="text-4xl mb-4">{b.icon}</div>
                <h3 className="text-xl font-bold text-navy mb-2">{b.title}</h3>
                <p className="text-gray-500">{b.desc}</p>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  )
}
