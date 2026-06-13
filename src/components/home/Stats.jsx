import { useEffect, useRef, useState } from 'react'
import { useInView } from 'framer-motion'
import { FadeUp } from '../ui/AnimateInView'

function CountUp({ end, suffix = '', duration = 2000 }) {
  const [count, setCount] = useState(0)
  const ref = useRef(null)
  const inView = useInView(ref, { once: true })

  useEffect(() => {
    if (!inView) return
    const start = 0
    const increment = end / (duration / 16)
    let current = start
    const timer = setInterval(() => {
      current += increment
      if (current >= end) {
        setCount(end)
        clearInterval(timer)
      } else {
        setCount(Math.floor(current))
      }
    }, 16)
    return () => clearInterval(timer)
  }, [inView, end, duration])

  return <span ref={ref}>{count.toLocaleString()}{suffix}</span>
}

const stats = [
  { value: 500, suffix: '+', label: 'Clients served' },
  { value: 2.4, suffix: 'B+', label: 'Dollars managed', isDecimal: true },
  { value: 15, suffix: '+', label: 'Years of expertise' },
  { value: 99, suffix: '%', label: 'Client retention rate' },
]

export default function Stats() {
  return (
    <section className="bg-navy py-20 lg:py-28 relative overflow-hidden">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)] bg-[size:48px_48px]" />
      <div className="absolute right-0 top-0 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeUp className="text-center mb-14">
          <h2 className="text-4xl lg:text-5xl font-black text-white mb-4">
            Numbers that speak for themselves
          </h2>
          <p className="text-lg text-gray-400">
            A decade and a half of helping businesses grow with clarity and confidence.
          </p>
        </FadeUp>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {stats.map((stat) => (
            <FadeUp key={stat.label} className="text-center">
              <div className="text-4xl lg:text-6xl font-black text-white mb-2">
                {stat.isDecimal ? (
                  <>$<CountUp end={24} duration={2000} /><span>0M+</span></>
                ) : (
                  <CountUp end={stat.value} suffix={stat.suffix} />
                )}
              </div>
              <p className="text-gray-400 font-medium">{stat.label}</p>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  )
}
