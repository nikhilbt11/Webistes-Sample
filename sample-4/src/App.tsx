import { useRef } from 'react'
import { ArrowRight, BadgeCheck, CalendarDays, Check, ChevronDown, X } from 'lucide-react'
import { faqs, pillars } from './content'
import Video from './Video'
import Results from './Results'
import Scheduler from './Scheduler'

function Brand() {
  return <a className="brand" href="#top" aria-label="ApexScale Partners home"><img src={`${import.meta.env.BASE_URL}apex.svg`} width="36" height="36" alt="" /><span>APEXSCALE<small>PARTNERS</small></span></a>
}

function Pillars() {
  return (
    <section className="pillars section-pad" id="system">
      <div className="shell">
        <div className="section-heading">
          <p className="eyebrow"><span /> How we scale you</p>
          <h2>The three pillars of predictable pipeline.</h2>
          <p>From account research to booked meetings, here’s what we build and when.</p>
        </div>
        <div className="pillar-grid">
          {pillars.map(({ icon: Icon, title, time, summary, items }, index) => (
            <article className="pillar-card" key={title}>
              <div className="pillar-top"><span className="pillar-icon"><Icon size={23} /></span><span>PILLAR {String(index + 1).padStart(2, '0')}</span></div>
              <h3>{title}</h3><p>{summary}</p>
              <ul>{items.map((item) => <li key={item}><Check size={16} /> {item}</li>)}</ul>
              <div className="pillar-time"><CalendarDays size={16} /> {time}</div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function FounderAndFaq() {
  return (
    <section className="section-pad closing">
      <div className="shell closing-grid">
        <article className="founder">
          <div className="founder-top"><div className="founder-mark" aria-hidden="true">RV</div><div><p className="eyebrow"><span /> Founder</p><h2>About Rohan Verma</h2></div></div>
          <p>Former growth lead and founder of ApexScale Partners. Rohan builds outbound systems for B2B teams that are ready to move beyond referrals.</p>
          <div className="founder-stats"><div><strong>₹48 Cr+</strong><span>Client pipeline generated</span></div><div><strong>110+</strong><span>B2B partners scaled</span></div></div>
          <div className="founder-note"><BadgeCheck size={16} /> Ex-Growth Lead · Fictional founder profile</div>
        </article>
        <div className="faq">
          <h2>Questions before you apply?</h2>
          <div className="faq-list">
            {faqs.map((item) => (
              <details name="apexscale-faq" key={item.question}><summary>{item.question}<ChevronDown size={18} /></summary><p>{item.answer}</p></details>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function Footer() {
  const privacy = useRef<HTMLDialogElement>(null)
  return (
    <footer className="footer">
      <div className="shell footer-inner">
        <Brand />
        <p>© {new Date().getFullYear()} ApexScale Partners. Fictional portfolio project.</p>
        <button type="button" onClick={() => privacy.current?.showModal()}>Privacy</button>
      </div>
      <dialog className="privacy-dialog" ref={privacy} aria-labelledby="privacy-title">
        <form method="dialog"><button className="modal-close" type="submit" aria-label="Close privacy notice"><X size={20} /></button></form>
        <h2 id="privacy-title">Privacy</h2>
        <p>The calculator and scheduler run in your browser. The site does not send form details to a server or set analytics cookies. A calendar file downloads to your device only when you request it.</p>
      </dialog>
    </footer>
  )
}

export default function App() {
  return (
    <div id="top">
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="header">
        <div className="shell header-inner">
          <Brand />
          <nav aria-label="Main navigation"><a className="results-link" href="#results">Client Results</a><a className="button header-cta" href="#booking" aria-label="Apply for Strategy Call"><span className="desktop-label">Apply for Strategy Call</span><span className="mobile-label" aria-hidden="true">Apply</span> <ArrowRight size={17} /></a></nav>
        </div>
      </header>
      <main id="main" tabIndex={-1}>
        <section className="hero" aria-labelledby="hero-title">
          <div className="shell">
            <div className="hero-intro">
              <p className="audience"><span /> For B2B agency owners &amp; consultants doing ₹5L+/month</p>
              <h1 id="hero-title">We build the client acquisition system that adds <span>15–25 qualified sales calls</span> every month—without cold calling.</h1>
              <p className="hero-summary">Watch the 4-minute breakdown below to see the exact 3-pillar outbound &amp; authority engine our partners use to scale past ₹25L/mo predictably.</p>
            </div>
            <Video />
            <div className="hero-action">
              <a className="button button-large" href="#booking">Book Your Free 1-on-1 Growth Audit <ArrowRight size={19} /></a>
              <p><span /> Only 4 onboarding spots open for this month <small>· Demo offer</small></p>
            </div>
          </div>
        </section>
        <Results />
        <Pillars />
        <Scheduler />
        <FounderAndFaq />
      </main>
      <Footer />
    </div>
  )
}