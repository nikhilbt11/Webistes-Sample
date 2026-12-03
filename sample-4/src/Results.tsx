import { useState } from 'react'
import type { CSSProperties } from 'react'
import { ArrowUpRight, Calculator, TrendingUp } from 'lucide-react'
import { caseStudies, rupees } from './content'

type SliderProps = {
  id: string
  label: string
  min: number
  max: number
  step: number
  value: number
  onChange: (value: number) => void
  format: (value: number) => string
}

function Slider({ id, label, min, max, step, value, onChange, format }: SliderProps) {
  const style = { '--progress': `${(value - min) / (max - min) * 100}%` } as CSSProperties
  return (
    <div className="roi-field">
      <div className="roi-field-top"><label htmlFor={id}>{label}</label><output htmlFor={id}>{format(value)}</output></div>
      <input className="roi-range" id={id} type="range" min={min} max={max} step={step} value={value} style={style}
        onChange={(event) => onChange(Number(event.target.value))} aria-valuetext={format(value)} />
      <div className="roi-field-scale" aria-hidden="true"><span>{format(min)}</span><span>{format(max)}</span></div>
    </div>
  )
}

export default function Results() {
  const [ticket, setTicket] = useState(150_000)
  const [calls, setCalls] = useState(20)
  const projected = calls * .25 * ticket

  return (
    <section className="proof section-pad" id="results">
      <div className="shell">
        <div className="section-heading">
          <p className="eyebrow"><span /> Client results</p>
          <h2>What a repeatable pipeline can do.</h2>
          <p>Three illustrative engagements across agencies, consulting and SaaS.</p>
        </div>
        <div className="case-grid">
          {caseStudies.map(({ company, type, mark: Mark, metric, result, badge, notes }) => (
            <article className="case-card" key={company}>
              <div className="case-top"><span className="case-icon"><Mark size={19} /></span><div><h3>{company}</h3><p>{type}</p></div></div>
              <div className="case-number">{metric}</div>
              <p className="case-result">{result}</p>
              <p className="case-notes">{notes}</p>
              <div className="case-badge"><ArrowUpRight size={15} /> {badge}</div>
            </article>
          ))}
        </div>
        <div className="roi">
          <div className="roi-controls">
            <div className="roi-heading"><span className="case-icon"><Calculator size={19} /></span><div><h3>Pipeline &amp; ROI Simulator</h3><p>Adjust your deal size and monthly sales calls.</p></div></div>
            <Slider id="client-ticket" label="Average client ticket size" min={50_000} max={500_000} step={5_000} value={ticket} onChange={setTicket} format={rupees} />
            <Slider id="monthly-calls" label="Target monthly calls" min={10} max={40} step={1} value={calls} onChange={setCalls} format={(value) => `${value} calls`} />
          </div>
          <div className="roi-output">
            <TrendingUp size={25} />
            <p>Projected Monthly Revenue Added</p>
            <output htmlFor="client-ticket monthly-calls" aria-live="polite">{rupees(projected)}</output>
            <small>Calls × 25% assumed close rate × average ticket. This estimate excludes costs.</small>
          </div>
        </div>
      </div>
    </section>
  )
}