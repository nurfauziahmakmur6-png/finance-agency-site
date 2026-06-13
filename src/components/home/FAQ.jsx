import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FadeUp } from '../ui/AnimateInView'

const faqs = [
  {
    q: 'How quickly can ClearLedger get started with my business?',
      a: "Most clients are fully onboarded within 5–7 business days. We start with a discovery call to understand your business, then connect your accounts, migrate any existing data, and assign your dedicated advisor. From day one, you'll have visibility into your finances.",
  },
  {
    q: 'What types of businesses do you work with?',
    a: "We work with a broad range of businesses — from funded startups and SaaS companies to professional service firms, e-commerce brands, and established SMBs. Our teams are organized by industry so you always get an advisor who understands your specific business model.",
  },
  {
    q: 'Do I need to provide my own accounting software?',
    a: "No. We handle all the tooling. We use QuickBooks Online and Xero (depending on your needs) and include full software access as part of your plan. We also integrate with popular tools like Stripe, Shopify, Gusto, and Ramp.",
  },
  {
    q: 'How is ClearLedger different from hiring an in-house accountant?',
    a: "With ClearLedger, you get an entire team — bookkeeper, CPA, and optional CFO advisor — for a fraction of one full-time hire. You also benefit from our proprietary workflows, technology stack, and the institutional knowledge of a firm that's seen hundreds of businesses like yours.",
  },
  {
    q: 'Are my financial records kept secure and confidential?',
    a: "Absolutely. We use bank-grade 256-bit encryption, SOC 2 Type II compliant infrastructure, and strict role-based access controls. All team members sign NDAs and are trained in data security. Your data is never shared or sold.",
  },
  {
    q: 'Can I switch from my current accountant to ClearLedger?',
    a: "Yes, and we make it seamless. Our transition team handles the migration of all historical records, communicates with your prior provider, and ensures there are no gaps in your books during the handoff. Most transitions are invisible to your day-to-day operations.",
  },
]

function FAQItem({ q, a }) {
  const [open, setOpen] = useState(false)

  return (
    <div className="border-b border-gray-100 last:border-0">
      <button
        className="w-full flex items-center justify-between py-5 text-left group"
        onClick={() => setOpen(!open)}
      >
        <span className="text-base font-semibold text-navy group-hover:text-emerald-600 transition-colors pr-6">
          {q}
        </span>
        <motion.span
          animate={{ rotate: open ? 45 : 0 }}
          transition={{ duration: 0.2 }}
          className="shrink-0 w-6 h-6 rounded-full bg-gray-100 flex items-center justify-center text-gray-500"
        >
          +
        </motion.span>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <p className="pb-5 text-gray-500 leading-relaxed">{a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default function FAQ() {
  return (
    <section className="bg-cream py-24 lg:py-32">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeUp className="text-center mb-14">
          <span className="text-emerald-600 font-semibold text-sm uppercase tracking-wider">FAQ</span>
          <h2 className="text-4xl lg:text-5xl font-black text-navy mt-3 mb-5">
            Frequently asked questions
          </h2>
          <p className="text-lg text-gray-500">
            Everything you need to know about working with ClearLedger.
          </p>
        </FadeUp>

        <FadeUp delay={0.1}>
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm px-6">
            {faqs.map((faq) => (
              <FAQItem key={faq.q} q={faq.q} a={faq.a} />
            ))}
          </div>
        </FadeUp>
      </div>
    </section>
  )
}
