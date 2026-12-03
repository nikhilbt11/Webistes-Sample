import { useEffect, useRef, useState, type FormEvent } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowDown, ArrowRight, Check, ChevronDown,
  CircleCheck, FlaskConical, Leaf, LockKeyhole, Menu, Minus, Plus, ShieldCheck,
  ShoppingBag, Sparkles, Star, Truck, X,
} from 'lucide-react'
import './App.css'

const bundles = [
  { name: 'Single Bottle', detail: '30 ml · one month', price: 1299, quantity: 1 },
  { name: '2-Bottle Glow Duo', detail: '60 ml · two months', price: 2129, quantity: 2, badge: 'MOST POPULAR', saving: 'Save 18%' },
  { name: '3-Bottle Complete Ritual', detail: '90 ml · three months', price: 2919, quantity: 3, saving: 'Save 25%' },
]

const ingredients = [
  { name: 'Kashmiri Saffron', label: 'Kashmiri Saffron Extract', percentage: '0.5%', benefit: 'A naturally antioxidant-rich extract that helps skin look more even, rested, and luminous.', metric: '2× brighter-looking skin in 14 days', color: '#b67c44', icon: '✳' },
  { name: 'Multi-Peptides', label: '5% Multi-Peptide Complex', percentage: '5%', benefit: 'A thoughtful blend of peptides supports a firmer, bouncier look without the heavy feel.', metric: '92% felt their skin looked more supple', color: '#a58170', icon: '⌁' },
  { name: 'Ceramide NP', label: 'Ceramide NP + Squalane', percentage: '2%', benefit: 'Skin-identical ceramides and lightweight squalane replenish moisture and support a healthy-looking barrier.', metric: '72-hour moisture, clinically measured', color: '#789078', icon: '◌' },
  { name: 'Niacinamide', label: 'Niacinamide 4%', percentage: '4%', benefit: 'A gentle, balanced concentration helps refine the look of pores and calm the appearance of redness.', metric: '94% saw calmer-looking redness', color: '#c18e55', icon: '✧' },
]

const reviews = [
  { name: 'Aanya M.', location: 'Mumbai', skin: 'Sensitive Skin', time: 'Verified buyer · 3 weeks ago', title: 'The first serum that feels like nothing.', body: 'My skin gets reactive so easily, but this has been incredibly gentle. The redness around my cheeks looks calmer and my skin finally feels comfortable.', initials: 'AM' },
  { name: 'Ishita R.', location: 'Bengaluru', skin: 'Dry Skin', time: 'Verified buyer · 1 month ago', title: 'That healthy, rested glow.', body: 'I use two drops morning and night. It layers beautifully under moisturiser and my skin feels hydrated well into the afternoon. The saffron scent is so subtle.', initials: 'IR' },
  { name: 'Meera K.', location: 'Delhi', skin: 'Oily / Combination', time: 'Verified buyer · 2 weeks ago', title: 'Hydration without the heaviness.', body: 'I was worried a barrier serum would feel greasy, but this sinks in so quickly. My T-zone still feels balanced and my dry patches have disappeared.', initials: 'MK' },
  { name: 'Rhea S.', location: 'Pune', skin: 'Sensitive Skin', time: 'Verified buyer · 6 days ago', title: 'My skin feels like itself again.', body: 'After overdoing actives, this was exactly the reset I needed. No stinging, no fragrance, just soft and calm skin. Already ordered the duo.', initials: 'RS' },
]

const faqs = [
  { question: 'How long does shipping take?', answer: 'Every order ships free across India over ₹999. Express orders are packed with care and usually arrive in 2–5 business days. You’ll receive a tracking link as soon as your parcel is on its way.' },
  { question: 'Is it suitable for sensitive skin?', answer: 'Lumina is fragrance-free, dermatologist tested, and made for all skin types. If your skin is especially reactive, we recommend a patch test on your inner arm or behind your ear before your first use.' },
  { question: 'How do I layer it in my routine?', answer: 'After cleansing, apply 2–3 drops to slightly damp skin, morning and evening. Follow with moisturiser; in the morning, finish with SPF. It pairs well with your existing routine.' },
  { question: 'What is the empty-bottle guarantee?', answer: 'Use your bottle to the very last drop. If you haven’t noticed a difference by the time it’s empty, contact us within 30 days of finishing it and we’ll make it right. Your first bottle is on us.' },
]

type GalleryView = 'bottle' | 'texture' | 'clinical'

function Bottle({ small = false }: { small?: boolean }) {
  return (
    <div className={`bottle ${small ? 'bottle-small' : ''}`} aria-label="Amber Lumina Peptide & Saffron Barrier Serum bottle">
      <div className="bottle-dropper"><span /></div>
      <div className="bottle-neck" />
      <div className="bottle-glass">
        <div className="bottle-shine" />
        <div className="bottle-label">
          <span className="bottle-brand">SŌL BOTANICS</span>
          <i />
          <strong>LUMINA</strong>
          <span>PEPTIDE + SAFFRON</span>
          <span>BARRIER SERUM</span>
          <i />
          <small>30 ml / 1.0 fl oz</small>
        </div>
      </div>
    </div>
  )
}

function App() {
  const [selectedBundle, setSelectedBundle] = useState(1)
  const [subscribe, setSubscribe] = useState(false)
  const [gallery, setGallery] = useState<GalleryView>('bottle')
  const [activeIngredient, setActiveIngredient] = useState(0)
  const [reviewFilter, setReviewFilter] = useState('All Reviews')
  const [openFaq, setOpenFaq] = useState<number | null>(null)
  const [cartOpen, setCartOpen] = useState(false)
  const [cartQuantity, setCartQuantity] = useState(0)
  const [checkoutMessage, setCheckoutMessage] = useState(false)
  const [newsletterMessage, setNewsletterMessage] = useState('')
  const [mobileMenu, setMobileMenu] = useState(false)
  const [showMobileCta, setShowMobileCta] = useState(false)
  const heroRef = useRef<HTMLElement>(null)
  const chosen = bundles[selectedBundle]
  const price = subscribe ? Math.round(chosen.price * 0.9) : chosen.price
  const lineTotal = price * cartQuantity
  const shippingRemaining = Math.max(0, 999 - lineTotal)
  const filteredReviews = reviewFilter === 'All Reviews' ? reviews : reviews.filter((review) => review.skin === reviewFilter)

  useEffect(() => {
    const hero = heroRef.current
    if (!hero) return
    const observer = new IntersectionObserver(([entry]) => setShowMobileCta(!entry.isIntersecting), { threshold: 0.05 })
    observer.observe(hero)
    return () => observer.disconnect()
  }, [])

  const addToBag = () => {
    setCartQuantity((quantity) => quantity + 1)
    setCheckoutMessage(false)
    setCartOpen(true)
  }

  const subscribeNewsletter = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setNewsletterMessage('You’re on the list. A little glow is headed your way.')
    event.currentTarget.reset()
  }

  return (
    <div id="top" className="site-shell">
      <div className="announcement">A little more glow, on us — free express shipping over ₹999 <span>·</span> 30-day empty-bottle guarantee</div>
      <header className="site-header">
        <button
          className="menu-toggle icon-button"
          type="button"
          aria-label={mobileMenu ? 'Close menu' : 'Open menu'}
          aria-expanded={mobileMenu}
          aria-controls="main-navigation"
          onClick={() => setMobileMenu((open) => !open)}
        >
          {mobileMenu ? <X size={20} /> : <Menu size={20} />}
        </button>
        <a className="wordmark" href="#top" aria-label="Sōl Botanics home">SŌL <span>BOTANICS</span></a>
        <nav id="main-navigation" className={`main-nav ${mobileMenu ? 'nav-open' : ''}`} aria-label="Main navigation">
          <a onClick={() => setMobileMenu(false)} href="#benefits">Benefits</a>
          <a onClick={() => setMobileMenu(false)} href="#ingredients">Ingredients</a>
          <a onClick={() => setMobileMenu(false)} href="#clinical-results">Clinical Results</a>
          <a onClick={() => setMobileMenu(false)} href="#reviews">Reviews</a>
        </nav>
        <button className="bag-trigger" type="button" onClick={() => setCartOpen(true)} aria-label={`Open bag, ${cartQuantity} items`}><ShoppingBag size={17} strokeWidth={1.6} /><span>Bag</span><span className="bag-count">{cartQuantity}</span></button>
      </header>

      <main>
        <section className="hero section-wrap" ref={heroRef}>
          <div className="hero-gallery">
            <div className={`hero-art art-${gallery}`}>
              <div className="art-grain" />
              {gallery === 'bottle' && <>
                <span className="art-caption art-caption-top">BOTANICALS, MEET BREAKTHROUGH</span>
                <div className="art-sun" /><div className="art-leaf leaf-one" /><div className="art-leaf leaf-two" />
                <div className="hero-product"><Bottle /></div>
                <span className="art-caption art-caption-bottom">A LITTLE RITUAL. A LOT OF RESILIENCE.</span>
              </>}
              {gallery === 'texture' && <div className="texture-scene"><span className="texture-label">A silk-soft finish</span><div className="serum-drop" /><div className="serum-smear" /><span className="texture-note">Lightweight. Never sticky.</span></div>}
              {gallery === 'clinical' && <div className="clinical-visual"><span className="clinical-tag">IN A 14-DAY USER STUDY</span><strong>94<span>%</span></strong><p>saw calmer-looking redness in just 7 days</p><div className="clinical-divider" /><div className="mini-metric"><span>Barrier hydration</span><b>+38%</b></div><div className="metric-track"><i /></div><small>Instrumentally measured · 32 participants</small></div>}
              <div className="review-float"><span className="review-stars">★★★★★</span><span><b>4.9</b> <i>·</i> 1,840+ verified reviews</span></div>
            </div>
            <div className="gallery-controls" role="tablist" aria-label="Product gallery">
              {([{ id: 'bottle', title: 'Bottle studio view', short: 'The bottle' }, { id: 'texture', title: 'Serum texture', short: 'The texture' }, { id: 'clinical', title: 'Clinical results card', short: 'The results' }] as const).map((item) => <button key={item.id} type="button" role="tab" aria-selected={gallery === item.id} onClick={() => setGallery(item.id)} className={`gallery-thumb ${gallery === item.id ? 'thumb-active' : ''}`}><span className={`thumb-art thumb-${item.id}`}>{item.id === 'bottle' ? <Bottle small /> : item.id === 'texture' ? <i /> : <b>94%</b>}</span><span>{item.short}</span></button>)}
              <span className="gallery-count">0{gallery === 'bottle' ? 1 : gallery === 'texture' ? 2 : 3} / 03</span>
            </div>
          </div>

          <div className="buy-box">
            <div className="product-eyebrow"><span className="eyebrow-line" /> BARRIER REPAIR <span>·</span> ALL SKIN TYPES</div>
            <h1>Restore your skin barrier in 14 days—<em>without heavy oils.</em></h1>
            <p className="hero-description">A featherlight daily serum that brings botanical wisdom and skin science together—for calm, cushioned, beautifully resilient skin.</p>
            <div className="hero-stars"><span>★★★★★</span> 4.9 <i>(1,840+ verified reviews)</i></div>
            <ul className="benefit-list">
              <li><CircleCheck size={17} /> 72-hour hydration, without the weight</li>
              <li><CircleCheck size={17} /> Clinically shown to calm visible redness</li>
              <li><CircleCheck size={17} /> Fragrance-free, sensitive-skin friendly</li>
            </ul>
            <div className="buy-rule" />
            <div className="selection-heading"><span>CHOOSE YOUR RITUAL</span><span>30 ml / bottle</span></div>
            <div className="bundle-options">
              {bundles.map((bundle, index) => <button key={bundle.name} className={`bundle-option ${selectedBundle === index ? 'bundle-selected' : ''}`} type="button" aria-pressed={selectedBundle === index} onClick={() => setSelectedBundle(index)}>
                <span className="radio-dot">{selectedBundle === index && <i />}</span><span className="bundle-copy"><strong>{bundle.name}{bundle.badge && <small className="popular-badge">{bundle.badge}</small>}</strong><small>{bundle.detail}</small></span><span className="bundle-price"><strong>₹{bundle.price.toLocaleString('en-IN')}</strong>{bundle.saving && <small>{bundle.saving}</small>}</span>
              </button>)}
            </div>
            <div className="purchase-toggle">
              <button type="button" className={!subscribe ? 'purchase-active' : ''} onClick={() => setSubscribe(false)} aria-pressed={!subscribe}><span className="purchase-radio" />One-time</button>
              <button type="button" className={subscribe ? 'purchase-active' : ''} onClick={() => setSubscribe(true)} aria-pressed={subscribe}><span className="purchase-radio" />Subscribe & save <b>10% off</b><small> · Deliver every 30 days</small></button>
            </div>
            <div className="cta-wrap"><button type="button" className="primary-cta" onClick={addToBag}>Add to bag <span>— ₹{price.toLocaleString('en-IN')}</span><ArrowRight size={17} /></button><div className="cta-assurance"><span><Truck size={14} /> Free shipping over ₹999</span><span><LockKeyhole size={13} /> Secure checkout</span></div></div>
            <div className="guarantee-note"><ShieldCheck size={16} /><span><b>Try it to the last drop.</b> Our 30-day empty-bottle guarantee is on us.</span></div>
          </div>
        </section>

        <section className="press-strip" aria-label="As featured in"><span className="press-caption">A LITTLE PRESS LOVE</span><div><span className="press-vogue">VOGUE <i>INDIA</i></span><span className="press-elle">ELLE</span><span className="press-harp">HARPER’S<br />BAZAAR</span><span className="press-grazia">GRAZIA</span><span className="press-femina">FEMINA</span></div></section>

        <section className="benefits-section section-pad" id="benefits">
          <div className="section-intro"><div><span className="eyebrow">GOOD SKIN, GENTLY</span><h2>Less fixing.<br /><em>More feeling good.</em></h2></div><p>Skincare that knows when to do more—and when to let your skin do its thing. Meet your new everyday kind of care.</p></div>
          <div className="benefit-cards">
            <article><span className="benefit-icon"><Sparkles size={21} /></span><span className="card-index">01 — HYDRATION</span><h3>72-hour hydration lock</h3><p>Skin-quenching ceramides and plant-derived squalane help keep your glow right where it belongs.</p><span className="card-foot"><Check size={14} /> Clinically measured hydration</span></article>
            <article><span className="benefit-icon"><Leaf size={21} /></span><span className="card-index">02 — GENTLE BY NATURE</span><h3>Nothing your skin doesn’t need</h3><p>No synthetic fragrance. No silicones. No pore-cloggers. Just a clean formula that plays well with your routine.</p><span className="card-foot"><Check size={14} /> Non-comedogenic · pH balanced</span></article>
            <article><span className="benefit-icon"><FlaskConical size={21} /></span><span className="card-index">03 — MADE WITH CARE</span><h3>Dermatologist tested</h3><p>Thoughtfully tested on real skin, with the sensitive-skinned among us in mind. Never tested on animals.</p><span className="card-foot"><Check size={14} /> Vegan · dermatologist tested</span></article>
          </div>
        </section>

        <section className="ingredients-section section-pad" id="ingredients">
          <div className="ingredient-heading"><span className="eyebrow">THE GOOD STUFF, MADE CLEAR</span><h2>Nature, with<br /><em>a little science.</em></h2><p>Four thoughtful actives. One very happy skin barrier.</p></div>
          <div className="ingredient-explorer">
            <div className="ingredient-tabs" role="tablist" aria-label="Explore ingredients">{ingredients.map((item, index) => <button key={item.label} type="button" role="tab" aria-selected={activeIngredient === index} className={activeIngredient === index ? 'ingredient-active' : ''} onClick={() => setActiveIngredient(index)}><span className="ingredient-tab-icon" style={{ '--ingredient-color': item.color } as React.CSSProperties}>{item.icon}</span><span>{item.name}</span><ArrowRight size={15} /></button>)}</div>
            <AnimatePresence mode="wait"><motion.article key={activeIngredient} className="ingredient-detail" initial={{ opacity: 0, x: 12 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -12 }} transition={{ duration: 0.22 }}>
              <div className="ingredient-detail-top"><span className="ingredient-number">0{activeIngredient + 1} / 04</span><span className="ingredient-ornament" style={{ color: ingredients[activeIngredient].color }}>{ingredients[activeIngredient].icon}</span></div>
              <span className="ingredient-eyebrow">MEET YOUR SKIN’S NEW BEST FRIEND</span><h3>{ingredients[activeIngredient].label}</h3><div className="ingredient-concentration"><strong>{ingredients[activeIngredient].percentage}</strong><span>in every drop</span></div><p>{ingredients[activeIngredient].benefit}</p><div className="ingredient-metric"><Check size={15} /><span>{ingredients[activeIngredient].metric}</span></div>
            </motion.article></AnimatePresence>
          </div>
        </section>

        <section className="results-section section-pad" id="clinical-results">
          <div className="results-head"><span className="eyebrow">THE PROOF IS IN THE GLOW</span><h2>Fourteen days.<br /><em>A softer kind of strong.</em></h2><p>Real people, real skin, real results. Here’s what happened when 32 people made Lumina part of their daily ritual.</p></div>
          <div className="stat-grid"><article><strong>94<span>%</span></strong><p>saw calmer-looking redness in 7 days</p><small>SELF-REPORTED · DAY 7</small></article><article><strong>91<span>%</span></strong><p>said their skin felt more hydrated</p><small>SELF-REPORTED · DAY 14</small></article><article><strong>0<span>%</span></strong><p>synthetic fragrance, silicones, or fuss</p><small>ALWAYS · OUR PROMISE</small></article></div>
          <div className="timeline"><div className="timeline-line" /><article><span className="timeline-day">DAY 01</span><span className="timeline-icon"><Sparkles size={20} /></span><h3>Instant calm</h3><p>A silky first layer of comfort. No tightness, no sticky finish—just a little exhale for your skin.</p></article><article><span className="timeline-day">DAY 07</span><span className="timeline-icon"><Leaf size={20} /></span><h3>Visible bounce</h3><p>Skin feels softer and looks more even, with that rested-after-a-good-night kind of glow.</p></article><article><span className="timeline-day">DAY 14</span><span className="timeline-icon"><Star size={20} /></span><h3>Glass-skin resilience</h3><p>Your skin, only more at ease: comfortably hydrated, more resilient, and beautifully itself.</p></article></div>
          <p className="study-disclaimer">*Based on a 14-day consumer perception study with 32 participants. Individual results may vary.</p>
        </section>

        <section className="reviews-section section-pad" id="reviews">
          <div className="reviews-top"><div><span className="eyebrow">REAL PEOPLE. REAL ROUTINES.</span><h2>A little love<br /><em>from your skin’s people.</em></h2></div><div className="rating-summary"><div className="rating-score">4.9 <span>★★★★★</span></div><p>From 1,840+ verified reviews</p><div className="rating-bars"><span>5 <i><b style={{ width: '91%' }} /></i> 91%</span><span>4 <i><b style={{ width: '7%' }} /></i> 7%</span><span>3 <i><b style={{ width: '2%' }} /></i> 2%</span></div></div></div>
          <div className="review-filters" role="group" aria-label="Filter reviews">{['All Reviews', 'Dry Skin', 'Sensitive Skin', 'Oily / Combination'].map((filter) => <button key={filter} type="button" className={reviewFilter === filter ? 'filter-active' : ''} onClick={() => setReviewFilter(filter)} aria-pressed={reviewFilter === filter}>{filter}</button>)}</div>
          <div className="review-grid"><AnimatePresence>{filteredReviews.map((review) => <motion.article key={review.name} className="review-card" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.2 }}><div className="review-card-stars">★★★★★ <span>VERIFIED PURCHASE</span></div><h3>“{review.title}”</h3><p>{review.body}</p><div className="review-author"><span className="author-avatar">{review.initials}</span><span><b>{review.name}</b><small>{review.location} · {review.skin}</small></span><span className="review-date">{review.time.split('·')[1]}</span></div></motion.article>)}</AnimatePresence></div>
        </section>

        <section className="faq-section section-pad" id="faq"><div className="faq-heading"><span className="eyebrow">A FEW THINGS YOU MIGHT BE WONDERING</span><h2>Good questions.<br /><em>Honest answers.</em></h2><a href="mailto:hello@solbotanics.in">Still curious? Talk to a real human <ArrowRight size={15} /></a></div><div className="faq-list">{faqs.map((faq, index) => <article key={faq.question} className={`faq-item ${openFaq === index ? 'faq-open' : ''}`}><button type="button" onClick={() => setOpenFaq(openFaq === index ? null : index)} aria-expanded={openFaq === index}><span><small>0{index + 1}</small>{faq.question}</span><ChevronDown size={18} /></button><AnimatePresence initial={false}>{openFaq === index && <motion.div className="faq-answer" initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.25 }}><p>{faq.answer}</p></motion.div>}</AnimatePresence></article>)}</div></section>

        <section className="closing-cta"><div className="closing-art"><div className="closing-glow" /><Bottle /></div><div className="closing-copy"><span className="eyebrow">A SMALL STEP TOWARD HAPPY SKIN</span><h2>Come back to<br /><em>your own glow.</em></h2><p>One gentle daily ritual. A whole lot more comfortable in your skin.</p><button className="primary-cta closing-button" onClick={() => { document.getElementById('top')?.scrollIntoView({ behavior: 'smooth' }) }}>Meet your new serum <ArrowRight size={16} /></button><span className="closing-note">30-day empty-bottle guarantee · always</span></div></section>
      </main>

      <footer className="site-footer"><div className="footer-top"><div className="footer-brand"><a className="wordmark footer-wordmark" href="#top">SŌL <span>BOTANICS</span></a><p>Considered care for the skin you’re in.</p><span className="footer-social">MADE WITH CARE IN INDIA <i>·</i> VEGAN <i>·</i> NEVER TESTED ON ANIMALS</span></div><div className="newsletter"><span className="eyebrow">A LITTLE NOTE FROM US</span><h3>Good skin days, in your inbox.</h3><form onSubmit={subscribeNewsletter}><label className="sr-only" htmlFor="newsletter-email">Your email address</label><input id="newsletter-email" name="email" type="email" placeholder="Your email address" required /><button type="submit" aria-label="Sign up for newsletter"><ArrowRight size={17} /></button></form>{newsletterMessage ? <p className="newsletter-feedback" role="status">{newsletterMessage}</p> : <p>Thoughtful skincare notes, first dibs, and 10% off your first ritual.</p>}</div></div><div className="footer-bottom"><span>© 2026 Sōl Botanics. Made with intention.</span><div><a href="#faq">Shipping & returns</a><a href="#faq">Privacy</a><a href="#faq">Terms</a></div><a className="back-top" href="#top">BACK TO THE TOP <ArrowDown size={13} /></a></div></footer>

      <AnimatePresence>{showMobileCta && <motion.div className="mobile-sticky-cta" initial={{ y: 100 }} animate={{ y: 0 }} exit={{ y: 100 }} transition={{ duration: 0.25 }}><div><strong>Lumina Barrier Serum</strong><span>₹{price.toLocaleString('en-IN')}</span></div><button type="button" onClick={addToBag}>Add to bag <ArrowRight size={15} /></button></motion.div>}</AnimatePresence>

      <AnimatePresence>{cartOpen && <><motion.button className="drawer-backdrop" type="button" aria-label="Close cart" onClick={() => setCartOpen(false)} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} /><motion.aside className="cart-drawer" role="dialog" aria-modal="true" aria-labelledby="cart-title" initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }} transition={{ type: 'tween', duration: 0.32 }}><div className="drawer-head"><div><span className="eyebrow">YOUR LITTLE RITUAL</span><h2 id="cart-title">Your bag <span>({cartQuantity})</span></h2></div><button type="button" className="icon-button" aria-label="Close bag" onClick={() => setCartOpen(false)}><X size={20} /></button></div>{cartQuantity > 0 ? <><div className="shipping-progress"><div className="shipping-copy"><span>{shippingRemaining === 0 ? 'You’ve unlocked free express shipping!' : `You’re ₹${shippingRemaining.toLocaleString('en-IN')} away from free express shipping`}</span><Truck size={15} /></div><div className="progress-track"><i style={{ width: `${Math.min(100, lineTotal / 999 * 100)}%` }} /></div></div><div className="cart-line"><div className="cart-product-art"><Bottle small /></div><div className="cart-product-info"><span className="eyebrow">SŌL BOTANICS</span><h3>Lumina Peptide & Saffron Barrier Serum</h3><p>{chosen.name} · {chosen.quantity * 30} ml{subscribe ? ' · Every 30 days' : ''}</p><div className="quantity-control"><button type="button" aria-label="Decrease quantity" onClick={() => { setCartQuantity((quantity) => Math.max(0, quantity - 1)); setCheckoutMessage(false) }}><Minus size={13} /></button><span>{cartQuantity}</span><button type="button" aria-label="Increase quantity" onClick={() => { setCartQuantity((quantity) => quantity + 1); setCheckoutMessage(false) }}><Plus size={13} /></button></div></div><strong className="cart-price">₹{lineTotal.toLocaleString('en-IN')}</strong></div><div className="cart-perks"><span><Check size={14} /> 30-day empty-bottle guarantee</span><span><Check size={14} /> Made with care in India</span></div><div className="drawer-bottom"><div className="subtotal-row"><span>Subtotal</span><strong>₹{lineTotal.toLocaleString('en-IN')}</strong></div><p>Shipping and taxes calculated at checkout.</p><button className="primary-cta checkout-button" type="button" onClick={() => setCheckoutMessage(true)}>Continue to checkout <ArrowRight size={16} /></button>{checkoutMessage ? <p className="checkout-feedback" role="status">Thanks for the love! Checkout is a demo in this portfolio store.</p> : <span className="checkout-secure"><LockKeyhole size={13} /> Secure checkout · UPI, cards & more</span>}</div></> : <div className="empty-cart"><div className="empty-bag-icon"><ShoppingBag size={22} /></div><h3>Your bag is taking a breather.</h3><p>Your next good-skin day is one serum away.</p><button type="button" className="primary-cta" onClick={() => { setCartOpen(false); document.getElementById('top')?.scrollIntoView({ behavior: 'smooth' }) }}>Discover Lumina <ArrowRight size={16} /></button></div>}</motion.aside></>}</AnimatePresence>
    </div>
  )
}

export default App
