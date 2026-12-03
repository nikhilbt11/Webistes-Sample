import { Blocks, Gauge, Globe2 } from 'lucide-react'
import { siteConfig } from './config/siteConfig'

export const industries = ['SaaS & AI', 'D2C E-Commerce', 'Clinics & Local', 'Coaches & Agencies'] as const
export const filters = ['All Industries', ...industries] as const
type Industry = (typeof industries)[number]

type Demo = {
  id: keyof typeof siteConfig.demoUrls
  name: string
  industry: Industry
  tag: string
  description: string
  highlights: readonly string[]
}

export const work = [
  { id: 'veloce', name: 'Veloce AI', industry: 'SaaS & AI', tag: 'B2B SaaS & AI', description: 'A revenue copilot with live dashboard tabs and an interactive pricing toggle.', highlights: ['Interactive Dashboard', 'Pricing Toggle'] },
  { id: 'sol', name: 'Sōl Botanics', industry: 'D2C E-Commerce', tag: 'D2C E-Commerce', description: 'A skincare storefront with a bundle selector and a slide-over shopping cart.', highlights: ['Product Bundles', 'Slide-Over Cart'] },
  { id: 'aurelia', name: 'Aurelia Dental & Aesthetics', industry: 'Clinics & Local', tag: 'Local High-Ticket Service', description: 'A consultation-led clinic website with treatment selection and a before-and-after gallery.', highlights: ['Booking Widget', 'Before & After'] },
  { id: 'apexscale', name: 'ApexScale Partners', industry: 'Coaches & Agencies', tag: 'Agency & Coach Funnel', description: 'A direct-response funnel with a video preview, pipeline calculator, and call scheduler.', highlights: ['ROI Simulator', 'Call Scheduler'] },
] as const satisfies readonly Demo[]

export const values = [
  { icon: Gauge, title: 'Sub-Second Load Speed', copy: 'A lean frontend gives more paid clicks a chance to reach your offer. We optimise the first screen, assets, and script payload.' },
  { icon: Blocks, title: 'Interactive UI That Sells', copy: 'Show your offer in action with calculators, sliders, booking flows, and drawers tailored to your customer journey.' },
  { icon: Globe2, title: 'Clean Handoff or Free Hosting', copy: 'Take the source code, connect your own APIs, or launch on eligible Vercel or Cloudflare free tiers at ₹0/month.' },
]

export const packages = [
  { id: 'landing-page', name: 'High-Converting Landing Page', intro: 'One focused page for a campaign, launch, or flagship offer.', inr: '₹5,999', usd: '$149', delivery: '3-day delivery', features: ['One conversion-focused page', 'Mobile-first responsive layout', 'Custom interactive UI elements', '2 rounds of revisions'] },
  { id: 'growth-website', name: 'Multi-Page Growth Website', intro: 'A complete front end for a growing brand or service business.', inr: '₹14,999', usd: '$399', delivery: '5-day delivery', popular: true, features: ['Up to 5 custom pages', 'React or Next.js with Tailwind CSS', 'Custom widgets and basic SEO metadata', '3 rounds of revisions'] },
  { id: 'custom-ui', name: 'Custom SaaS / Figma-to-Code UI', intro: 'A production-ready frontend for a dashboard or complex app.', inr: '₹24,999+', usd: '$699+', delivery: 'Priority delivery', features: ['Pixel-accurate React or Next.js interface', 'Modular, API-ready components', 'Responsive layouts and interaction states', 'Timeline and revisions scoped upfront'] },
] as const

export const process = [
  { title: 'Share Your Offer & References', time: '15 mins', copy: 'Send your offer, audience, brand assets, and two sites you like. We’ll confirm the scope and fixed price.' },
  { title: 'Live Preview Link in 48–72 Hours', time: '48–72 hours', copy: 'Test a working first preview on your own device and send feedback in one place.' },
  { title: 'Revisions & Instant Launch', time: 'Launch', copy: 'Once you approve the updates, we deploy the frontend or hand over the source and build files.' },
]

export const faqs = [
  { question: 'Do you include backend or database development?', answer: 'Packages cover the frontend. We can connect it to documented APIs or an existing forms provider within the agreed scope. Custom servers, databases, authentication and payments are separate engagements.' },
  { question: 'How do I host it for free?', answer: 'Eligible static sites can use a free Vercel or Cloudflare Pages plan, subject to usage and commercial terms. A custom domain and any paid third-party integrations are separate costs.' },
  { question: 'What do you need from me to start?', answer: 'Share your offer, target audience, main conversion goal, any brand assets, and page or design references. The delivery window starts once the scope and required inputs are agreed.' },
  { question: 'How many revisions are included?', answer: 'The landing-page package includes two rounds. The growth website includes three. For custom SaaS and Figma-to-code projects, we agree on the number of rounds in the quote.' },
  { question: 'Can you convert my Figma design?', answer: 'Yes. Share the Figma link, intended breakpoints, component states, and any interaction notes. We’ll build the interface in React or Next.js and confirm any missing states before starting.' },
]