import { useRef, useState } from 'react'
import type { FormEvent } from 'react'
import { ArrowLeft, ArrowRight, CalendarCheck2, CalendarDays, Check, Clock3, Download, Link2, LockKeyhole, Video } from 'lucide-react'

const times = [
  { label: '11:00 AM IST', hours: 11, minutes: 0 },
  { label: '2:30 PM IST', hours: 14, minutes: 30 },
  { label: '5:00 PM IST', hours: 17, minutes: 0 },
  { label: '7:30 PM IST', hours: 19, minutes: 30 },
] as const

const revenueOptions = ['Under ₹5L/mo', '₹5L – ₹15L/mo', '₹15L+/mo'] as const
const indiaDateFormat = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Kolkata', year: 'numeric', month: 'numeric', day: 'numeric' })
const dayShort = new Intl.DateTimeFormat('en-IN', { timeZone: 'UTC', weekday: 'short' })
const monthShort = new Intl.DateTimeFormat('en-IN', { timeZone: 'UTC', month: 'short' })
const fullDate = new Intl.DateTimeFormat('en-IN', { timeZone: 'UTC', weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })

function nextBusinessDays() {
  const dateParts = Object.fromEntries(indiaDateFormat.formatToParts().map(({ type, value }) => [type, Number(value)]))
  const date = new Date(Date.UTC(dateParts.year, dateParts.month - 1, dateParts.day))
  const dates: Date[] = []

  while (dates.length < 5) {
    date.setUTCDate(date.getUTCDate() + 1)
    if (date.getUTCDay() !== 0 && date.getUTCDay() !== 6) dates.push(new Date(date))
  }

  return dates
}

type Slot = (typeof times)[number]
type Appointment = { date: Date; slot: Slot; name: string; id: string }

function downloadInvite({ date, slot, id }: Appointment) {
  const start = date.getTime() + (slot.hours * 60 + slot.minutes - 330) * 60_000
  const calendarTime = (time: number) => new Date(time).toISOString().replace(/[-:]/g, '').replace(/\.\d+Z$/, 'Z')
  const calendar = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//ApexScale Partners//Portfolio Demo//EN',
    'BEGIN:VEVENT',
    `UID:${id}@apexscale.invalid`,
    `DTSTAMP:${calendarTime(Date.now())}`,
    `DTSTART:${calendarTime(start)}`,
    `DTEND:${calendarTime(start + 30 * 60_000)}`,
    'SUMMARY:ApexScale Strategy Call (Demo)',
    'DESCRIPTION:Portfolio demonstration. No meeting has been reserved.',
    'TRANSP:TRANSPARENT',
    'CLASS:PRIVATE',
    'END:VEVENT',
    'END:VCALENDAR',
    '',
  ].join('\r\n')
  const url = URL.createObjectURL(new Blob([calendar], { type: 'text/calendar;charset=utf-8' }))
  const link = document.createElement('a')
  link.href = url
  link.download = 'apexscale-demo-strategy-call.ics'
  link.click()
  window.setTimeout(() => URL.revokeObjectURL(url), 1000)
}

export default function Scheduler() {
  const [dates, setDates] = useState(nextBusinessDays)
  const [date, setDate] = useState(() => dates[0])
  const [slot, setSlot] = useState<Slot | null>(null)
  const [step, setStep] = useState(1)
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [revenue, setRevenue] = useState('')
  const [error, setError] = useState('')
  const [appointment, setAppointment] = useState<Appointment | null>(null)
  const title = useRef<HTMLHeadingElement>(null)

  function focusTitle() {
    requestAnimationFrame(() => title.current?.focus())
  }

  function confirm(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!slot) return
    if (!name.trim()) {
      setError('Enter your full name.')
      return
    }
    const available = nextBusinessDays()
    if (!available.some((current) => current.getTime() === date.getTime())) {
      setDates(available)
      setDate(available[0])
      setSlot(null)
      setError('The dates have changed. Please choose a new time.')
      setStep(1)
      focusTitle()
      return
    }
    const id = crypto.getRandomValues(new Uint32Array(2)).join('-')
    setAppointment({ date, slot, name: name.trim(), id })
    setName('')
    setEmail('')
    setRevenue('')
    setError('')
    focusTitle()
  }

  function startOver() {
    const available = nextBusinessDays()
    setDates(available)
    setDate(available[0])
    setSlot(null)
    setStep(1)
    setAppointment(null)
    focusTitle()
  }

  return (
    <section className="booking section-pad" id="booking">
      <div className="shell booking-grid">
        <div className="booking-copy">
          <p className="eyebrow"><span /> Free strategy call</p>
          <h2>Find your next source of pipeline.</h2>
          <p>If you’re targeting ₹15L–₹40L in new monthly pipeline, we’ll use this 30-minute call to review your offer, your acquisition channels and where outbound could help.</p>
          <ul>
            <li><Check size={18} /> Diagnose where qualified opportunities drop off.</li>
            <li><Check size={18} /> Identify the accounts most likely to buy.</li>
            <li><Check size={18} /> Leave with a clear first step for your team.</li>
          </ul>
          <div className="booking-meta"><span><Clock3 size={17} /> 30 minutes</span><span><Video size={17} /> 1-on-1 strategy call</span></div>
        </div>
        <div className="scheduler">
          {appointment ? (
            <div className="confirmed">
              <span className="scheduler-icon"><CalendarCheck2 size={24} /></span>
              <h3 ref={title} tabIndex={-1}>Calendar Invite Confirmed</h3>
              <p>Your demo call is booked, {appointment.name}.</p>
              <dl className="confirmed-details">
                <div><dt><CalendarDays size={16} /> When</dt><dd>{fullDate.format(appointment.date)} · {appointment.slot.label}</dd></div>
                <div><dt><Link2 size={16} /> Meeting</dt><dd><a href="#meeting-brief">Demo meeting briefing</a></dd></div>
              </dl>
              <div className="meeting-brief" id="meeting-brief" tabIndex={-1}>
                <h4>Pre-call checklist</h4>
                <ul><li>Bring your current monthly pipeline and average deal size.</li><li>Note your best-fit client and strongest acquisition channel.</li><li>Pick one growth target to discuss.</li></ul>
              </div>
              <div className="confirmed-actions"><button type="button" className="button" onClick={() => downloadInvite(appointment)}><Download size={17} /> Add to Calendar</button><button type="button" className="text-button" onClick={startOver}>Book another time</button></div>
              <p className="scheduler-note"><LockKeyhole size={14} /> Demo invite only. No call or email was sent.</p>
            </div>
          ) : (
            <>
              <div className="scheduler-top">
                <span className="scheduler-icon"><CalendarDays size={22} /></span>
                <div><p>STEP {step} OF 2</p><h3 ref={title} tabIndex={-1}>{step === 1 ? 'Book Your Strategy Call' : 'Tell us about your business'}</h3></div>
              </div>
              <div className="step-track" aria-hidden="true"><span /><span className={step === 2 ? 'complete' : ''} /></div>
              {step === 1 ? (
                <div>
                  <fieldset className="calendar-field"><legend>Choose a date</legend>
                    <div className="date-grid">
                      {dates.map((day) => (
                        <label key={day.toISOString()} className="calendar-choice">
                          <input type="radio" name="date" checked={date.getTime() === day.getTime()} aria-label={fullDate.format(day)} onChange={() => { setDate(day); setSlot(null) }} />
                          <span><small>{dayShort.format(day)}</small><strong>{day.getUTCDate()}</strong><small>{monthShort.format(day)}</small></span>
                        </label>
                      ))}
                    </div>
                  </fieldset>
                  <fieldset className="calendar-field"><legend>Available times <span>India Standard Time</span></legend>
                    <div className="time-grid">
                      {times.map((time) => <label key={time.label} className="calendar-choice time-choice"><input type="radio" name="time" checked={slot === time} onChange={() => setSlot(time)} /><span>{time.label}</span></label>)}
                    </div>
                  </fieldset>
                  {error && <p className="booking-error" role="alert">{error}</p>}
                  <button className="button w-full" type="button" disabled={!slot} onClick={() => { setError(''); setStep(2); focusTitle() }}>Continue <ArrowRight size={17} /></button>
                </div>
              ) : (
                <form className="qualification" onSubmit={confirm}>
                  <p className="appointment-summary"><CalendarDays size={17} /> {fullDate.format(date)} · {slot?.label}</p>
                  <label>Full Name<input autoComplete="name" required maxLength={90} placeholder="Your full name" value={name} onChange={(event) => setName(event.target.value)} /></label>
                  <label>Work Email<input autoComplete="email" type="email" required maxLength={254} placeholder="you@company.com" value={email} onChange={(event) => setEmail(event.target.value)} /></label>
                  <label>Current Monthly Revenue
                    <select required value={revenue} onChange={(event) => setRevenue(event.target.value)}><option value="" disabled>Select a range</option>{revenueOptions.map((option) => <option key={option}>{option}</option>)}</select>
                  </label>
                  {error && <p className="booking-error" role="alert">{error}</p>}
                  <button className="button w-full" type="submit">Confirm Strategy Call <ArrowRight size={17} /></button>
                  <button className="text-button" type="button" onClick={() => { setError(''); setStep(1); focusTitle() }}><ArrowLeft size={16} /> Change date or time</button>
                </form>
              )}
              <p className="scheduler-note"><LockKeyhole size={14} /> Demo scheduler. Details stay in this browser.</p>
            </>
          )}
        </div>
      </div>
    </section>
  )
}
