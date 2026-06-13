import { FadeIn } from '../ui/AnimateInView'

const logos = [
  'Meridian Co.',
  'Apex Ventures',
  'NovaTech Inc.',
  'Brightline Studio',
  'CoreShift',
  'Luminary Labs',
]

export default function TrustBar() {
  return (
    <section className="bg-white border-y border-gray-100 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <p className="text-center text-sm font-medium text-gray-400 uppercase tracking-widest mb-8">
            Trusted by 500+ forward-thinking companies
          </p>
        </FadeIn>
        <FadeIn delay={0.1}>
          <div className="flex flex-wrap justify-center items-center gap-x-12 gap-y-6">
            {logos.map((logo) => (
              <div key={logo} className="text-gray-300 font-bold text-lg tracking-tight hover:text-gray-400 transition-colors">
                {logo}
              </div>
            ))}
          </div>
        </FadeIn>
      </div>
    </section>
  )
}
