import { useState } from 'react'
import { ChevronsLeftRight } from 'lucide-react'
import { cases } from './content'

export default function SmileGallery() {
  const [caseIndex, setCaseIndex] = useState(0)
  const [split, setSplit] = useState(50)
  const active = cases[caseIndex]

  return (
    <section className="gallery section-pad" id="gallery">
      <div className="shell gallery-grid">
        <div>
          <p className="kicker"><span /> Smile gallery</p>
          <h2 className="display-heading">See the <em>difference.</em></h2>
          <p className="section-copy">Explore three ways we plan for natural-looking changes. Drag the slider to compare each example.</p>
          <div className="case-controls" role="group" aria-label="Choose a treatment comparison">
            {cases.map((item, index) => (
              <button type="button" key={item.title} aria-pressed={index === caseIndex} onClick={() => { setCaseIndex(index); setSplit(50) }}>
                <span>{item.title}</span><small>{item.time}</small>
              </button>
            ))}
          </div>
          <p className="gallery-note">Illustrative simulations. Individual results vary.</p>
        </div>
        <figure className="comparison">
          <div className="comparison-stage">
            <img src={`${import.meta.env.BASE_URL}images/case-${caseIndex + 1}-after.jpg`} alt={active.after} width="768" height="341" loading="lazy" />
            <img className="comparison-before" style={{ clipPath: `inset(0 ${100 - split}% 0 0)` }} src={`${import.meta.env.BASE_URL}images/case-${caseIndex + 1}-before.jpg`} alt={active.before} width="768" height="341" loading="lazy" />
            <span className="photo-label before">Before</span><span className="photo-label after">After</span>
            <div className="comparison-divider" style={{ left: `${split}%` }} aria-hidden="true"><span><ChevronsLeftRight size={21} /></span></div>
            <input type="range" min="0" max="100" value={split} onChange={(event) => setSplit(Number(event.target.value))} aria-label="Reveal more or less of the before photo" aria-valuetext={`${split}% before image visible`} />
          </div>
          <figcaption>{active.description}</figcaption>
        </figure>
      </div>
    </section>
  )
}