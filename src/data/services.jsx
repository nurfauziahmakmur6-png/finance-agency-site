// Single source of truth for all service metadata

export const services = [
  {
    slug: 'bookkeeping',
    name: 'Bookkeeping',
    fullName: 'Bookkeeping & Accounting',
    tagline: 'Accurate, real-time records — always.',
    description:
      'We take over your books completely so you always know exactly where you stand. Every transaction categorized, every account reconciled, board-ready financials on demand.',
    color: 'bg-blue-50 text-blue-600',
    accentColor: 'blue',
    image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=800&h=500&fit=crop',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" />
        <polyline points="14 2 14 8 20 8" />
        <line x1="16" y1="13" x2="8" y2="13" />
        <line x1="16" y1="17" x2="8" y2="17" />
        <polyline points="10 9 9 9 8 9" />
      </svg>
    ),
    included: [
      { title: 'Bank & card reconciliation', desc: 'Every account balanced to the penny, every month, without you lifting a finger.' },
      { title: 'Monthly financial statements', desc: 'P&L, balance sheet, and cash flow statement delivered on a fixed schedule.' },
      { title: 'Accounts payable & receivable', desc: 'Full tracking of what you owe and what you are owed, with aging reports.' },
      { title: 'Custom chart of accounts', desc: 'Built around your business model so reports are actually meaningful to you.' },
    ],
    steps: [
      { step: '01', title: 'Connect your accounts', body: 'We securely link your bank, credit card, and payment processor accounts using read-only access.' },
      { step: '02', title: 'We categorize & reconcile', body: 'Your dedicated bookkeeper reviews every transaction and ensures every account matches to the cent.' },
      { step: '03', title: 'Monthly close & delivery', body: 'By the 5th of each month, your clean financials land in your inbox — reviewed, reconciled, and ready.' },
      { step: '04', title: 'Questions answered fast', body: 'Need to understand a number? Your bookkeeper responds same-day via your dedicated Slack channel.' },
    ],
  },
  {
    slug: 'tax-planning',
    name: 'Tax Planning',
    fullName: 'Tax Planning & Strategy',
    tagline: 'Pay less. Legally and confidently.',
    description:
      'Proactive tax strategy all year long — not just in April. Our CPAs dig deep into your structure, deductions, and timing to legally minimize your burden and eliminate April surprises.',
    color: 'bg-emerald-50 text-emerald-600',
    accentColor: 'emerald',
    image: 'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=800&h=500&fit=crop',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="3" width="20" height="14" rx="2" ry="2" />
        <line x1="8" y1="21" x2="16" y2="21" />
        <line x1="12" y1="17" x2="12" y2="21" />
      </svg>
    ),
    included: [
      { title: 'Federal & state tax filing', desc: 'Accurate, on-time filing across all jurisdictions with full e-file confirmation.' },
      { title: 'Quarterly estimated payments', desc: 'We calculate and remind you of every quarterly payment so you never face underpayment penalties.' },
      { title: 'Entity structure optimization', desc: 'Is your business structured to minimize taxes? We review and recommend the right entity type.' },
      { title: 'R&D tax credit analysis', desc: 'Many businesses qualify for R&D credits they never claim. We find and document every dollar.' },
    ],
    steps: [
      { step: '01', title: 'Tax diagnostic', body: 'We audit your last two years of returns to find missed deductions and identify structural opportunities.' },
      { step: '02', title: 'Year-round strategy', body: 'Monthly check-ins keep your tax position optimized as your revenue, expenses, and plans evolve.' },
      { step: '03', title: 'Quarterly planning', body: 'Before each quarter ends, we review your position and make adjustments to estimated payments and timing.' },
      { step: '04', title: 'Filing & done', body: 'We prepare, review with you, and e-file. No scrambling, no extensions, no surprises.' },
    ],
  },
  {
    slug: 'cfo-advisory',
    name: 'CFO Advisory',
    fullName: 'CFO Advisory Services',
    tagline: 'Executive financial leadership, on demand.',
    description:
      'Fractional CFO services that give you a seasoned financial executive without the full-time salary. Strategy, forecasting, investor reporting, and data-driven decision support — when you need it.',
    color: 'bg-purple-50 text-purple-600',
    accentColor: 'purple',
    image: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=800&h=500&fit=crop',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="22 7 13.5 15.5 8.5 10.5 2 17" />
        <polyline points="16 7 22 7 22 13" />
      </svg>
    ),
    included: [
      { title: 'Financial modeling & forecasting', desc: '13-week cash flow, 12-month P&L, and scenario models that drive real decisions.' },
      { title: 'KPI dashboards & reporting', desc: 'Custom dashboards tracking the metrics that actually matter for your business model.' },
      { title: 'Investor & board reporting', desc: 'Professional monthly and quarterly packages that keep stakeholders informed and confident.' },
      { title: 'Budget vs. actuals analysis', desc: 'Variance analysis every month so you understand exactly why results differed from plan.' },
    ],
    steps: [
      { step: '01', title: 'Financial health assessment', body: 'We review your current financials, unit economics, and reporting to establish a clear baseline.' },
      { step: '02', title: 'Build your financial infrastructure', body: 'We create your models, dashboards, and reporting cadence tailored to your stage and investors.' },
      { step: '03', title: 'Monthly strategy sessions', body: 'A standing call with your fractional CFO to review results, adjust forecasts, and plan ahead.' },
      { step: '04', title: 'On-demand support', body: 'Raise questions, request models, or prep for a board meeting — we are available when you need us.' },
    ],
  },
  {
    slug: 'payroll',
    name: 'Payroll',
    fullName: 'Payroll Management',
    tagline: 'On time. Every time. Fully compliant.',
    description:
      'Full-service payroll processing for teams of any size. We handle calculations, filings, and direct deposits so you never miss a pay date, a deadline, or a regulatory requirement.',
    color: 'bg-amber-50 text-amber-600',
    accentColor: 'amber',
    image: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800&h=500&fit=crop',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="1" y="4" width="22" height="16" rx="2" ry="2" />
        <line x1="1" y1="10" x2="23" y2="10" />
      </svg>
    ),
    included: [
      { title: 'Direct deposit processing', desc: 'All employees and contractors paid on schedule with full direct deposit management.' },
      { title: 'Payroll tax filing', desc: 'Federal and state payroll taxes calculated, withheld, and filed — 941, W-2, 1099 and more.' },
      { title: 'Benefits & deductions management', desc: 'Health insurance, 401(k), FSA, and other deductions tracked and remitted accurately.' },
      { title: 'Multi-state compliance', desc: 'Operating across state lines? We handle the complexity of multi-jurisdiction payroll law.' },
    ],
    steps: [
      { step: '01', title: 'Employee setup', body: 'We onboard your entire team, configure pay schedules, and connect benefit integrations.' },
      { step: '02', title: 'Run payroll', body: 'Submit hours or approve payroll each period — we handle all calculations and processing.' },
      { step: '03', title: 'Tax deposits & filings', body: 'All federal and state deposits made on time, every quarter and year-end filing handled.' },
      { step: '04', title: 'Year-end W-2s & 1099s', body: 'All year-end tax documents prepared and distributed to employees and contractors on time.' },
    ],
  },
  {
    slug: 'audit-support',
    name: 'Audit Support',
    fullName: 'Audit Support & Compliance',
    tagline: 'Audit-ready, always.',
    description:
      'Whether it is an IRS inquiry or a third-party audit, we manage the process from start to finish. Your books stay audit-ready year-round so nothing catches you off guard.',
    color: 'bg-teal-50 text-teal-600',
    accentColor: 'teal',
    image: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=800&h=500&fit=crop',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      </svg>
    ),
    included: [
      { title: 'IRS notice response', desc: 'We handle all communication with the IRS on your behalf, from routine notices to complex inquiries.' },
      { title: 'Third-party audit support', desc: 'Full documentation, workpapers, and representation for lender, investor, or regulatory audits.' },
      { title: 'Internal controls review', desc: 'We identify gaps in your financial controls and help you implement improvements before an audit does.' },
      { title: 'Compliance monitoring', desc: 'Ongoing monitoring of federal, state, and industry-specific compliance requirements year-round.' },
    ],
    steps: [
      { step: '01', title: 'Audit readiness assessment', body: 'We review your records, documentation, and controls to identify any gaps before an auditor does.' },
      { step: '02', title: 'Documentation & workpapers', body: 'Every transaction is documented and organized so any audit request can be answered in hours, not days.' },
      { step: '03', title: 'Representation', body: 'If an audit or notice arrives, we represent you directly — you never have to face the IRS alone.' },
      { step: '04', title: 'Resolution & prevention', body: 'We close the audit, resolve any findings, and implement controls to prevent future issues.' },
    ],
  },
  {
    slug: 'financial-reporting',
    name: 'Financial Reporting',
    fullName: 'Financial Reporting & Analysis',
    tagline: 'Clarity from your numbers.',
    description:
      'Transform raw financial data into actionable insight. We build custom reports and dashboards that give you and your stakeholders a clear, accurate picture of business performance.',
    color: 'bg-rose-50 text-rose-600',
    accentColor: 'rose',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=500&fit=crop',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <line x1="18" y1="20" x2="18" y2="10" />
        <line x1="12" y1="20" x2="12" y2="4" />
        <line x1="6" y1="20" x2="6" y2="14" />
      </svg>
    ),
    included: [
      { title: 'Custom management reports', desc: 'Reports built around your business model — not generic templates — with the metrics that matter.' },
      { title: 'Cash flow statements', desc: 'Weekly, monthly, and rolling 13-week cash flow reports keeping you ahead of any shortfall.' },
      { title: 'Department & segment reporting', desc: 'Break down profitability by product, location, or business unit so you know where to focus.' },
      { title: 'Benchmark & trend analysis', desc: 'We compare your performance against industry benchmarks and surface trends before they become problems.' },
    ],
    steps: [
      { step: '01', title: 'Report design workshop', body: 'We work with you to define the KPIs and metrics your team actually needs to make decisions.' },
      { step: '02', title: 'Build your reporting stack', body: 'Custom dashboards and automated reports are configured and connected to your live financial data.' },
      { step: '03', title: 'Monthly delivery & review', body: 'Reports delivered on a fixed cadence with a brief narrative explaining what the numbers mean.' },
      { step: '04', title: 'Iteration & expansion', body: 'As your business grows, we add new segments, metrics, and views to keep your reporting relevant.' },
    ],
  },
]
