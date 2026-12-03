import { useState } from 'react'
import { Check, Clock3, MessageCircle } from 'lucide-react'
import { siteConfig, whatsappLink } from './config/siteConfig'
import { packages } from './content'

export default function Pricing({ onQuote }: { onQuote: (name: string) => void }) {
  const [currency, setCurrency] = useState<'inr' | 'usd'>('inr')
  return (
    <section className="pricing section-pad" id="pricing">
      <div className="shell">
        <div className="section-heading centered"><p className="kicker"><span /> Pricing</p><h2>Know what it costs upfront.</h2><p>Fixed-price frontend packages with the scope and revision rounds spelled out.</p></div>
        <div className="currency" role="group" aria-label="Pricing currency">
          <button type="button" aria-pressed={currency === 'inr'} onClick={() => setCurrency('inr')}>INR (₹)</button>
          <button type="button" aria-pressed={currency === 'usd'} onClick={() => setCurrency('usd')}>USD ($)</button>
        </div>
        <div className="pricing-grid">
          {packages.map((tier) => (
            <article className={'popular' in tier ? 'price-card featured' : 'price-card'} key={tier.id}>
              {'popular' in tier && <p className="popular">Most Popular</p>}
              <h3>{tier.name}</h3><p className="price-intro">{tier.intro}</p>
              <p className="price" aria-live="polite">{tier[currency]}</p>
              <p className="delivery"><Clock3 size={15} /> {tier.delivery}</p>
              <ul>{tier.features.map((feature) => <li key={feature}><Check size={17} /> {feature}</li>)}</ul>
              <div className="price-actions">
                <a className={'popular' in tier ? 'button button-primary' : 'button button-outline'} href={whatsappLink(`Hi ${siteConfig.name}, I’m interested in the ${tier.name} package (${tier[currency]}). Can we discuss the scope?`)} target="_blank" rel="noreferrer"><MessageCircle size={16} /> Order via WhatsApp</a>
                <button type="button" className="button callback-button" onClick={() => onQuote(tier.name)}>Request Callback</button>
              </div>
            </article>
          ))}
        </div>
        <p className="pricing-note">Frontend only. Backend systems, paid integrations, hosting upgrades, and domain fees are scoped separately.</p>
      </div>
    </section>
  )
}