import { useState, type FormEvent, type ReactNode } from 'react'
import { motion } from 'framer-motion'
import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  AudioLines,
  BarChart3,
  Check,
  ChevronDown,
  Clock3,
  Command,
  FileText,
  Fingerprint,
  Gauge,
  Layers3,
  Menu,
  MessageSquareText,
  MousePointer2,
  Play,
  Plus,
  Radar,
  ShieldCheck,
  Sparkles,
  Target,
  TrendingUp,
  X,
  Zap,
} from 'lucide-react'
import './App.css'

const dashboardViews = [
  {
    name: 'Pipeline Health',
    icon: <Gauge size={15} />,
    title: 'Pipeline health',
    eyebrow: 'LIVE REVENUE SIGNALS',
    metric: '$2.84m',
    delta: '+18.6%',
    metricLabel: 'Weighted pipeline',
    bars: [30, 43, 36, 57, 48, 64, 51, 74, 62, 83, 68, 96],
    rows: [
      { initials: 'AC', name: 'Acme Corporation', detail: 'No activity in 12 days', score: '82', tone: 'red' },
      { initials: 'NV', name: 'Nova Ventures', detail: 'Champion changed roles', score: '67', tone: 'amber' },
      { initials: 'BL', name: 'Brightline Systems', detail: 'Security review pending', score: '54', tone: 'amber' },
    ],
    action: 'Send a tailored re-engagement to Acme',
    actionMeta: 'Based on call from May 14',
  },
  {
    name: 'AI Call Insights',
    icon: <AudioLines size={15} />,
    title: 'Call intelligence',
    eyebrow: 'CONVERSATION SIGNALS',
    metric: '94.2%',
    delta: '+7.3%',
    metricLabel: 'Buyer intent detected',
    bars: [36, 51, 44, 58, 65, 53, 78, 64, 82, 72, 91, 98],
    rows: [
      { initials: 'JM', name: 'Jordan mentioned budget', detail: 'Acme · Discovery call', score: 'High', tone: 'green' },
      { initials: 'SK', name: 'Security review surfaced', detail: 'Kinetix · Demo call', score: 'Med', tone: 'amber' },
      { initials: 'AL', name: 'Decision-maker confirmed', detail: 'Northstar · Follow-up', score: 'High', tone: 'green' },
    ],
    action: 'Share call recap with your deal team',
    actionMeta: '3 action items · 2 stakeholders',
  },
  {
    name: 'Auto-Followups',
    icon: <Zap size={15} />,
    title: 'Follow-up queue',
    eyebrow: 'AUTONOMOUS WORKFLOWS',
    metric: '248',
    delta: '−32%',
    metricLabel: 'Hours given back this month',
    bars: [26, 40, 35, 54, 45, 70, 60, 75, 58, 86, 73, 96],
    rows: [
      { initials: 'AC', name: 'Recap ready for Acme', detail: 'Waiting for your approval', score: 'Draft', tone: 'blue' },
      { initials: 'NV', name: 'Nudge scheduled for Nova', detail: 'Tomorrow at 9:30 AM', score: 'Queued', tone: 'green' },
      { initials: 'BL', name: 'Mutual plan shared', detail: 'Brightline · 4 min ago', score: 'Sent', tone: 'blue' },
    ],
    action: 'Review 4 AI-written follow-ups',
    actionMeta: 'Personalized to each buyer',
  },
]

const faqs = [
  {
    question: 'Where does Veloce get its revenue signals?',
    answer: 'Veloce connects to the tools your team already uses—your CRM, calendar, email, calls, and collaboration apps. It brings those signals together into one continuously updated view of every opportunity.',
  },
  {
    question: 'Will it make changes to our CRM without asking?',
    answer: 'You stay in control. Veloce drafts updates and follow-ups for your approval, and you can choose which low-risk actions to automate as your team gets comfortable.',
  },
  {
    question: 'How long does setup take?',
    answer: 'Most teams connect their first tools in a few minutes and see their initial pipeline insights the same day. No implementation project or data migration required.',
  },
  {
    question: 'Is our customer data secure?',
    answer: 'Your data is encrypted in transit and at rest, access is role-based, and your customer content is never used to train shared AI models. Enterprise plans include SSO and advanced controls.',
  },
]

const enter = {
  initial: { opacity: 0, y: 22 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.16 },
  transition: { duration: 0.55, ease: 'easeOut' as const },
}

function Logo({ small = false }: { small?: boolean }) {
  return (
    <a className={`brand${small ? ' brand-small' : ''}`} href="#top" aria-label="Veloce AI home">
      <span className="brand-mark" aria-hidden="true">
        <svg viewBox="0 0 34 34" fill="none">
          <path d="M17 2.8 30.1 10v14L17 31.2 3.9 24V10L17 2.8Z" stroke="currentColor" strokeWidth="1.5" />
          <path d="m10.4 11.1 6.6 11.8 6.6-11.8M17 6.7v7.1" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </span>
      <span>veloce<span className="brand-ai">ai</span></span>
    </a>
  )
}

function ButtonArrow() {
  return <ArrowRight size={16} aria-hidden="true" />
}

function Dashboard() {
  const [active, setActive] = useState(0)
  const view = dashboardViews[active]

  return (
    <div className="dashboard-wrap" id="product-preview">
      <div className="dashboard-glow" />
      <motion.div className="dashboard-window" initial={{ opacity: 0, y: 28, scale: 0.985 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ duration: 0.8, delay: 0.12, ease: 'easeOut' }}>
        <div className="window-topbar">
          <div className="window-dots" aria-hidden="true"><i /><i /><i /></div>
          <div className="window-url"><span className="url-lock" /> app.veloce.ai <span className="url-path">/ workspace / overview</span></div>
          <div className="window-avatar">JD</div>
        </div>
        <div className="dashboard-body">
          <aside className="dash-sidebar">
            <div className="sidebar-workspace"><span className="workspace-icon">V</span><span>Velocity Labs<small>Growth workspace</small></span><ChevronDown size={13} /></div>
            <div className="sidebar-label">WORKSPACE</div>
            <div className="sidebar-item selected"><Layers3 size={15} /> Overview</div>
            <div className="sidebar-item"><Target size={15} /> Deals <span className="sidebar-count">12</span></div>
            <div className="sidebar-item"><AudioLines size={15} /> Calls</div>
            <div className="sidebar-item"><Zap size={15} /> Workflows</div>
            <div className="sidebar-label sidebar-label-second">YOUR TOOLS</div>
            <div className="sidebar-tool"><span className="tool-dot hubspot">H</span> HubSpot</div>
            <div className="sidebar-tool"><span className="tool-dot slack">✳</span> Slack</div>
            <div className="sidebar-tool"><span className="tool-dot salesforce">S</span> Salesforce</div>
            <div className="sidebar-user"><span className="user-avatar">JD</span><span>Jamie Davis<small>Admin</small></span><ChevronDown size={12} /></div>
          </aside>
          <div className="dash-content">
            <div className="dash-heading-row">
              <div><div className="dash-breadcrumb">Workspace <span>/</span> Overview</div><h3>{view.title}</h3></div>
              <button className="date-filter" type="button"><Clock3 size={13} /> Last 30 days <ChevronDown size={12} /></button>
            </div>
            <div className="dash-tabs" role="tablist" aria-label="Dashboard views">
              {dashboardViews.map((item, index) => (
                <button key={item.name} role="tab" aria-selected={active === index} className={`dash-tab${active === index ? ' active' : ''}`} onClick={() => setActive(index)} type="button">
                  {item.icon}{item.name}
                </button>
              ))}
            </div>
            <div className="dash-stats">
              <div className="dash-stat"><span className="stat-label">{view.metricLabel}</span><div className="stat-main"><strong>{view.metric}</strong><span className={`stat-change${active === 2 ? ' change-down' : ''}`}><TrendingUp size={12} /> {view.delta}</span></div><span className="stat-foot">vs. previous 30 days</span></div>
              <div className="dash-stat"><span className="stat-label">Deals at risk</span><div className="stat-main"><strong>{active === 1 ? '06' : active === 2 ? '04' : '12'}</strong><span className="risk-indicator"><span /> needs attention</span></div><span className="stat-foot">Across your active pipeline</span></div>
              <div className="dash-stat"><span className="stat-label">Win probability</span><div className="stat-main"><strong>{active === 1 ? '71%' : active === 2 ? '68%' : '68%'}</strong><span className="stat-change"><TrendingUp size={12} /> +4.2%</span></div><span className="stat-foot">AI-weighted projection</span></div>
            </div>
            <div className="dash-lower">
              <div className="pipeline-chart">
                <div className="chart-head"><div><strong>{active === 1 ? 'Buyer intent over time' : active === 2 ? 'Follow-ups completed' : 'Pipeline momentum'}</strong><span>Revenue signals · This month</span></div><button type="button" aria-label="More chart options"><Plus size={14} /></button></div>
                <div className="chart-total">{active === 1 ? '1,284' : active === 2 ? '186' : '$4.2m'} <span>{active === 1 ? 'signals analyzed' : active === 2 ? 'actions completed' : 'total pipeline'}</span></div>
                <div className="chart-bars" aria-label="A positive upward trend chart">
                  {view.bars.map((height, index) => <span key={index} style={{ height: `${height}%`, opacity: 0.32 + index * 0.055 }} />)}
                </div>
                <div className="chart-axis"><span>May 01</span><span>May 08</span><span>May 15</span><span>May 22</span><span>May 30</span></div>
              </div>
              <div className="deal-risk">
                <div className="deal-head"><strong>{active === 1 ? 'Recent call signals' : active === 2 ? 'Workflow activity' : 'Deals to watch'}</strong><button type="button">View all <ArrowUpRight size={11} /></button></div>
                {view.rows.map((row) => (
                  <div className="deal-row" key={row.name}>
                    <span className={`deal-initials ${row.tone}`}>{row.initials}</span>
                    <span className="deal-name">{row.name}<small>{row.detail}</small></span>
                    <span className={`deal-score ${row.tone}`}>{row.score}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="ai-insight"><span className="insight-icon"><Sparkles size={14} /></span><span className="insight-copy"><strong>Veloce recommends</strong><small>{view.action} <span>· {view.actionMeta}</span></small></span><button type="button" aria-label="Open recommended action"><ArrowRight size={15} /></button></div>
          </div>
        </div>
      </motion.div>
      <div className="float-note note-left"><span className="note-icon"><Radar size={15} /></span><span><strong>Signal detected</strong><small>Acme deal needs attention</small></span><span className="note-pulse" /></div>
      <div className="float-note note-right"><span className="note-check"><Check size={14} /></span><span><strong>Follow-up sent</strong><small>Personalized by Veloce AI</small></span></div>
    </div>
  )
}

function SectionHeading({ eyebrow, title, copy }: { eyebrow: string; title: ReactNode; copy: string }) {
  return <div className="section-heading"><span className="eyebrow"><span className="eyebrow-dot" />{eyebrow}</span><h2>{title}</h2><p>{copy}</p></div>
}

function FeatureGrid() {
  const [forecast, setForecast] = useState(false)
  return (
    <div className="feature-grid">
      <motion.article className="feature-card feature-wide risk-card" {...enter}>
        <div className="feature-copy"><span className="feature-icon"><Radar size={18} /></span><h3>Catch deal risk before it becomes lost revenue.</h3><p>Veloce connects the dots across every conversation and CRM touchpoint, then tells you exactly what needs attention.</p><a className="text-link" href="#how-it-works">See how it works <ArrowRight size={14} /></a></div>
        <div className="risk-widget">
          <div className="widget-window-head"><span className="widget-live"><i /> LIVE DEAL SIGNAL</span><span className="widget-time">2 min ago</span></div>
          <div className="risk-deal"><span className="deal-company">AC</span><span><strong>Acme Corporation</strong><small>Enterprise · $84,000 ARR</small></span><span className="risk-score">82<span>/100</span></span></div>
          <div className="risk-track"><span /></div>
          <div className="risk-reason"><span className="reason-icon"><ArrowDownRight size={14} /></span><span><strong>Deal momentum dropped</strong><small>No champion activity in 12 days. Last call mentioned procurement concerns.</small></span></div>
          <button className="suggested-action" type="button"><Sparkles size={14} /><span><strong>Suggested next step</strong><small>Send a tailored procurement follow-up</small></span><ArrowRight size={14} /></button>
        </div>
      </motion.article>
      <motion.article className="feature-card sync-card" {...enter} transition={{ duration: 0.55, delay: 0.08 }}>
        <span className="feature-icon"><Command size={18} /></span><h3>Your CRM, always in sync.</h3><p>Every update lands in the right place. No copy-pasting, no context lost.</p>
        <div className="sync-widget">
          <div className="sync-line"><span className="sync-logo hubspot">H</span><span>HubSpot</span><span className="sync-status"><Check size={11} /> Synced</span></div>
          <div className="sync-line"><span className="sync-logo slack">✳</span><span>Slack</span><span className="sync-status"><Check size={11} /> Synced</span></div>
          <div className="sync-line"><span className="sync-logo salesforce">S</span><span>Salesforce</span><span className="sync-status"><Check size={11} /> Synced</span></div>
        </div>
      </motion.article>
      <motion.article className="feature-card brief-card" {...enter} transition={{ duration: 0.55, delay: 0.16 }}>
        <span className="feature-icon"><FileText size={18} /></span><h3>Walk into every meeting ready.</h3><p>One-click briefs with the full story, not another tab to check.</p>
        <div className="brief-widget"><div className="brief-top"><span><FileText size={12} /> DEAL BRIEF</span><span>ACME · 09:41 AM</span></div><strong>Acme Corp — Weekly sync</strong><div className="brief-line" /><div className="brief-point"><span className="brief-bullet violet" />Champion Sarah is evaluating two vendors</div><div className="brief-point"><span className="brief-bullet cyan" />Budget confirmed · decision by June 12</div><div className="brief-point"><span className="brief-bullet green" />Next: share security documentation</div></div>
      </motion.article>
      <motion.article className="feature-card feature-wide forecast-card" {...enter}>
        <div className="forecast-copy"><span className="feature-icon"><BarChart3 size={18} /></span><h3>Forecast with confidence, not gut feel.</h3><p>Move beyond static spreadsheets. See where revenue is really headed, with an AI forecast that learns from your pipeline every day.</p><div className="forecast-switch" role="group" aria-label="Forecast projection"><button type="button" aria-pressed={!forecast} className={!forecast ? 'active' : ''} onClick={() => setForecast(false)}>Conservative</button><button type="button" aria-pressed={forecast} className={forecast ? 'active' : ''} onClick={() => setForecast(true)}>AI projected <Sparkles size={11} /></button></div></div>
        <div className="forecast-widget"><div className="forecast-widget-head"><span>Q3 REVENUE FORECAST</span><span className="forecast-legend"><i /> Closed <i className="legend-projection" /> Projected</span></div><div className="forecast-total">{forecast ? '$1.42m' : '$1.16m'}<span className={forecast ? 'forecast-positive' : ''}>{forecast ? '+22.4% vs. target' : 'vs. $1.3m target'}</span></div><div className={`forecast-bars${forecast ? ' projected' : ''}`}>{[42, 51, 46, 63, 54, 69, 61, 76, 67, 87, 74, 96].map((height, index) => <div key={index} className={index > (forecast ? 5 : 6) ? 'projected-bar' : ''}><span style={{ height: `${height}%` }} /></div>)}</div><div className="forecast-axis"><span>JUL</span><span>AUG</span><span>SEP</span><span>OCT</span><span>NOV</span><span>DEC</span></div></div>
      </motion.article>
    </div>
  )
}

function Pricing() {
  const [annual, setAnnual] = useState(false)
  const plans = [
    { name: 'Starter', intro: 'A better rhythm for growing teams.', monthly: '49', annual: '39', features: ['Up to 5 team members', 'CRM + email integrations', 'Pipeline health monitoring', 'AI call summaries', '1,000 AI actions / month'] },
    { name: 'Growth', intro: 'Your revenue team, on the same page.', monthly: '129', annual: '99', popular: true, features: ['Everything in Starter, plus', 'Unlimited team members', 'All 20+ integrations', 'Predictive revenue forecasting', 'Unlimited AI actions', 'Custom workflows'] },
    { name: 'Enterprise', intro: 'Built for complexity at every scale.', features: ['Everything in Growth, plus', 'Multi-region workspaces', 'SAML SSO & advanced roles', 'Dedicated success manager', 'Custom data retention', '99.9% uptime SLA'] },
  ]

  return (
    <>
      <div className="billing-toggle" role="group" aria-label="Billing frequency">
        <button type="button" aria-pressed={!annual} className={!annual ? 'selected' : ''} onClick={() => setAnnual(false)}>Monthly</button>
        <button type="button" aria-pressed={annual} className={annual ? 'selected' : ''} onClick={() => setAnnual(true)}>Annually <span>Save 20%</span></button>
      </div>
      <div className="pricing-grid">
        {plans.map((plan) => (
          <motion.article className={`price-card${plan.popular ? ' popular' : ''}`} key={plan.name} {...enter}>
            {plan.popular && <div className="popular-label"><Sparkles size={12} /> MOST POPULAR</div>}
            <div className="plan-name">{plan.name}</div><p className="plan-intro">{plan.intro}</p>
            <div className="plan-price">{plan.monthly ? <><span className="currency">$</span>{annual ? plan.annual : plan.monthly}<span className="price-period">/ seat / month</span></> : <span className="custom-price">Let's talk</span>}</div>
            <p className="billing-note">{plan.monthly ? annual ? 'Billed annually' : 'Billed monthly' : 'Tailored to your organization'}</p>
            <a className={plan.popular ? 'button button-primary plan-button' : 'button button-secondary plan-button'} href="#get-started">{plan.monthly ? 'Start free trial' : 'Talk to sales'} <ButtonArrow /></a>
            <div className="plan-divider" /><div className="included-label">WHAT'S INCLUDED</div>
            <ul className="plan-features">{plan.features.map((feature) => <li key={feature}><Check size={14} />{feature}</li>)}</ul>
          </motion.article>
        ))}
      </div>
    </>
  )
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [openFaq, setOpenFaq] = useState<number | null>(0)
  const [submitted, setSubmitted] = useState(false)
  const [announcementVisible, setAnnouncementVisible] = useState(true)

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setSubmitted(true)
  }

  function closeMenu() {
    setMenuOpen(false)
  }

  return (
    <div id="top" className="site-shell">
      {announcementVisible && <div className="announcement"><span className="announcement-sparkle"><Sparkles size={12} /></span> Introducing Veloce 2.4 <span className="announcement-divider">·</span> Less guesswork. More closed-won. <a href="#features">See what’s new <ArrowRight size={12} /></a><button type="button" aria-label="Dismiss announcement" onClick={() => setAnnouncementVisible(false)}><X size={13} /></button></div>}
      <header className="navbar">
        <div className="nav-inner">
          <Logo />
          <nav className={`nav-links${menuOpen ? ' open' : ''}`} aria-label="Main navigation">
            <a href="#features" onClick={closeMenu}>Features</a><a href="#how-it-works" onClick={closeMenu}>How it works</a><a href="#integrations" onClick={closeMenu}>Integrations</a><a href="#pricing" onClick={closeMenu}>Pricing</a>
            <div className="mobile-nav-cta"><a href="#get-started" className="button button-primary" onClick={closeMenu}>Book a demo <ButtonArrow /></a></div>
          </nav>
          <div className="nav-actions"><a className="signin-link" href="#get-started">Sign in</a><a href="#get-started" className="button button-primary nav-cta">Book a demo <ButtonArrow /></a></div>
          <button className="mobile-menu" type="button" aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X size={21} /> : <Menu size={21} />}</button>
        </div>
      </header>

      <main>
        <section className="hero-section">
          <div className="hero-grid-pattern" />
          <div className="hero-content">
            <motion.a className="hero-pill" href="#features" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
              <span className="pill-new">NEW</span><span>Veloce 2.4 — Autonomous Pipeline Intelligence</span><ArrowRight size={13} />
            </motion.a>
            <motion.h1 initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.65, delay: 0.08 }}>
              Turn scattered customer signals into <span>predictable revenue.</span>
            </motion.h1>
            <motion.p className="hero-subtitle" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.6, delay: 0.2 }}>
              Veloce AI monitors every call, email, and CRM update to surface at-risk deals and automate follow-ups before opportunities slip away.
            </motion.p>
            <motion.div className="hero-ctas" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.28 }}>
              <a className="button button-primary button-large" href="#get-started">Start 14-Day Free Trial <ButtonArrow /></a>
              <a className="button button-tour" href="#product-preview"><span className="play-icon"><Play size={11} fill="currentColor" /></span> Interactive tour</a>
            </motion.div>
            <motion.div className="hero-reassurance" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }}><span><Check size={13} /> No credit card required</span><i /><span>14 days free</span><i /><span>Setup in minutes</span></motion.div>
          </div>
          <Dashboard />
        </section>

        <section className="trust-section" id="integrations">
          <p>THE REVENUE LAYER FOR TEAMS MOVING FORWARD</p>
          <div className="logo-strip" aria-label="Trusted companies"><span className="customer-logo northstar"><span>✦</span>northstar</span><span className="customer-logo kinetix"><span>◈</span>kinetix</span><span className="customer-logo strata"><span className="strata-mark">▰</span>strata<span className="logo-light">cloud</span></span><span className="customer-logo pulse"><span>◉</span>pulseops</span><span className="customer-logo vertex"><span>△</span>vertexlabs</span></div>
          <div className="trusted-count"><span className="avatar-stack"><i>J</i><i>A</i><i>M</i><i>K</i></span><span>Trusted by <strong>1,400+</strong> high-velocity revenue teams</span><span className="trust-separator" /><span className="trust-stars">★★★★★</span><span className="trust-rating">4.9/5 average rating</span></div>
        </section>

        <section className="section features-section" id="features">
          <SectionHeading eyebrow="YOUR TEAM'S UNFAIR ADVANTAGE" title={<>From scattered signals<br />to <span>forward motion.</span></>} copy="The best next step is already in your data. Veloce finds it, connects the dots, and helps your team make it happen." />
          <FeatureGrid />
        </section>

        <section className="section workflow-section" id="how-it-works">
          <SectionHeading eyebrow="SIMPLE BY DESIGN" title={<>Less busywork.<br /><span>Better outcomes.</span></>} copy="Go from setup to signal in minutes. Veloce works quietly in the background while your team stays in the flow." />
          <div className="workflow-grid">
            <motion.article className="workflow-step" {...enter}><div className="step-top"><span className="step-number">01</span><span className="step-icon"><Layers3 size={18} /></span></div><h3>Connect your stack.</h3><p>Bring your CRM, calls, inbox, and team chat together in a few clicks. Your tools stay yours.</p><div className="step-visual connect-visual"><span className="connect-node hubspot">H</span><span className="connect-node slack">✳</span><span className="connect-node salesforce">S</span><span className="connect-lines" /><span className="connect-center"><Logo small /></span></div></motion.article>
            <motion.article className="workflow-step" {...enter} transition={{ duration: 0.55, delay: 0.12 }}><div className="step-top"><span className="step-number">02</span><span className="step-icon"><Fingerprint size={18} /></span></div><h3>AI maps buyer intent.</h3><p>Veloce learns what momentum looks like for your team and spots important shifts as they happen.</p><div className="step-visual intent-visual"><div className="intent-line"><span className="intent-wave" /><span className="intent-tag">Budget confirmed <Check size={10} /></span></div><div className="intent-line"><span className="intent-wave wave-two" /><span className="intent-tag tag-cyan">New champion detected <Sparkles size={10} /></span></div><div className="intent-line"><span className="intent-wave wave-three" /><span className="intent-tag tag-green">Decision date moved <ArrowUpRight size={10} /></span></div></div></motion.article>
            <motion.article className="workflow-step" {...enter} transition={{ duration: 0.55, delay: 0.24 }}><div className="step-top"><span className="step-number">03</span><span className="step-icon"><MousePointer2 size={18} /></span></div><h3>Take the next best action.</h3><p>Your team gets clear recommendations and personalized follow-ups—ready when you are.</p><div className="step-visual action-visual"><div className="action-mini"><span className="action-mini-icon"><Sparkles size={13} /></span><span><strong>Draft follow-up for Acme</strong><small>Personalized from 3 calls & 8 emails</small></span><button type="button" aria-label="Approve sample action"><Check size={13} /></button></div><span className="action-caption"><Check size={11} /> Reviewed by you, sent in one click</span></div></motion.article>
          </div>
        </section>

        <section className="integration-band">
          <div className="integration-band-inner"><div><span className="eyebrow"><span className="eyebrow-dot" /> PLAYS WELL WITH YOUR STACK</span><h2>Good data lives everywhere.<br /><span>Now it works together.</span></h2></div><div className="integration-logos"><span className="integration-app"><b className="hubspot">H</b>HubSpot</span><span className="integration-app"><b className="slack">✳</b>Slack</span><span className="integration-app"><b className="salesforce">S</b>Salesforce</span><span className="integration-app"><b className="notion">N</b>Notion</span><span className="integration-app"><b className="gcal">31</b>Google Calendar</span><span className="more-integrations">+ 15 more integrations</span></div></div>
        </section>

        <section className="section pricing-section" id="pricing">
          <SectionHeading eyebrow="STRAIGHTFORWARD PRICING" title={<>Small team or scaling fast.<br /><span>There's a plan for that.</span></>} copy="Start with the essentials. Scale up when you're ready. Every plan comes with a 14-day free trial." />
          <Pricing />
          <p className="pricing-footnote"><ShieldCheck size={14} /> No long-term contracts. Cancel anytime. <a href="#faq">Questions? Read our FAQs <ArrowRight size={12} /></a></p>
        </section>

        <section className="section faq-section" id="faq">
          <div className="faq-intro"><span className="eyebrow"><span className="eyebrow-dot" /> GOOD QUESTIONS</span><h2>A few things you<br /><span>might be wondering.</span></h2><p>Still curious? <a href="#get-started">Talk to a real human <ArrowUpRight size={13} /></a></p></div>
          <div className="faq-list">{faqs.map((faq, index) => <div className={`faq-item${openFaq === index ? ' expanded' : ''}`} key={faq.question}><button className="faq-question" type="button" aria-expanded={openFaq === index} aria-controls={`faq-answer-${index}`} onClick={() => setOpenFaq(openFaq === index ? null : index)}><span>{faq.question}</span><span className="faq-toggle"><Plus size={15} /></span></button><div className="faq-answer" id={`faq-answer-${index}`} aria-hidden={openFaq !== index}><p>{faq.answer}</p></div></div>)}</div>
        </section>

        <section className="conversion-section" id="get-started">
          <div className="conversion-card"><div className="conversion-glow" /><div className="conversion-content"><span className="eyebrow"><span className="eyebrow-dot" /> YOUR NEXT QUARTER STARTS HERE</span><h2>Ready to eliminate<br /><span>pipeline guesswork?</span></h2><p>Get early access to a clearer view of your pipeline. No noise, just next steps.</p>
              {submitted ? <div className="submit-success" role="status"><span><Check size={17} /></span><div><strong>You're on the list.</strong><small>We'll be in touch with your early access invite.</small></div></div> : <form className="signup-form" onSubmit={handleSubmit}><label className="sr-only" htmlFor="signup-email">Work email address</label><input id="signup-email" type="email" placeholder="Enter your work email" autoComplete="email" required /><button className="button button-primary" type="submit">Get Early Access <ArrowRight size={15} /></button></form>}
              <div className="signup-reassurance"><Check size={12} /> No spam. Just a smarter pipeline.</div>
            </div><div className="conversion-visual" aria-hidden="true"><div className="orbit orbit-one" /><div className="orbit orbit-two" /><div className="orbit orbit-three" /><span className="conversion-star star-one"><Sparkles size={17} /></span><span className="conversion-star star-two"><Target size={16} /></span><span className="conversion-center"><Logo small /></span><span className="conversion-node node-one"><TrendingUp size={14} /></span><span className="conversion-node node-two"><MessageSquareText size={14} /></span></div></div>
        </section>
      </main>

      <footer className="footer">
        <div className="footer-top"><div className="footer-brand-col"><Logo /><p>Revenue has a rhythm.<br />We help you find it.</p><div className="footer-status"><span /> All systems operational</div></div><div className="footer-col"><span>PRODUCT</span><a href="#features">Features</a><a href="#how-it-works">How it works</a><a href="#pricing">Pricing</a><a href="#integrations">Integrations <span className="footer-arrow"><ArrowUpRight size={10} /></span></a></div><div className="footer-col"><span>COMPANY</span><a href="#top">About us</a><a href="#top">Careers <span className="hiring-badge">HIRING</span></a><a href="#top">Journal</a><a href="#get-started">Contact</a></div><div className="footer-col"><span>RESOURCES</span><a href="#faq">Help center</a><a href="#top">Customer stories</a><a href="#top">API docs <span className="footer-arrow"><ArrowUpRight size={10} /></span></a><a href="#top">System status</a></div><div className="footer-newsletter"><span>STAY IN THE LOOP</span><p>A little signal in your inbox. The occasional product update, never noise.</p><a href="#get-started">Get the Veloce Dispatch <ArrowRight size={13} /></a></div></div>
        <div className="footer-bottom"><span>© 2025 Veloce AI, Inc.</span><div><a href="#top">Privacy</a><a href="#top">Terms</a><a href="#top">Security</a></div><span className="footer-made">Built for forward motion <ArrowUpRight size={12} /></span></div>
      </footer>
    </div>
  )
}

export default App
