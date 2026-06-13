import { FadeUp, StaggerContainer, StaggerItem } from '../components/ui/AnimateInView'
import CTABanner from '../components/home/CTABanner'

const values = [
  { icon: '🔍', title: 'Radical transparency', desc: 'We tell you the truth about your finances — even when it\'s not what you want to hear. No sugarcoating, just clarity.' },
  { icon: '⚡', title: 'Proactive, not reactive', desc: 'We don\'t wait for problems to appear. We spot them early and solve them before they impact your business.' },
  { icon: '🤝', title: 'Long-term partnership', desc: 'We\'re not here for a transaction. We invest in understanding your business so our advice gets better every month.' },
  { icon: '🌍', title: 'Inclusive excellence', desc: 'We believe every business — regardless of size, stage, or background — deserves access to exceptional financial guidance.' },
]

const team = [
  { name: 'Alexandra Morgan', role: 'Founder & CEO', bio: 'Former Big 4 CPA with 18 years of experience. Founded ClearLedger to make expert finance accessible to every business.', img: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=300&h=300&fit=crop&crop=face' },
  { name: 'David Okonkwo', role: 'Head of Tax Strategy', bio: 'IRS-enrolled agent and tax attorney. Has navigated thousands of tax filings and saved clients millions in deductions.', img: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=300&h=300&fit=crop&crop=face' },
  { name: 'Mei-Lin Zhao', role: 'Chief Financial Advisor', bio: 'Ex-investment banker turned fractional CFO. Specializes in helping startups structure for fundraising and scale.', img: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=300&h=300&fit=crop&crop=face' },
  { name: 'James Harrington', role: 'Head of Operations', bio: 'Built the proprietary systems and workflows that give ClearLedger its accuracy and speed advantage.', img: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=300&h=300&fit=crop&crop=face' },
  { name: 'Sofia Reyes', role: 'Senior Bookkeeping Lead', bio: 'Oversees a team of 20 bookkeepers and maintains our 99.8% accuracy standard across all client accounts.', img: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300&h=300&fit=crop&crop=face' },
  { name: 'Tyler Brooks', role: 'Head of Client Success', bio: 'Ensures every client gets world-class service from onboarding to ongoing advisory. 4.9-star satisfaction on his watch.', img: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&h=300&fit=crop&crop=face' },
]

export default function About() {
  return (
    <main className="pt-20">
      {/* Hero */}
      <section className="bg-cream py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#e5e7eb33_1px,transparent_1px),linear-gradient(to_bottom,#e5e7eb33_1px,transparent_1px)] bg-[size:48px_48px]" />
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <FadeUp>
            <span className="inline-block bg-emerald-50 border border-emerald-200 text-emerald-700 text-sm font-medium px-4 py-1.5 rounded-full mb-6">
              About ClearLedger
            </span>
            <h1 className="text-5xl lg:text-6xl font-black text-navy mb-6">
              Built by finance experts,<br />for business builders
            </h1>
            <p className="text-xl text-gray-500 leading-relaxed max-w-2xl mx-auto">
              We started ClearLedger in 2009 with a simple belief: every business deserves financial expertise that's clear, proactive, and actually useful — not buried in jargon or locked behind big-firm price tags.
            </p>
          </FadeUp>
        </div>
      </section>

      {/* Story */}
      <section className="bg-white py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-16 items-center">
          <FadeUp>
            <img
              src="https://images.unsplash.com/photo-1497366216548-37526070297c?w=700&h=500&fit=crop"
              alt="ClearLedger office"
              className="rounded-3xl shadow-2xl shadow-navy/10 w-full object-cover aspect-[4/3]"
            />
          </FadeUp>
          <FadeUp delay={0.2}>
            <h2 className="text-4xl font-black text-navy mb-6">Our story</h2>
            <div className="space-y-4 text-gray-500 leading-relaxed">
              <p>
                ClearLedger was founded in 2009 by Alexandra Morgan, a Big 4 CPA who kept seeing the same problem: brilliant entrepreneurs running great businesses but flying blind financially. Their accountants were either too expensive, too slow, or too focused on compliance to offer any strategic value.
              </p>
              <p>
                We set out to build something different — a firm that combined the technical rigor of a top-tier accounting practice with the proactive advisory mindset of an in-house CFO. A firm that spoke plainly, moved quickly, and genuinely cared about client outcomes.
              </p>
              <p>
                Fifteen years later, we've grown to a team of 80+ financial professionals serving 500+ clients across the US. But our founding promise hasn't changed: your financial success is our only measure of success.
              </p>
            </div>
          </FadeUp>
        </div>
      </section>

      {/* Values */}
      <section className="bg-cream py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeUp className="text-center mb-14">
            <h2 className="text-4xl font-black text-navy mb-4">What we believe</h2>
            <p className="text-lg text-gray-500">The values that drive every decision we make.</p>
          </FadeUp>
          <StaggerContainer className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((v) => (
              <StaggerItem key={v.title}>
                <div className="bg-white rounded-2xl p-8 border border-gray-100 shadow-sm text-center h-full">
                  <div className="text-4xl mb-4">{v.icon}</div>
                  <h3 className="font-bold text-navy mb-3">{v.title}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed">{v.desc}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* Team */}
      <section className="bg-white py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeUp className="text-center mb-14">
            <h2 className="text-4xl font-black text-navy mb-4">Meet the leadership team</h2>
            <p className="text-lg text-gray-500">Experienced professionals who've dedicated their careers to helping businesses succeed financially.</p>
          </FadeUp>
          <StaggerContainer className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {team.map((member) => (
              <StaggerItem key={member.name}>
                <div className="text-center">
                  <img
                    src={member.img}
                    alt={member.name}
                    className="w-24 h-24 rounded-2xl object-cover mx-auto mb-4 shadow-lg"
                  />
                  <h3 className="font-bold text-navy text-lg">{member.name}</h3>
                  <p className="text-emerald-600 text-sm font-medium mb-2">{member.role}</p>
                  <p className="text-gray-500 text-sm leading-relaxed">{member.bio}</p>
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
