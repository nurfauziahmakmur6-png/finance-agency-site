import { Link } from 'react-router-dom'
import { FadeUp, StaggerContainer, StaggerItem } from '../components/ui/AnimateInView'
import CTABanner from '../components/home/CTABanner'

const stages = [
  {
    stage: 'Pre-Seed',
    icon: '🌱',
    items: ['Entity formation guidance', 'Opening business accounts', 'Initial bookkeeping setup', 'Cap table basics'],
  },
  {
    stage: 'Seed',
    icon: '🚀',
    items: ['Investor-ready financials', 'Monthly reporting packages', 'Runway & burn rate tracking', 'SAFE / convertible note accounting'],
  },
  {
    stage: 'Series A+',
    icon: '📈',
    items: ['Fractional CFO support', 'Board reporting & decks', 'Revenue recognition (ASC 606)', 'Audit preparation'],
  },
]

const startupNeeds = [
  { icon: '⚡', title: 'Fundraising-ready books', desc: 'Clean GAAP financials that pass investor due diligence with flying colors.' },
  { icon: '🔥', title: 'Real-time runway tracking', desc: 'Always know exactly how many months of cash you have left.' },
  { icon: '💡', title: 'Smart tax strategy', desc: 'R&D credits, founder deductions, and stock option tax planning built in.' },
  { icon: '📊', title: 'Investor reporting', desc: 'Professional monthly and quarterly reports your board will actually read.' },
]

export default function ForStartups() {
  return (
    <main className="pt-20">
      {/* Hero */}
      <section className="bg-navy py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)] bg-[size:48px_48px]" />
        <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-16 items-center">
          <FadeUp>
            <span className="inline-block bg-emerald-500/20 text-emerald-400 text-sm font-medium px-4 py-1.5 rounded-full mb-6">
              For Startups
            </span>
            <h1 className="text-5xl lg:text-6xl font-black text-white mb-6 leading-tight">
              Finance built for startup velocity
            </h1>
            <p className="text-xl text-gray-400 leading-relaxed mb-10">
              From your first raise to your Series B, ClearLedger gives startups the financial infrastructure to move fast, stay compliant, and impress investors.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link to="/contact" className="bg-emerald-500 text-white font-semibold px-8 py-4 rounded-xl hover:bg-emerald-600 hover:-translate-y-0.5 transition-all duration-200">
                Talk to an Advisor
              </Link>
              <Link to="/pricing" className="bg-white/10 border border-white/20 text-white font-semibold px-8 py-4 rounded-xl hover:bg-white/20 transition-all duration-200">
                See Startup Pricing
              </Link>
            </div>
          </FadeUp>
          <FadeUp delay={0.2}>
            <img
              src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=700&h=500&fit=crop"
              alt="Startup team collaborating"
              className="rounded-3xl shadow-2xl shadow-black/30 w-full object-cover aspect-[4/3]"
            />
          </FadeUp>
        </div>
      </section>

      {/* Stages */}
      <section className="bg-cream py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeUp className="text-center mb-14">
            <h2 className="text-4xl font-black text-navy mb-4">Support at every funding stage</h2>
            <p className="text-lg text-gray-500">Our services evolve as your startup grows.</p>
          </FadeUp>
          <StaggerContainer className="grid md:grid-cols-3 gap-8">
            {stages.map((s) => (
              <StaggerItem key={s.stage}>
                <div className="bg-white rounded-2xl p-8 border border-gray-100 shadow-sm h-full">
                  <div className="text-4xl mb-3">{s.icon}</div>
                  <h3 className="text-xl font-bold text-navy mb-4">{s.stage}</h3>
                  <ul className="space-y-2.5">
                    {s.items.map((item) => (
                      <li key={item} className="flex items-center gap-2 text-sm text-gray-600">
                        <span className="w-4 h-4 rounded-full bg-emerald-500 text-white text-[10px] flex items-center justify-center shrink-0">✓</span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* Needs */}
      <section className="bg-white py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeUp className="text-center mb-14">
            <h2 className="text-4xl font-black text-navy mb-4">Built for what startups actually need</h2>
          </FadeUp>
          <StaggerContainer className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {startupNeeds.map((n) => (
              <StaggerItem key={n.title}>
                <div className="bg-gray-50 rounded-2xl p-6 border border-gray-100 text-center">
                  <div className="text-3xl mb-3">{n.icon}</div>
                  <h3 className="font-bold text-navy mb-2">{n.title}</h3>
                  <p className="text-gray-500 text-sm">{n.desc}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      <CTABanner />
    </main>
  )
}
