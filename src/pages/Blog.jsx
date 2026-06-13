import { Link } from 'react-router-dom'
import { FadeUp, StaggerContainer, StaggerItem } from '../components/ui/AnimateInView'

export const blogPosts = [
  {
    slug: 'cash-flow-forecast-guide',
    title: 'The Complete Guide to Cash Flow Forecasting for Small Businesses',
    excerpt: 'Understanding where your cash is going — and where it\'s coming from — is the single most important financial skill a business owner can develop. Here\'s how to do it right.',
    date: 'May 28, 2026',
    category: 'Cash Flow',
    readTime: '8 min read',
    image: 'https://images.unsplash.com/photo-1554224154-22dec7ec8818?w=700&h=400&fit=crop',
    author: { name: 'Alexandra Morgan', avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=60&h=60&fit=crop&crop=face' },
  },
  {
    slug: 'tax-deductions-startups',
    title: '12 Tax Deductions Most Startups Forget to Claim',
    excerpt: 'Founders leave thousands on the table every year by missing deductions that are hiding in plain sight. Our CPA breaks down the most overlooked write-offs for early-stage companies.',
    date: 'May 15, 2026',
    category: 'Tax Strategy',
    readTime: '6 min read',
    image: 'https://images.unsplash.com/photo-1568234928966-359c35dd8327?w=700&h=400&fit=crop',
    author: { name: 'David Okonkwo', avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=60&h=60&fit=crop&crop=face' },
  },
  {
    slug: 'when-hire-fractional-cfo',
    title: 'When Should You Hire a Fractional CFO? 5 Clear Signals',
    excerpt: 'Your bookkeeper is great, your accountant handles tax season — but there\'s a gap in your financial leadership. Here are five signs it\'s time to bring in a fractional CFO.',
    date: 'May 2, 2026',
    category: 'CFO Advisory',
    readTime: '5 min read',
    image: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=700&h=400&fit=crop',
    author: { name: 'Mei-Lin Zhao', avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=60&h=60&fit=crop&crop=face' },
  },
  {
    slug: 'financial-statements-101',
    title: 'Reading Your Financial Statements: A No-Jargon Guide for Business Owners',
    excerpt: 'P&L, balance sheet, cash flow statement — what do they actually tell you, and what should you be looking for? We explain it all without the accounting degree.',
    date: 'April 18, 2026',
    category: 'Education',
    readTime: '10 min read',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=700&h=400&fit=crop',
    author: { name: 'Alexandra Morgan', avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=60&h=60&fit=crop&crop=face' },
  },
  {
    slug: 'payroll-compliance-guide',
    title: 'Payroll Compliance in 2026: What Every Business Owner Must Know',
    excerpt: 'Tax laws change, wage regulations evolve, and the penalties for getting payroll wrong are steep. Here\'s your complete playbook for staying compliant this year.',
    date: 'April 5, 2026',
    category: 'Payroll',
    readTime: '7 min read',
    image: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=700&h=400&fit=crop',
    author: { name: 'Tyler Brooks', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=60&h=60&fit=crop&crop=face' },
  },
  {
    slug: 'series-a-financial-readiness',
    title: 'How to Prepare Your Finances for a Series A Round',
    excerpt: 'Investors will scrutinize every number. Here\'s exactly what your books, models, and reporting need to look like before you walk into that first VC meeting.',
    date: 'March 22, 2026',
    category: 'Startups',
    readTime: '9 min read',
    image: 'https://images.unsplash.com/photo-1559136555-9303baea8ebd?w=700&h=400&fit=crop',
    author: { name: 'Mei-Lin Zhao', avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=60&h=60&fit=crop&crop=face' },
  },
]

const categories = ['All', 'Cash Flow', 'Tax Strategy', 'CFO Advisory', 'Education', 'Payroll', 'Startups']

export default function Blog() {
  return (
    <main className="pt-20">
      <section className="bg-cream py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#e5e7eb33_1px,transparent_1px),linear-gradient(to_bottom,#e5e7eb33_1px,transparent_1px)] bg-[size:48px_48px]" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeUp className="text-center max-w-2xl mx-auto mb-14">
            <span className="inline-block bg-emerald-50 border border-emerald-200 text-emerald-700 text-sm font-medium px-4 py-1.5 rounded-full mb-6">
              ClearLedger Blog
            </span>
            <h1 className="text-5xl lg:text-6xl font-black text-navy mb-5">
              Financial insights for builders
            </h1>
            <p className="text-xl text-gray-500">
              Practical guides, tax strategies, and financial wisdom from our team of CPAs and advisors.
            </p>
          </FadeUp>

          {/* Category filters */}
          <FadeUp delay={0.1} className="flex flex-wrap gap-2 justify-center mb-14">
            {categories.map((cat) => (
              <button
                key={cat}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  cat === 'All'
                    ? 'bg-navy text-white'
                    : 'bg-white border border-gray-200 text-gray-600 hover:border-navy hover:text-navy'
                }`}
              >
                {cat}
              </button>
            ))}
          </FadeUp>

          {/* Featured post */}
          <FadeUp delay={0.15} className="mb-10">
            <Link to={`/blog/${blogPosts[0].slug}`} className="block group">
              <div className="bg-white rounded-3xl overflow-hidden border border-gray-100 shadow-sm grid lg:grid-cols-2">
                <div className="aspect-[4/3] lg:aspect-auto overflow-hidden">
                  <img
                    src={blogPosts[0].image}
                    alt={blogPosts[0].title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-10 lg:p-14 flex flex-col justify-center">
                  <span className="inline-block bg-emerald-50 text-emerald-700 text-xs font-semibold px-3 py-1 rounded-full mb-4">
                    Featured · {blogPosts[0].category}
                  </span>
                  <h2 className="text-3xl font-black text-navy mb-4 group-hover:text-emerald-600 transition-colors leading-tight">
                    {blogPosts[0].title}
                  </h2>
                  <p className="text-gray-500 leading-relaxed mb-6">{blogPosts[0].excerpt}</p>
                  <div className="flex items-center gap-3">
                    <img src={blogPosts[0].author.avatar} alt="" className="w-9 h-9 rounded-full object-cover" />
                    <div>
                      <p className="text-sm font-semibold text-navy">{blogPosts[0].author.name}</p>
                      <p className="text-xs text-gray-400">{blogPosts[0].date} · {blogPosts[0].readTime}</p>
                    </div>
                  </div>
                </div>
              </div>
            </Link>
          </FadeUp>

          {/* Grid */}
          <StaggerContainer className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {blogPosts.slice(1).map((post) => (
              <StaggerItem key={post.slug}>
                <Link to={`/blog/${post.slug}`} className="block group bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-200">
                  <div className="aspect-video overflow-hidden">
                    <img
                      src={post.image}
                      alt={post.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-6">
                    <span className="inline-block bg-gray-50 text-gray-500 text-xs font-semibold px-2.5 py-1 rounded-full mb-3">
                      {post.category}
                    </span>
                    <h2 className="font-bold text-navy mb-2 leading-snug group-hover:text-emerald-600 transition-colors">
                      {post.title}
                    </h2>
                    <p className="text-gray-500 text-sm line-clamp-2 mb-4">{post.excerpt}</p>
                    <div className="flex items-center gap-2.5">
                      <img src={post.author.avatar} alt="" className="w-7 h-7 rounded-full object-cover" />
                      <div>
                        <p className="text-xs font-medium text-navy">{post.author.name}</p>
                        <p className="text-xs text-gray-400">{post.date} · {post.readTime}</p>
                      </div>
                    </div>
                  </div>
                </Link>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>
    </main>
  )
}
