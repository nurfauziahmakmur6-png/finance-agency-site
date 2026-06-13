import { useParams, Link } from 'react-router-dom'
import { FadeUp } from '../components/ui/AnimateInView'
import { blogPosts } from './Blog'
import CTABanner from '../components/home/CTABanner'

const articleContent = `
  <p>Managing your business finances without a clear view of your cash position is like driving at night with the headlights off. You might know the destination, but you can't see what's coming.</p>

  <p>Cash flow forecasting solves this problem by giving you a projected view of money coming in and going out over a future period — typically 13 weeks or 12 months. Unlike a P&L statement (which records what happened), a forecast tells you what's likely to happen, so you can make decisions before you're in trouble.</p>

  <h2>Why cash flow forecasting matters</h2>

  <p>Profitable businesses fail because of cash flow problems every day. Revenue growth looks great on paper, but if your customers pay on 90-day terms while your suppliers want payment in 30 days, you'll run out of cash even while "growing." A solid forecast reveals these gaps weeks or months before they become emergencies.</p>

  <p>Here are the three most important things a forecast helps you do:</p>

  <ul>
    <li><strong>Anticipate shortfalls:</strong> Know when you'll need a credit line or investor capital before the crisis hits.</li>
    <li><strong>Plan strategically:</strong> Time hiring decisions, equipment purchases, and marketing spend around when you'll have the cash to support them.</li>
    <li><strong>Build lender confidence:</strong> Banks and investors respond well to founders who can show a credible, detailed forecast — it signals financial maturity.</li>
  </ul>

  <h2>The four components of a cash flow forecast</h2>

  <p>A good forecast has four building blocks: operating cash inflows, operating cash outflows, financing activities, and the resulting cash balance. Let's break each down.</p>

  <h3>1. Operating cash inflows</h3>
  <p>This is money coming in from your core business: customer payments, subscription renewals, service fees. The key is mapping when cash actually arrives — not when you invoice. If you bill on the 1st and get paid on the 30th, that timing matters enormously.</p>

  <h3>2. Operating cash outflows</h3>
  <p>Everything you spend to run the business: payroll, rent, software subscriptions, inventory, contractor payments, utilities. Again — when does the cash leave the account? Some expenses are predictable (monthly rent), others variable (materials, commissions).</p>

  <h3>3. Financing activities</h3>
  <p>Loan proceeds, investment tranches, loan repayments, owner draws. These don't show up on your P&L but absolutely affect your cash balance.</p>

  <h3>4. Net cash position</h3>
  <p>The resulting balance week by week or month by month. This is the number that tells you whether you're heading toward a crunch — or building a healthy cushion.</p>

  <h2>Building your first forecast in 5 steps</h2>

  <p>You don't need a finance degree to build a useful cash flow forecast. Start simple and add complexity as you get comfortable.</p>

  <p><strong>Step 1: Choose your horizon.</strong> A 13-week (quarterly) rolling forecast is the most common for operational management. A 12-month forecast is better for strategic planning and fundraising conversations.</p>

  <p><strong>Step 2: List every inflow source.</strong> Go through your contracts, subscriptions, and sales pipeline. For each, estimate the amount and when cash arrives. Use your historical collection data — if your average debtor days is 45, model that in.</p>

  <p><strong>Step 3: List every outflow.</strong> Pull your last 3 months of bank statements. Categorize and estimate. Flag anything unusual or non-recurring.</p>

  <p><strong>Step 4: Calculate weekly or monthly net cash.</strong> Inflows minus outflows = net cash for the period. Add that to your opening balance to get closing balance. That's your running cash position.</p>

  <p><strong>Step 5: Review and update weekly.</strong> A forecast is only useful if it's current. Spend 20 minutes each week updating actuals and rolling your projections forward.</p>

  <h2>Common mistakes to avoid</h2>

  <p>The most frequent error is being too optimistic about when customers will pay. Always model conservative collection timelines and add a buffer for slow-payers. The second mistake is forgetting irregular expenses: insurance renewals, annual software contracts, quarterly tax payments. Build a list of "annual events" and spread them into your monthly view.</p>

  <p>Finally — don't confuse profit with cash. A business can show a healthy profit on its P&L and still run out of money. Cash is what keeps the lights on. Profit is a long-term scoreboard. Track both, but watch cash most closely.</p>

  <h2>When to get help</h2>

  <p>If you're spending more than an hour a week on your forecast, or if your business has complex revenue timing (milestone billing, subscriptions with trials, multi-currency transactions), it's time to bring in a professional. A good fractional CFO or accounting firm can build and maintain a dynamic model that gives you real-time visibility without eating your weekend.</p>

  <p>At ClearLedger, we build cash flow forecasting into every client engagement because we've seen firsthand how visibility creates confidence — and confidence creates better decisions.</p>
`

export default function BlogPost() {
  const { slug } = useParams()
  const post = blogPosts.find((p) => p.slug === slug) || blogPosts[0]
  const related = blogPosts.filter((p) => p.slug !== slug).slice(0, 3)

  return (
    <main className="pt-20">
      {/* Hero */}
      <section className="bg-cream pt-16 pb-0">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeUp>
            <Link to="/blog" className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-navy mb-8 group">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="group-hover:-translate-x-1 transition-transform">
                <line x1="19" y1="12" x2="5" y2="12" />
                <polyline points="12 19 5 12 12 5" />
              </svg>
              Back to Blog
            </Link>
            <div className="flex items-center gap-3 mb-6">
              <span className="bg-emerald-50 text-emerald-700 text-xs font-semibold px-3 py-1 rounded-full">{post.category}</span>
              <span className="text-gray-400 text-sm">{post.readTime}</span>
            </div>
            <h1 className="text-4xl lg:text-5xl font-black text-navy mb-6 leading-tight">{post.title}</h1>
            <p className="text-xl text-gray-500 leading-relaxed mb-8">{post.excerpt}</p>
            <div className="flex items-center gap-4 pb-10 border-b border-gray-100">
              <img src={post.author.avatar} alt="" className="w-11 h-11 rounded-full object-cover" />
              <div>
                <p className="font-semibold text-navy">{post.author.name}</p>
                <p className="text-sm text-gray-400">{post.date}</p>
              </div>
            </div>
          </FadeUp>
        </div>
        <FadeUp delay={0.1} className="max-w-4xl mx-auto">
          <img
            src={post.image}
            alt={post.title}
            className="w-full aspect-[2/1] object-cover"
          />
        </FadeUp>
      </section>

      {/* Content */}
      <section className="bg-white py-16">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeUp>
            <div
              className="prose prose-lg prose-headings:text-navy prose-headings:font-bold prose-p:text-gray-600 prose-p:leading-relaxed prose-a:text-emerald-600 prose-strong:text-navy prose-ul:text-gray-600 max-w-none"
              dangerouslySetInnerHTML={{ __html: articleContent }}
            />
          </FadeUp>
        </div>
      </section>

      {/* Related */}
      <section className="bg-cream py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeUp className="mb-10">
            <h2 className="text-3xl font-black text-navy">More from the blog</h2>
          </FadeUp>
          <div className="grid md:grid-cols-3 gap-6">
            {related.map((p) => (
              <FadeUp key={p.slug}>
                <Link to={`/blog/${p.slug}`} className="block group bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-200">
                  <img src={p.image} alt={p.title} className="w-full aspect-video object-cover group-hover:scale-105 transition-transform duration-500" />
                  <div className="p-6">
                    <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider">{p.category}</span>
                    <h3 className="font-bold text-navy mt-1 group-hover:text-emerald-600 transition-colors leading-snug">{p.title}</h3>
                  </div>
                </Link>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      <CTABanner />
    </main>
  )
}
