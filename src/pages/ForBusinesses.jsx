import { Link } from 'react-router-dom'
import { FadeUp, StaggerContainer, StaggerItem } from '../components/ui/AnimateInView'
import CTABanner from '../components/home/CTABanner'

const painPoints = [
  {
    problem: 'Spending hours on bookkeeping instead of growing your business',
    solution: 'We take over your books completely, giving you back 10–15 hours per month.',
  },
  {
    problem: 'Surprised by a big tax bill every April with no warning',
    solution: 'Quarterly planning sessions keep you ahead of every tax obligation.',
  },
  {
    problem: 'No clear picture of whether the business is profitable',
    solution: 'Weekly cash flow reports and monthly P&L — in plain English, not just numbers.',
  },
  {
    problem: 'Outgrowing a solo accountant but not ready for in-house finance',
    solution: 'A full team at a fraction of the cost of one full-time hire.',
  },
]

const features = [
  { icon: '⚡', title: 'Fast onboarding', desc: 'Up and running in under a week with zero disruption to your operations.' },
  { icon: '🎯', title: 'Industry expertise', desc: 'Advisors who specialize in your vertical and understand your unit economics.' },
  { icon: '📱', title: 'Always reachable', desc: 'Dedicated Slack channel and same-day response guarantee on all inquiries.' },
  { icon: '📈', title: 'Scale with you', desc: 'Our service scales seamlessly from 5 employees to 500+.' },
  { icon: '🔒', title: 'Bank-grade security', desc: 'SOC 2 Type II certified infrastructure protecting all your financial data.' },
  { icon: '✅', title: 'Compliance covered', desc: 'Federal, state, and local compliance monitored and maintained year-round.' },
]

export default function ForBusinesses() {
  return (
    <main className="pt-20">
      {/* Hero */}
      <section className="bg-cream py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#e5e7eb33_1px,transparent_1px),linear-gradient(to_bottom,#e5e7eb33_1px,transparent_1px)] bg-[size:48px_48px]" />
        <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-16 items-center">
          <FadeUp>
            <span className="inline-block bg-blue-50 border border-blue-200 text-blue-700 text-sm font-medium px-4 py-1.5 rounded-full mb-6">
              For Businesses
            </span>
            <h1 className="text-5xl lg:text-6xl font-black text-navy mb-6 leading-tight">
              Financial operations built for growing businesses
            </h1>
            <p className="text-xl text-gray-500 leading-relaxed mb-10">
              You've built something real. Now let's make sure your finances can keep up. ClearLedger gives established businesses the accounting infrastructure to scale confidently.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link to="/contact" className="bg-navy text-white font-semibold px-8 py-4 rounded-xl hover:bg-navy-light hover:-translate-y-0.5 transition-all duration-200">
                Get Started
              </Link>
              <Link to="/pricing" className="bg-white border-2 border-gray-200 text-navy font-semibold px-8 py-4 rounded-xl hover:border-navy transition-all duration-200">
                View Pricing
              </Link>
            </div>
          </FadeUp>
          <FadeUp delay={0.2}>
            <img
              src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=700&h=500&fit=crop"
              alt="Business team reviewing finances"
              className="rounded-3xl shadow-2xl shadow-navy/10 w-full object-cover aspect-[4/3]"
            />
          </FadeUp>
        </div>
      </section>

      {/* Pain points */}
      <section className="bg-white py-24">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeUp className="text-center mb-14">
            <h2 className="text-4xl font-black text-navy mb-4">Does this sound familiar?</h2>
            <p className="text-lg text-gray-500">Common financial challenges for growing businesses — and how we solve them.</p>
          </FadeUp>
          <div className="space-y-4">
            {painPoints.map((p, i) => (
              <FadeUp key={i} delay={i * 0.1}>
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="bg-red-50 border border-red-100 rounded-2xl p-6 flex items-start gap-3">
                    <span className="text-red-400 mt-0.5 shrink-0">✗</span>
                    <p className="text-gray-600">{p.problem}</p>
                  </div>
                  <div className="bg-emerald-50 border border-emerald-100 rounded-2xl p-6 flex items-start gap-3">
                    <span className="text-emerald-500 mt-0.5 shrink-0">✓</span>
                    <p className="text-gray-700 font-medium">{p.solution}</p>
                  </div>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="bg-cream py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeUp className="text-center mb-14">
            <h2 className="text-4xl font-black text-navy mb-4">Everything your business needs</h2>
          </FadeUp>
          <StaggerContainer className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((f) => (
              <StaggerItem key={f.title}>
                <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
                  <div className="text-3xl mb-3">{f.icon}</div>
                  <h3 className="font-bold text-navy mb-2">{f.title}</h3>
                  <p className="text-gray-500 text-sm">{f.desc}</p>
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
