import { useState } from 'react'
import { BadgeCheck, CalendarDays, Check, ChevronDown, Clock3, Globe2, MapPin, Menu, MessageCircle, Navigation, Phone, Star, X } from 'lucide-react'
import Booking from './Booking'
import type { Pass } from './Booking'
import SmileGallery from './SmileGallery'
import { address, categories, doctors, faqs, hours, metrics, navigation, phone, phoneHref, reviews, technology, treatments, whatsappHref } from './content'
import type { TreatmentName } from './content'

const asset = import.meta.env.BASE_URL
const directions = 'https://www.google.com/maps/dir/?api=1&destination=M%20Block%20Market%2C%20Greater%20Kailash%20II%2C%20New%20Delhi'

function Brand() {
  return (
    <a className="brand" href="#top" aria-label="Aurelia Dental & Aesthetics home">
      <svg viewBox="0 0 40 40" aria-hidden="true">
        <rect x="1" y="1" width="38" height="38" rx="11" fill="currentColor" />
        <path d="M20 6C21.6 15 25 18.4 34 20 25 21.6 21.6 25 20 34 18.4 25 15 21.6 6 20 15 18.4 18.4 15 20 6Z" fill="var(--logo-detail, white)" />
        <path d="M20 14v12m-6-6h12" stroke="currentColor" strokeWidth="1.25" />
      </svg>
      <span><strong>AURELIA</strong><small>DENTAL &amp; AESTHETICS</small></span>
    </a>
  )
}

function Stars() {
  return <span className="stars" aria-label="5 out of 5 stars">{Array.from({ length: 5 }, (_, index) => <Star key={index} size={14} fill="currentColor" aria-hidden="true" />)}</span>
}

function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  return (
    <>
      <a href="#main" className="skip-link">Skip to content</a>
      <div className="utility">
        <div className="shell utility-inner">
          <span><Clock3 size={14} /> {hours}</span>
          <a href="#clinic"><MapPin size={14} /> {address}</a>
          <a href={phoneHref}><Phone size={13} /> {phone}</a>
        </div>
      </div>
      <header className="site-header">
        <div className="shell header-inner">
          <Brand />
          <nav id="main-navigation" className={menuOpen ? 'primary-nav is-open' : 'primary-nav'} aria-label="Primary navigation">
            {navigation.map(([label, target]) => <a key={target} href={`#${target}`} onClick={() => setMenuOpen(false)}>{label}</a>)}
          </nav>
          <div className="header-actions">
            <a className="btn btn-outline header-whatsapp" target="_blank" rel="noreferrer" href={whatsappHref} aria-label="WhatsApp Us"><MessageCircle size={16} /> <span>WhatsApp Us</span></a>
            <a className="btn btn-primary header-booking" href="#booking"><CalendarDays size={16} /> Book Consultation</a>
            <button type="button" className="menu-button" aria-controls="main-navigation" aria-expanded={menuOpen} aria-label={menuOpen ? 'Close navigation' : 'Open navigation'} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</button>
          </div>
        </div>
      </header>
    </>
  )
}

function Treatments({ onSelect }: { onSelect: (name: TreatmentName) => void }) {
  const [category, setCategory] = useState<(typeof categories)[number]>(categories[0])
  const available = treatments.filter((treatment) => category === 'All Treatments' || treatment.category === category)
  return (
    <section id="treatments" className="treatments section-pad">
      <div className="shell">
        <div className="section-heading">
          <p className="kicker"><span /> Our treatments</p>
          <h2 className="display-heading">Expert care. <em>Clear pricing.</em></h2>
          <p className="section-copy">Explore our dental and aesthetic treatments. See what each visit involves and what it costs to get started.</p>
        </div>
        <div className="filters" role="group" aria-label="Filter treatments">
          {categories.map((item) => <button key={item} type="button" aria-pressed={category === item} onClick={() => setCategory(item)}>{item}</button>)}
        </div>
        <p className="sr-only" role="status">{available.length} treatments shown</p>
        <div className="treatment-grid">
          {available.map(({ name, icon: Icon, duration, detail, price, points }) => (
            <article className="treatment-card" key={name}>
              <div className="treatment-top"><div className="square-icon"><Icon size={24} strokeWidth={1.7} /></div><span><Clock3 size={14} /> {duration}</span></div>
              <h3>{name}</h3>
              <p className="treatment-detail">{detail}</p>
              <ul>{points.map((point) => <li key={point}><Check size={16} /> {point}</li>)}</ul>
              <div className="treatment-bottom"><p>Starts at <strong>₹{price}</strong></p><button className="btn btn-outline" type="button" aria-label={`Select for Consult: ${name}`} onClick={() => onSelect(name)}>Select for Consult</button></div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function Doctors() {
  return (
    <section className="section-pad" id="doctors">
      <div className="shell">
        <div className="section-heading">
          <p className="kicker"><span /> Meet your clinicians</p>
          <h2 className="display-heading">Care from <em>specialists.</em></h2>
          <p className="section-copy">Meet the clinicians who will guide you from the first consultation through follow-up.</p>
        </div>
        <div className="doctors-grid">
          {doctors.map((doctor) => (
            <article className="doctor-card" key={doctor.name}>
              <div className="doctor-photo"><img src={`${asset}images/${doctor.photo}.jpg`} alt={`Illustrative portrait of ${doctor.name}`} width="600" height="800" loading="lazy" /></div>
              <div className="doctor-info">
                <p className="doctor-role">{doctor.speciality}</p><h3>{doctor.name}</h3><p>{doctor.credentials}</p>
                <div className="doctor-meta"><span><Globe2 size={17} /> {doctor.languages}</span><span><CalendarDays size={17} /> {doctor.days}</span></div>
              </div>
            </article>
          ))}
        </div>
        <div className="technology">
          <h3>Technology we use in clinic</h3>
          <div className="technology-grid">
            {technology.map(({ icon: Icon, title, description }) => <article key={title}><Icon size={25} strokeWidth={1.6} /><div><h4>{title}</h4><p>{description}</p></div></article>)}
          </div>
        </div>
      </div>
    </section>
  )
}

function Reviews() {
  return (
    <section className="reviews section-pad" id="reviews">
      <div className="shell">
        <div className="section-heading">
          <p className="kicker"><span /> Patient reviews</p>
          <h2 className="display-heading">In their <em>own words.</em></h2>
          <p className="section-copy">Illustrative patient stories from the Aurelia portfolio demo.</p>
        </div>
        <div className="reviews-grid">
          {reviews.map((review) => (
            <article className="review-card" key={review.name}>
              <Stars />
              <blockquote>“{review.quote}”</blockquote>
              <div className="review-author"><div className="avatar">{review.initials}</div><div><strong>{review.name}</strong><p><BadgeCheck size={15} /> Verified Patient · {review.treatment}</p></div></div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function MapPreview() {
  return (
    <svg className="map-preview" viewBox="0 0 540 174" role="img" aria-label="Illustrative map of M Block Market in Greater Kailash II" preserveAspectRatio="xMidYMid slice">
      <rect width="540" height="174" fill="#e6eeea"/>
      <path d="M6 8h105v47H6zM367 0h152v35H367zM410 104h132v70H410zM61 108h61v57H61z" fill="#d6e8db" />
      <path d="M0 77C136 89 235 42 339 55c69 9 101 34 201 20M152-8c-3 72 1 147 31 191M360-7c-38 63-32 127-16 192M0 133c128-23 211-15 247 4 38 20 117 12 170-18 51-29 76-34 123-27" fill="none" stroke="#fcfdfc" strokeWidth="10"/>
      <path d="M0 77C136 89 235 42 339 55c69 9 101 34 201 20M152-8c-3 72 1 147 31 191M360-7c-38 63-32 127-16 192M0 133c128-23 211-15 247 4 38 20 117 12 170-18 51-29 76-34 123-27" fill="none" stroke="#d4dfdb" strokeWidth="1.2"/>
      <path d="M59 0v174M474 0v174M0 26h540M0 153h540M219 0v174M285 0v174M402 0v174" stroke="#f8fbfa" strokeWidth="3" opacity=".95"/>
      <circle cx="276" cy="83" r="22" fill="#0f766e" opacity=".13"/>
      <path d="M276 43c-11 0-20 9-20 20 0 12.9 20 31 20 31s20-18.1 20-31c0-11-9-20-20-20Z" fill="#0f766e" stroke="#fff" strokeWidth="2"/>
      <circle cx="276" cy="63" r="6" fill="#fff"/>
      <rect x="214" y="105" width="124" height="28" rx="14" fill="#fff"/>
      <text x="276" y="123" textAnchor="middle" fill="#21453f" fontSize="12" fontWeight="700">M Block Market</text>
    </svg>
  )
}

function Clinic() {
  return (
    <section className="section-pad" id="clinic">
      <div className="shell clinic-grid">
        <div>
          <p className="kicker"><span /> Planning your visit</p>
          <h2 className="display-heading">A few things <em>to know.</em></h2>
          <div className="faq-list">
            {faqs.map((faq) => <details name="clinic-faq" key={faq.question}><summary>{faq.question}<ChevronDown size={19} /></summary><p>{faq.answer}</p></details>)}
          </div>
        </div>
        <article className="location-card">
          <MapPreview />
          <div className="location-body">
            <h3>Clinic Location &amp; Hours</h3>
            <p><MapPin size={18} /><span><strong>{address}</strong><br />Near M Block Market, South Delhi</span></p>
            <p><Clock3 size={18} /><span>{hours}<br />Sunday closed</span></p>
            <div className="location-actions"><a className="btn btn-primary" href={directions} target="_blank" rel="noreferrer"><Navigation size={16} /> Get Directions</a><a className="btn btn-outline" href={phoneHref}><Phone size={16} /> Call Reception</a></div>
          </div>
        </article>
      </div>
    </section>
  )
}

function Footer({ onSelect }: { onSelect: (name: TreatmentName) => void }) {
  return (
    <footer className="footer">
      <div className="shell">
        <div className="footer-grid">
          <div><Brand /><p>{address}</p></div>
          <div><h2>Treatments</h2><ul>{treatments.slice(0, 3).map(({ name }) => <li key={name}><button type="button" onClick={() => onSelect(name)}>{name}</button></li>)}</ul></div>
          <div><h2>Visit the clinic</h2><p>{hours}</p><a href={phoneHref}>{phone}</a></div>
          <div><h2>Get in touch</h2><a href={whatsappHref} target="_blank" rel="noreferrer">WhatsApp Us</a><br /><a href="#booking">Book Consultation</a></div>
        </div>
        <div className="footer-bottom"><p>Aurelia Dental &amp; Aesthetics</p><p>Fictional portfolio project. Ratings, reviews, profiles, prices and results are illustrative. Site content is for general information and cannot replace individual medical advice.</p></div>
      </div>
    </footer>
  )
}

export default function App() {
  const [treatment, setTreatment] = useState<TreatmentName>('Invisible Aligners')
  const [pass, setPass] = useState<Pass | null>(null)

  function selectTreatment(name: TreatmentName) {
    setTreatment(name)
    setPass(null)
    requestAnimationFrame(() => {
      document.getElementById('booking')?.scrollIntoView({ block: 'start' })
      document.getElementById('booking-title')?.focus({ preventScroll: true })
    })
  }

  return (
    <div id="top">
      <Header />
      <main id="main">
        <section className="hero" aria-labelledby="hero-title">
          <div className="shell hero-grid">
            <div className="hero-copy">
              <a href="#reviews" className="rating"><Stars /><span><strong>4.9/5</strong> based on 620+ Verified Google Reviews</span></a>
              <p className="kicker hero-kicker"><span /> South Delhi · Dental &amp; facial aesthetics</p>
              <h1 id="hero-title">Modern dentistry &amp; facial aesthetics designed around <em>comfort.</em></h1>
              <p className="hero-description">Pain-free laser dentistry, invisible aligners, and dermatologist-led skin treatments—with transparent treatment plans and zero waiting times.</p>
              <a className="btn hero-button" href="#treatments">Explore Treatments</a>
            </div>
            <Booking treatment={treatment} onTreatment={setTreatment} pass={pass} onPass={setPass} />
          </div>
        </section>
        <div className="trust-band">
          <div className="shell trust-grid">
            {metrics.map(({ icon: Icon, value, label }) => <div className="trust-item" key={label}><div className="trust-icon"><Icon size={24} strokeWidth={1.65} /></div><div><strong>{value}</strong><span>{label}</span></div></div>)}
          </div>
        </div>
        <Treatments onSelect={selectTreatment} />
        <SmileGallery />
        <Doctors />
        <Reviews />
        <Clinic />
      </main>
      <Footer onSelect={selectTreatment} />
      <nav className="mobile-actions" aria-label="Quick clinic actions"><a className="btn btn-outline" href={phoneHref}><Phone size={17} /> Call Clinic</a><a className="btn btn-primary" href="#booking"><CalendarDays size={17} /> Book Visit</a></nav>
    </div>
  )
}
