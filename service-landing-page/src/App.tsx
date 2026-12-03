import { useState } from 'react'
import { ArrowDown, ArrowUpRight, Check, ChevronDown, Code2, Layers3, Menu, MessageCircle, X, Zap } from 'lucide-react'
import { emailLink, siteConfig, whatsappLink } from './config/siteConfig'
import { faqs, process, values } from './content'
import Portfolio from './Portfolio'
import Pricing from './Pricing'
import Quote from './Quote'
import type { QuoteSelection } from './Quote'

const nav = [['Live Work', 'work'], ['Why Custom Frontend', 'why'], ['Pricing', 'pricing'], ['FAQ', 'faq']] as const
const chat = whatsappLink(`Hi ${siteConfig.name}, I’d like to discuss a custom frontend or landing page. Can you share the next steps?`)

function Brand() {
  return <a className="brand" href="#top"><img src={`${import.meta.env.BASE_URL}mark.svg`} width="36" height="36" alt="" /><span>{siteConfig.name}</span></a>
}

function Header({ onQuote }: { onQuote: () => void }) {
  const [menuOpen, setMenuOpen] = useState(false)
  return (
    <header className="header" onKeyDown={(event) => { if (event.key === 'Escape') setMenuOpen(false) }}>
      <div className="shell header-inner">
        <Brand />
        <nav className={menuOpen ? 'navigation open' : 'navigation'} id="site-navigation" aria-label="Main navigation">{nav.map(([label, target]) => <a key={target} href={`#${target}`} onClick={() => setMenuOpen(false)}>{label}</a>)}</nav>
        <div className="header-actions">
          <span className="availability"><i /> {siteConfig.openSlots} Slots Open This Week</span>
          <button className="button button-primary header-quote" type="button" onClick={() => { setMenuOpen(false); onQuote() }}>Get Free Quote <ArrowUpRight size={15} /></button>
          <button type="button" className="menu-toggle" aria-expanded={menuOpen} aria-controls="site-navigation" aria-label={menuOpen ? 'Close navigation' : 'Open navigation'} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X size={20} /> : <Menu size={20} />}</button>
        </div>
      </div>
    </header>
  )
}

function HeroArt() {
  return (
    <div className="hero-art" aria-label="72-hour turnaround for a custom landing page">
      <div className="art-top"><span><Code2 size={16} /> CUSTOM FRONTEND</span><Layers3 size={17} aria-hidden="true" /></div>
      <svg className="art-svg" viewBox="0 0 500 352" fill="none" aria-hidden="true">
        <defs>
          <linearGradient id="art-stroke" x1="112" y1="56" x2="400" y2="316" gradientUnits="userSpaceOnUse"><stop stopColor="#b6b3ff" /><stop offset=".56" stopColor="#6258ef" /><stop offset="1" stopColor="#282149" /></linearGradient>
          <linearGradient id="art-fill" x1="184" y1="65" x2="295" y2="295" gradientUnits="userSpaceOnUse"><stop stopColor="#5d55b7" stopOpacity=".66" /><stop offset="1" stopColor="#211b4a" stopOpacity=".15" /></linearGradient>
          <radialGradient id="art-core"><stop stopColor="#806dff" stopOpacity=".55" /><stop offset="1" stopColor="#806dff" stopOpacity="0" /></radialGradient>
        </defs>
        <ellipse cx="255" cy="189" rx="190" ry="145" fill="url(#art-core)" />
        <path d="M27 165L250 33l223 132-223 131L27 165Z" stroke="#554e9d" strokeOpacity=".55" strokeDasharray="4 7" />
        <path d="M37 216L250 90l213 126-213 126L37 216Z" stroke="#4b437e" strokeOpacity=".72" />
        <path d="M142 87L250 23l108 64v127l-108 64-108-64V87Z" fill="url(#art-fill)" stroke="url(#art-stroke)" strokeWidth="1.6" />
        <path d="M142 87l108 65 108-65M250 152v126M181 64l108 65v126M218 42l108 65v126M180 110v126M216 132v126M142 130l108 65 108-65M142 171l108 65 108-65" stroke="url(#art-stroke)" strokeOpacity=".65" />
        <path d="M142 87L250 23l108 64-108 65-108-65Z" stroke="#a9a0ff" strokeOpacity=".75" />
        <path d="m93 204 25-15m-12 22 25-15m250-50 25-15m-12 22 25-15" stroke="#8581e1" strokeWidth="1.4" />
        <circle cx="142" cy="87" r="3.6" fill="#e3e0ff"/><circle cx="358" cy="87" r="3.6" fill="#c5bcff"/><circle cx="250" cy="278" r="3.6" fill="#9580ff"/>
        <circle cx="63" cy="186" r="2" fill="#8378d7"/><circle cx="449" cy="180" r="2" fill="#8378d7"/>
      </svg>
      <div className="art-metric"><strong>72<span>h</span></strong><span>LANDING PAGE DELIVERY</span></div>
      <div className="art-bottom"><span><i /> Available for new projects</span><span>REACT / NEXT.JS</span></div>
    </div>
  )
}

function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="shell">
        <div className="hero-grid">
          <div className="hero-copy">
            <p className="hero-pill"><Zap size={15} /> 72-hour delivery <span>•</span> React, Next.js &amp; Tailwind CSS</p>
            <h1 id="hero-title">High-converting custom frontends &amp; landing pages—<em>built in 72 hours, not 6 weeks.</em></h1>
            <p className="hero-summary">Stop losing ad clicks to slow, generic templates. We design and code ultra-fast, mobile-first websites and interactive UIs tailored to convert your traffic into booked calls and sales.</p>
            <div className="hero-actions"><a className="button button-primary" href="#work">Explore Live Demos <ArrowDown size={17} /></a><a className="button button-whatsapp" href={chat} target="_blank" rel="noreferrer"><MessageCircle size={18} /> Chat on WhatsApp</a></div>
          </div>
          <HeroArt />
        </div>
        <ul className="trust-strip">
          <li><Check size={17} /> 100% Custom Code <span>(No Slow Page Builders)</span></li>
          <li><Check size={17} /> Mobile-First 99+ Speed Score</li>
          <li><Check size={17} /> Fixed Pricing, Zero Hidden Fees</li>
        </ul>
      </div>
    </section>
  )
}

function Why() {
  return (
    <section className="why section-pad" id="why">
      <div className="shell">
        <div className="section-heading centered"><p className="kicker"><span /> Why custom frontend</p><h2>Faster pages. More ways to convert.</h2><p>Purpose-built interfaces for businesses that pay for every click.</p></div>
        <div className="value-grid">{values.map(({ icon: Icon, title, copy }) => <article className="value-card" key={title}><div className="value-icon"><Icon size={23} /></div><h3>{title}</h3><p>{copy}</p></article>)}</div>
      </div>
    </section>
  )
}

function ProcessAndFaq({ onQuote }: { onQuote: () => void }) {
  return (
    <>
      <section className="process section-pad">
        <div className="shell">
          <div className="section-heading"><p className="kicker"><span /> How it works</p><h2>From brief to live site.</h2></div>
          <ol className="process-grid">{process.map(({ title, time, copy }, index) => <li key={title}><div><span className="process-number">{String(index + 1).padStart(2, '0')}</span><span>{time}</span></div><h3>{title}</h3><p>{copy}</p></li>)}</ol>
        </div>
      </section>
      <section className="faq section-pad" id="faq">
        <div className="shell faq-grid">
          <div className="section-heading"><p className="kicker"><span /> FAQ</p><h2>Before we start.</h2><p>Get clear on scope, hosting, and what we need from you.</p><button type="button" className="button button-outline" onClick={onQuote}>Get Free Quote <ArrowUpRight size={16} /></button></div>
          <div className="faq-list">{faqs.map(({ question, answer }) => <details key={question} name="studio-faq"><summary>{question}<ChevronDown size={18} /></summary><p>{answer}</p></details>)}</div>
        </div>
      </section>
    </>
  )
}

export default function App() {
  const [selection, setSelection] = useState<QuoteSelection | null>(null)
  const openQuote = () => setSelection({})

  return (
    <div id="top">
      <a className="skip-link" href="#main">Skip to content</a>
      <Header onQuote={openQuote} />
      <main id="main" tabIndex={-1}>
        <Hero />
        <Portfolio onQuote={(project) => setSelection({ project })} />
        <Why />
        <Pricing onQuote={(project) => setSelection({ project, callback: true })} />
        <ProcessAndFaq onQuote={openQuote} />
      </main>
      <footer className="footer">
        <div className="shell">
          <div className="footer-inner"><Brand /><nav aria-label="Footer navigation">{nav.map(([label, target]) => <a href={`#${target}`} key={target}>{label}</a>)}</nav><div className="footer-contact"><a href={chat} target="_blank" rel="noreferrer">WhatsApp</a><a href={emailLink('Frontend project inquiry')}>{siteConfig.email}</a></div></div>
          <p>© {new Date().getFullYear()} {siteConfig.name}</p>
        </div>
      </footer>
      <a className="floating-chat" href={chat} target="_blank" rel="noreferrer" aria-label="Chat with the studio on WhatsApp"><MessageCircle size={21} /><span>WhatsApp</span></a>
      {selection && <Quote selection={selection} onClose={() => setSelection(null)} />}
    </div>
  )
}