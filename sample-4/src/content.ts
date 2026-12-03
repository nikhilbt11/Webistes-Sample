import { AudioLines, Layers3, Radar, Workflow } from 'lucide-react'

export const chapters = [
  { title: 'The Referral Trap', start: 0, icon: AudioLines, heading: 'Predictable pipeline starts here.', line: 'Build a repeatable source of qualified demand.', metric: '15–25', metricLabel: 'Monthly sales calls', takeaways: ['Map where referrals leave pipeline gaps.', 'Define what makes a sales conversation qualified.'] },
  { title: 'AI-Personalized Outbound', start: 75, icon: Radar, heading: 'Make relevance repeatable.', line: 'Use intent signals to make outreach timely.', metric: '3 pillars', metricLabel: 'One outbound system', takeaways: ['Prioritise accounts showing relevant buying signals.', 'Pair personal outreach with assets that establish authority.'] },
  { title: 'The 90-Day Guarantee', start: 165, icon: Workflow, heading: 'Know what success looks like.', line: 'Agree on criteria before the first message goes out.', metric: '90 days', metricLabel: 'Initial delivery window', takeaways: ['Agree on the meeting target and how it will be measured.', 'Review the guarantee terms and each team’s responsibilities.'] },
] as const

export const VSL_DURATION = 240

export const caseStudies = [
  { company: 'DevStudio Labs', type: 'Development agency', mark: Layers3, metric: '₹6L/mo → ₹24L/mo', result: 'in 90 Days', badge: '+310% pipeline growth', notes: 'Built a dedicated outbound channel for higher-ticket design and development projects.' },
  { company: 'MetricFlow Consulting', type: 'Analytics consultancy', mark: AudioLines, metric: '42 qualified demos', result: 'booked in 60 days', badge: '60-day campaign', notes: 'Built campaigns around analytics and reporting problems buyers were already trying to solve.' },
  { company: 'CloudPulse Security', type: 'B2B SaaS', mark: Radar, metric: '₹1.1 Cr', result: 'closed from cold outbound', badge: 'Closed-won revenue', notes: 'Mapped security buying teams and used relevant customer evidence to start sales conversations.' },
] as const

export const pillars = [
  { icon: Radar, title: 'Hyper-Targeted Intent Scraping', time: 'Week 1–2', summary: 'Focus on companies with a reason to buy now.', items: ['Ideal customer profile and named-account list', 'Buying signals from hiring, funding and technology changes', 'Verified contacts matched to buying roles'] },
  { icon: Layers3, title: 'Multi-Channel Authority Assets', time: 'Week 3–4', summary: 'Give prospects evidence they can assess before a call.', items: ['Offer positioning and proof-led messaging', 'Personalised email and LinkedIn sequences', 'Case-study and follow-up templates'] },
  { icon: Workflow, title: 'Inbox & Setter Management', time: 'Day 30+', summary: 'Turn the right replies into qualified sales conversations.', items: ['Inbox triage and appointment setting', 'Qualification questions and CRM handoffs', 'Weekly reporting and messaging updates'] },
] as const

export const faqs = [
  { question: 'How much time will this take from my team?', answer: 'Plan for a 60-minute kickoff, a weekly 30-minute review, and time to take the calls we book. We manage the research, outreach and inbox workflows.' },
  { question: 'What are the 90-day guarantee terms?', answer: 'The example guarantee uses a written qualified-meeting target, a shared definition of fit and agreed client responsibilities. If the target is missed despite both teams meeting those responsibilities, the example offer extends delivery without an additional management fee. The written agreement sets the eligibility and extension terms.' },
  { question: 'Do I need an ad budget?', answer: 'The core engagement uses outbound and authority assets, so it requires no paid-media budget. Outreach tools and inbox infrastructure are scoped separately before kickoff.' },
  { question: 'Is this a fit for agencies and SaaS teams?', answer: 'Both can be a fit when there is a proven B2B offer, a clear buyer and capacity to handle sales calls. The audit looks for those conditions before recommending a campaign.' },
]

export const rupees = (value: number) => `₹${value.toLocaleString('en-IN')}`