import { FadeUp, StaggerContainer, StaggerItem } from '../ui/AnimateInView'

const testimonials = [
  {
    quote: 'ClearLedger completely transformed how we think about our finances. For the first time, I actually understand our cash position and can plan months ahead with confidence.',
    name: 'Sarah Chen',
    role: 'CEO, NovaTech Inc.',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=80&h=80&fit=crop&crop=face',
  },
  {
    quote: 'We saved over $47,000 in taxes last year thanks to their proactive planning. That money went straight back into growing the business. Best investment we\'ve made.',
    name: 'Marcus Webb',
    role: 'Founder, Apex Ventures',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&h=80&fit=crop&crop=face',
  },
  {
    quote: 'Having a fractional CFO available changed everything for our Series A prep. Their financial models and investor decks were exactly what we needed to close the round.',
    name: 'Priya Patel',
    role: 'Co-Founder, Brightline Studio',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=80&h=80&fit=crop&crop=face',
  },
]

export default function Testimonials() {
  return (
    <section className="bg-white py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeUp className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-emerald-600 font-semibold text-sm uppercase tracking-wider">Client stories</span>
          <h2 className="text-4xl lg:text-5xl font-black text-navy mt-3 mb-5">
            What our clients actually say
          </h2>
          <p className="text-lg text-gray-500">
            Don't take our word for it. Here's what business owners and founders say about working with ClearLedger.
          </p>
        </FadeUp>

        <StaggerContainer className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <StaggerItem key={t.name}>
              <div className={`rounded-2xl p-8 h-full flex flex-col ${i === 1 ? 'bg-navy text-white' : 'bg-gray-50 border border-gray-100'}`}>
                {/* Stars */}
                <div className="flex items-center gap-0.5 mb-5">
                  {[1,2,3,4,5].map(s => (
                    <svg key={s} className="w-4 h-4 text-amber-400" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>

                <blockquote className={`text-base leading-relaxed flex-1 mb-6 ${i === 1 ? 'text-gray-300' : 'text-gray-600'}`}>
                  "{t.quote}"
                </blockquote>

                <div className="flex items-center gap-3">
                  <img
                    src={t.avatar}
                    alt={t.name}
                    className="w-11 h-11 rounded-full object-cover ring-2 ring-white/20"
                  />
                  <div>
                    <p className={`font-semibold text-sm ${i === 1 ? 'text-white' : 'text-navy'}`}>{t.name}</p>
                    <p className={`text-xs ${i === 1 ? 'text-gray-400' : 'text-gray-400'}`}>{t.role}</p>
                  </div>
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  )
}
