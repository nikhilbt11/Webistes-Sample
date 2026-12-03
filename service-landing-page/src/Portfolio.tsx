import { useId, useState } from 'react'
import { ArrowUpRight, ChevronRight, CirclePlay, LockKeyhole, ShoppingBag, X } from 'lucide-react'
import { industries, work } from './content'
import { siteConfig } from './config/siteConfig'

type WorkId = (typeof work)[number]['id']
type Industry = (typeof industries)[number]
type PortfolioProps = { onQuote: (industry: Industry) => void }

function Sparkline({ variant = 0 }: { variant?: number }) {
  const gradient = useId()
  const lines = [
    'M0 61 C 26 60 35 42 56 45 S91 58 117 33 149 36 172 25 200 36 245 7',
    'M0 61 C 28 62 42 48 62 48 S98 36 118 40 151 25 170 21 200 30 245 10',
    'M0 61 C 20 61 34 49 62 52 S91 47 117 40 153 49 173 31 217 28 245 5',
  ]
  return (
    <svg className="sparkline" viewBox="0 0 245 70" preserveAspectRatio="none" fill="none" aria-hidden="true">
      <defs><linearGradient id={gradient} x1="0" y1="0" x2="0" y2="70" gradientUnits="userSpaceOnUse"><stop stopColor="currentColor" stopOpacity=".36" /><stop offset="1" stopColor="currentColor" stopOpacity="0" /></linearGradient></defs>
      <path d="M0 19H245M0 37H245M0 55H245" stroke="currentColor" strokeOpacity=".2" strokeDasharray="3 4" />
      <path d={`${lines[variant]} L245 70 H0 Z`} fill={`url(#${gradient})`} />
      <path d={lines[variant]} stroke="currentColor" strokeWidth="2" vectorEffect="non-scaling-stroke" />
    </svg>
  )
}

function Veloce() {
  const [tab, setTab] = useState(0)
  const [annual, setAnnual] = useState(false)
  const tabs = ['Revenue', 'Pipeline', 'Pricing']
  return (
    <div className="mini mini-veloce">
      <div className="mini-nav"><strong><span>◈</span> VELOCE AI</strong><span>Revenue copilot</span></div>
      <div className="mini-tabs" aria-label="Veloce dashboard views" role="group">{tabs.map((item, index) => <button key={item} type="button" aria-pressed={index === tab} onClick={() => setTab(index)}>{item}</button>)}</div>
      <div className="veloce-board">
        {tab === 2 ? (
          <div className="veloce-price">
            <div><small>Pro plan</small><strong>{annual ? '$39' : '$49'} <span>/ mo</span></strong></div>
            <button type="button" aria-pressed={annual} onClick={() => setAnnual(!annual)}>{annual ? 'Billed yearly' : 'Billed monthly'}</button>
          </div>
        ) : (
          <><div className="veloce-metric"><div><small>{tab === 0 ? 'Monthly revenue' : 'Qualified pipeline'}</small><strong>{tab === 0 ? '$84,260' : '$218,500'}</strong></div><span>{tab === 0 ? '+18.4%' : '+23.7%'}</span></div><Sparkline variant={tab} /></>
        )}
      </div>
    </div>
  )
}

function Sol() {
  const [bundle, setBundle] = useState(0)
  const [cart, setCart] = useState<number | null>(null)
  const [showCart, setShowCart] = useState(false)
  const options = [{ name: 'Single', price: '₹1,490' }, { name: 'Duo', price: '₹2,490' }]
  return (
    <div className="mini mini-sol">
      <div className="mini-nav"><strong>SŌL BOTANICS</strong><button type="button" aria-label="Open sample cart" aria-expanded={showCart} onClick={() => setShowCart(!showCart)}><ShoppingBag size={14} /> {cart === null ? '0' : '1'}</button></div>
      <div className="sol-body">
        <div className="product-visual" aria-hidden="true"><div className="bottle"><span>SŌL</span></div><div className="bottle bottle-tall"><span>SŌL</span></div></div>
        <div className="sol-details">
          <h4>Daily Glow Serum</h4>
          <p>{options[bundle].price}</p>
          <div className="mini-tabs" role="group" aria-label="Skincare bundle">{options.map((item, index) => <button type="button" key={item.name} aria-pressed={bundle === index} onClick={() => setBundle(index)}>{item.name}</button>)}</div>
          <button className="mini-primary" type="button" onClick={() => { setCart(bundle); setShowCart(true) }}>Add to bag</button>
        </div>
      </div>
      {showCart && <div className="sol-drawer" aria-label="Sample shopping bag">
        <div><strong>Your bag</strong><button type="button" onClick={() => setShowCart(false)} aria-label="Close sample cart"><X size={15} /></button></div>
        <p>{cart === null ? 'Your bag is empty.' : `Daily Glow Serum · ${options[cart].name}`}</p>
        {cart !== null && <p>{options[cart].price} <button type="button" onClick={() => setCart(null)}>Remove</button></p>}
      </div>}
    </div>
  )
}

function Teeth({ aligned }: { aligned: boolean }) {
  return (
    <svg viewBox="0 0 160 60" aria-hidden="true" preserveAspectRatio="xMidYMid slice">
      <rect width="160" height="60" fill="#ba806d" />
      <path d="M14 30Q45 2 80 13Q110 4 146 30Q112 55 80 55Q45 55 14 30" fill="#8b3c3e" />
      <path d="M22 30Q48 20 80 22Q113 20 138 30Q106 44 80 44Q49 43 22 30" fill="#321c21" />
      {[0, 1, 2, 3, 4, 5, 6, 7].map((tooth) => <rect key={tooth} x={37 + tooth * 10.7} y={aligned ? 25 : 24 + tooth % 3 * 1.6} width="10" height={aligned ? 11 : 9 + (tooth % 3) * 2} rx="2.6" fill={aligned ? '#fff6e6' : '#eee1c8'} transform={aligned ? undefined : `rotate(${tooth % 2 ? -11 : 8} ${42 + tooth * 10.7} 28)`} />)}
    </svg>
  )
}

function Aurelia() {
  const [split, setSplit] = useState(50)
  const [treatment, setTreatment] = useState('Aligners')
  return (
    <div className="mini mini-aurelia">
      <div className="mini-nav"><strong>✧ AURELIA</strong><span>Dental &amp; Aesthetics</span></div>
      <div className="aurelia-body">
        <div><h4>See the difference.</h4><div className="mini-tabs" role="group" aria-label="Sample clinic treatment">{['Aligners', 'Veneers'].map((name) => <button type="button" key={name} aria-pressed={treatment === name} onClick={() => { setTreatment(name); setSplit(50) }}>{name}</button>)}</div><p>{treatment === 'Aligners' ? 'Clear aligners · 6 months' : 'Porcelain veneers · 2 visits'}</p></div>
        <div className="dental-demo">
          <div className="teeth-preview">
            <Teeth aligned />
            <div className="teeth-before" style={{ clipPath: `inset(0 ${100 - split}% 0 0)` }}><Teeth aligned={false} /></div>
            <span style={{ left: `${split}%` }} aria-hidden="true" />
          </div>
          <input type="range" min="0" max="100" value={split} aria-label="Compare before and after" onChange={(event) => setSplit(Number(event.target.value))} />
        </div>
      </div>
    </div>
  )
}

function Apexscale() {
  const [mode, setMode] = useState<'estimate' | 'call'>('estimate')
  const [calls, setCalls] = useState(20)
  const [slot, setSlot] = useState('')
  return (
    <div className="mini mini-apex">
      <div className="mini-nav"><strong>▲ APEXSCALE</strong><span>Growth audit</span></div>
      <div className="apex-body">
        <div className="apex-left"><CirclePlay size={22} /><h4>Predictable pipeline.</h4><button className="mini-primary" type="button" onClick={() => setMode(mode === 'call' ? 'estimate' : 'call')}>{mode === 'call' ? 'ROI estimate' : 'Pick a time'} <ChevronRight size={12} /></button></div>
        <div className="apex-data">
          {mode === 'estimate' ? <><small>Monthly pipeline</small><strong>₹{(calls * 37_500).toLocaleString('en-IN')}</strong><label>{calls} calls per month<input type="range" min="10" max="40" value={calls} onChange={(event) => setCalls(Number(event.target.value))} /></label></> : <><small>Sample call times · IST</small><div className="mini-tabs" role="group" aria-label="Sample call time">{['11:00 AM', '2:30 PM'].map((time) => <button type="button" aria-pressed={slot === time} key={time} onClick={() => setSlot(time)}>{time}</button>)}</div>{slot && <small>Selected {slot}</small>}</>}
        </div>
      </div>
    </div>
  )
}

const previews = { veloce: Veloce, sol: Sol, aurelia: Aurelia, apexscale: Apexscale }

function BrowserPreview({ id, title, url }: { id: WorkId; title: string; url: string }) {
  const Preview = previews[id]
  return <div className="browser-frame" aria-label={`${title} interactive preview`} role="group"><div className="browser-bar"><span className="browser-dots" aria-hidden="true"><i /><i /><i /></span><span className="browser-address"><LockKeyhole size={11} /> {new URL(url).hostname}</span></div><Preview /></div>
}

export default function Portfolio({ onQuote }: PortfolioProps) {
  const [filter, setFilter] = useState<Industry | 'All Industries'>('All Industries')
  const projects = filter === 'All Industries' ? work : work.filter((project) => project.industry === filter)
  return (
    <section className="work section-pad" id="work">
      <div className="shell">
        <div className="section-heading work-heading"><div><p className="kicker"><span /> Live work</p><h2>See the work in action.</h2></div><p>Try the interactions here, then open the full site to explore each conversion flow.</p></div>
        <div className="filters" role="group" aria-label="Filter portfolio by industry">
          {(['All Industries', ...industries] as const).map((name) => <button type="button" aria-pressed={filter === name} key={name} onClick={() => setFilter(name)}>{name}</button>)}
        </div>
        <p className="sr-only" role="status">{projects.length} projects shown</p>
        <div className="work-grid">
          {projects.map(({ id, name, industry, tag, description, highlights }) => (
            <article className="work-card" key={id}>
              <BrowserPreview id={id} title={name} url={siteConfig.demoUrls[id]} />
              <div className="work-body">
                <p className="industry">{tag}</p><h3>{name}</h3><p className="project-copy">{description}</p>
                <ul className="highlight-list">{highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}</ul>
                <div className="work-actions"><a className="button demo-button" href={siteConfig.demoUrls[id]} target="_blank" rel="noreferrer">Launch Live Demo <ArrowUpRight size={16} /></a><button type="button" className="button button-outline" onClick={() => onQuote(industry)}>Build Similar For Me</button></div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}