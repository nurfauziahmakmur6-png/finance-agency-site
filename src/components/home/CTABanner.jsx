import { Link } from 'react-router-dom'
import { FadeUp } from '../ui/AnimateInView'

export default function CTABanner() {
  return (
    <section className="bg-white py-20 lg:py-28">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeUp>
          <div className="bg-navy rounded-3xl px-8 py-16 lg:px-20 lg:py-20 text-center relative overflow-hidden">
            <div className="absolute top-0 left-0 w-64 h-64 bg-emerald-500/15 rounded-full -translate-x-1/2 -translate-y-1/2" />
            <div className="absolute bottom-0 right-0 w-80 h-80 bg-blue-500/10 rounded-full translate-x-1/3 translate-y-1/3" />

            <div className="relative">
              <span className="inline-block bg-emerald-500/20 text-emerald-400 text-sm font-semibold px-4 py-1.5 rounded-full mb-6">
                Ready to get started?
              </span>
              <h2 className="text-4xl lg:text-5xl font-black text-white mb-5 text-balance">
                Get the financial clarity your business deserves
              </h2>
              <p className="text-lg text-gray-400 mb-10 max-w-xl mx-auto">
                Join 500+ businesses that have transformed their finances with ClearLedger.
                Your first consultation is completely free.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link
                  to="/contact"
                  className="bg-emerald-500 text-white font-semibold px-10 py-4 rounded-xl hover:bg-emerald-600 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-emerald-500/30 transition-all duration-200"
                >
                  Book a Free Consultation
                </Link>
                <Link
                  to="/pricing"
                  className="bg-white/10 text-white font-semibold px-10 py-4 rounded-xl hover:bg-white/20 border border-white/20 transition-all duration-200"
                >
                  View Pricing
                </Link>
              </div>
              <p className="mt-6 text-sm text-gray-500">No commitment required. Cancel anytime.</p>
            </div>
          </div>
        </FadeUp>
      </div>
    </section>
  )
}
