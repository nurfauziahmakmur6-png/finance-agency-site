import { Link } from 'react-router-dom'
import { FadeUp, StaggerContainer, StaggerItem } from '../components/ui/AnimateInView'
import { useState } from 'react'

const plans = [
  {
    name: 'Essentials',
    price: { monthly: 599, annual: 499 },
    tagline: 'For early-stage businesses getting their finances in order',
    features: [
      'Monthly bookkeeping (up to $500K revenue)',
      'Bank & credit card reconciliation',
      'Monthly P&L and balance sheet',
      'Annual tax preparation',
      'Quarterly check-in calls',
      'Email & chat support',
    ],
    cta: 'Get Started',
    color: 'bg-white border-gray-200',
    highlight: false,
  },
  {
    name: 'Growth',
    price: { monthly: 1299, annual: 1099 },
    tagline: 'For growing businesses that need proactive financial management',
    features: [
      'Everything in Essentials',
      'Monthly bookkeeping (up to $5M revenue)',
      'Year-round tax planning & strategy',
      'Dedicated senior accountant',
      'Monthly strategy calls',
      'Payroll management (up to 25 employees)',
      'Cash flow forecasting',
      'Priority support with 4-hour SLA',
    ],
    cta: 'Start Free Trial',
    color: 'bg-navy border-navy',
    highlight: true,
  },
  {
    name: 'Enterprise',
    price: { monthly: null, annual: null },
    tagline: 'For scaling companies that need a full financial team',
    features: [
      'Everything in Growth',
      'Fractional CFO advisory (10 hrs/month)',
      'Unlimited payroll & employees',
      'Unlimited revenue',
      'Board & investor reporting',
      'Custom financial modeling',
      'Audit preparation & support',
      'Dedicated account team',
    ],
    cta: 'Contact Sales',
    color: 'bg-white border-gray-200',
    highlight: false,
  },
]

export default function Pricing() {
  const [annual, setAnnual] = useState(true)

  return (
    <main className="pt-20">
      <section className="bg-cream py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#e5e7eb33_1px,transparent_1px),linear-gradient(to_bottom,#e5e7eb33_1px,transparent_1px)] bg-[size:48px_48px]" />
        <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeUp className="text-center max-w-2xl mx-auto mb-12">
            <span className="inline-block bg-emerald-50 border border-emerald-200 text-emerald-700 text-sm font-medium px-4 py-1.5 rounded-full mb-6">
              Pricing
            </span>
            <h1 className="text-5xl lg:text-6xl font-black text-navy mb-5">
              Simple, transparent pricing
            </h1>
            <p className="text-xl text-gray-500">
              No hidden fees. No surprise invoices. Just straightforward pricing that scales with your business.
            </p>
          </FadeUp>

          {/* Toggle */}
          <FadeUp delay={0.1} className="flex items-center justify-center gap-4 mb-14">
            <span className={`text-sm font-medium ${!annual ? 'text-navy' : 'text-gray-400'}`}>Monthly</span>
            <button
              onClick={() => setAnnual(!annual)}
              className={`relative w-12 h-6 rounded-full transition-colors duration-200 ${annual ? 'bg-emerald-500' : 'bg-gray-300'}`}
            >
              <span className={`absolute top-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform duration-200 ${annual ? 'translate-x-6' : 'translate-x-0.5'}`} />
            </button>
            <span className={`text-sm font-medium ${annual ? 'text-navy' : 'text-gray-400'}`}>
              Annual <span className="bg-emerald-100 text-emerald-700 text-xs px-2 py-0.5 rounded-full ml-1">Save 15%</span>
            </span>
          </FadeUp>

          <StaggerContainer className="grid lg:grid-cols-3 gap-8 items-stretch">
            {plans.map((plan) => (
              <StaggerItem key={plan.name}>
                <div className={`rounded-2xl border-2 p-8 h-full flex flex-col relative ${plan.color}`}>
                  {plan.highlight && (
                    <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-emerald-500 text-white text-xs font-bold px-4 py-1.5 rounded-full">
                      Most Popular
                    </div>
                  )}
                  <div className="mb-6">
                    <h2 className={`text-2xl font-black mb-1 ${plan.highlight ? 'text-white' : 'text-navy'}`}>{plan.name}</h2>
                    <p className={`text-sm mb-6 ${plan.highlight ? 'text-gray-400' : 'text-gray-500'}`}>{plan.tagline}</p>
                    {plan.price.monthly ? (
                      <div className={`text-5xl font-black ${plan.highlight ? 'text-white' : 'text-navy'}`}>
                        ${annual ? plan.price.annual : plan.price.monthly}
                        <span className={`text-base font-normal ml-1 ${plan.highlight ? 'text-gray-400' : 'text-gray-400'}`}>/mo</span>
                      </div>
                    ) : (
                      <div className={`text-4xl font-black ${plan.highlight ? 'text-white' : 'text-navy'}`}>Custom</div>
                    )}
                  </div>

                  <ul className="space-y-3 flex-1 mb-8">
                    {plan.features.map((f) => (
                      <li key={f} className="flex items-start gap-2.5">
                        <span className="w-5 h-5 rounded-full bg-emerald-500 text-white text-[10px] flex items-center justify-center shrink-0 mt-0.5">✓</span>
                        <span className={`text-sm ${plan.highlight ? 'text-gray-300' : 'text-gray-600'}`}>{f}</span>
                      </li>
                    ))}
                  </ul>

                  <Link
                    to="/contact"
                    className={`block w-full py-3.5 rounded-xl text-center font-semibold transition-all duration-200 ${
                      plan.highlight
                        ? 'bg-emerald-500 text-white hover:bg-emerald-600'
                        : 'bg-navy text-white hover:bg-navy-light'
                    }`}
                  >
                    {plan.cta}
                  </Link>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>

          <FadeUp delay={0.3} className="text-center mt-12">
            <p className="text-gray-500">
              All plans include a 14-day free trial. No credit card required.{' '}
              <Link to="/contact" className="text-emerald-600 font-semibold hover:underline">
                Have questions? Chat with us →
              </Link>
            </p>
          </FadeUp>
        </div>
      </section>
    </main>
  )
}
