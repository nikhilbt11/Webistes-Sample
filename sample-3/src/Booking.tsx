import { useRef, useState } from 'react'
import type { FormEvent } from 'react'
import { CalendarDays, Check, CircleCheck, Clock3, LockKeyhole, MapPin, Ticket } from 'lucide-react'
import { address, featuredTreatments } from './content'
import type { TreatmentName } from './content'

const clinicClock = new Intl.DateTimeFormat('en-GB', {
  timeZone: 'Asia/Kolkata', year: 'numeric', month: '2-digit', day: '2-digit',
  hour: '2-digit', minute: '2-digit', hourCycle: 'h23',
})
const dateLabel = new Intl.DateTimeFormat('en-IN', { timeZone: 'UTC', weekday: 'short', day: 'numeric', month: 'short' })
const weekday = new Intl.DateTimeFormat('en-IN', { timeZone: 'UTC', weekday: 'short' })

function getSlots() {
  const parts = Object.fromEntries(clinicClock.formatToParts().map(({ type, value }) => [type, Number(value)]))
  const today = new Date(Date.UTC(parts.year, parts.month - 1, parts.day))
  const addDays = (days: number) => new Date(today.getTime() + days * 86_400_000)
  const tomorrowOpen = addDays(1).getUTCDay() === 0 ? 2 : 1
  const todayAvailable = today.getUTCDay() !== 0 && parts.hour < 17
  let saturday = (6 - today.getUTCDay() + 7) % 7
  if (saturday === 0 && parts.hour >= 14) saturday = 7
  const days = [todayAvailable ? 0 : tomorrowOpen, todayAvailable ? tomorrowOpen : tomorrowOpen + 1, saturday]
  const times = ['5:00 PM', '11:30 AM', '2:00 PM']

  return days.map((offset, index) => {
    if (addDays(offset).getUTCDay() === 0) offset += 1
    const date = addDays(offset)
    const day = index === 2 ? 'Sat' : ['Today', 'Tomorrow'][offset] ?? weekday.format(date)
    return { day, time: times[index], date: dateLabel.format(date) }
  })
}

export type Pass = { id: string; name: string; treatment: TreatmentName; appointment: string }

type BookingProps = {
  treatment: TreatmentName
  onTreatment: (treatment: TreatmentName) => void
  pass: Pass | null
  onPass: (pass: Pass | null) => void
}

export default function Booking({ treatment, onTreatment, pass, onPass }: BookingProps) {
  const [slots, setSlots] = useState(getSlots)
  const [slotIndex, setSlotIndex] = useState(0)
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [error, setError] = useState('')
  const heading = useRef<HTMLHeadingElement>(null)
  const options = featuredTreatments.includes(treatment) ? featuredTreatments : [...featuredTreatments, treatment]

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const digits = phone.replace(/\D/g, '')
    if (!name.trim() || !/^(?:91|0)?[6-9]\d{9}$/.test(digits) || /[^\d\s+()-]/.test(phone)) {
      setError('Enter your name and a valid Indian mobile number.')
      return
    }
    const currentSlots = getSlots()
    const selected = slots[slotIndex]
    if (!currentSlots.some(({ date, time }) => date === selected.date && time === selected.time)) {
      setSlots(currentSlots)
      setSlotIndex(0)
      setError('Available times have changed. Please select a new slot.')
      return
    }
    const id = `AUR-${crypto.getRandomValues(new Uint32Array(1))[0].toString(36).padStart(7, '0').toUpperCase()}`
    onPass({ id, name: name.trim(), treatment, appointment: `${selected.date} · ${selected.time} IST` })
    setName('')
    setPhone('')
    setError('')
    requestAnimationFrame(() => heading.current?.focus())
  }

  return (
    <section className="booking-card" id="booking" aria-labelledby="booking-title">
      {pass ? (
        <div className="booking-pass">
          <div className="booking-icon"><CircleCheck size={21} /></div>
          <h2 ref={heading} tabIndex={-1} id="booking-title">Confirmed Booking Pass</h2>
          <p className="booking-intro">Your demo consultation is confirmed, {pass.name}.</p>
          <dl className="pass-details">
            <div><dt><Ticket size={16} /> Booking ID</dt><dd>{pass.id}</dd></div>
            <div><dt><Check size={16} /> Treatment</dt><dd>{pass.treatment}</dd></div>
            <div><dt><CalendarDays size={16} /> Appointment</dt><dd>{pass.appointment}</dd></div>
            <div><dt><MapPin size={16} /> Clinic</dt><dd>{address}</dd></div>
          </dl>
          <button className="btn btn-outline w-full" type="button" onClick={() => {
            onPass(null)
            setSlots(getSlots())
            setSlotIndex(0)
            requestAnimationFrame(() => heading.current?.focus())
          }}>Book Another Slot</button>
          <p className="booking-note"><LockKeyhole size={13} /> Demo pass only. No appointment was sent to a clinic.</p>
        </div>
      ) : (
        <>
          <div className="booking-top">
            <div className="booking-icon"><CalendarDays size={20} /></div>
            <div><h2 ref={heading} tabIndex={-1} id="booking-title">Book Your Priority Consultation</h2>
              <p className="booking-intro">Choose a treatment and a time that works for you.</p></div>
          </div>
          <form onSubmit={submit}>
            <fieldset>
              <legend>Treatment</legend>
              <div className="booking-pills">
                {options.map((option) => (
                  <label className="choice" key={option}>
                    <input type="radio" name="treatment" checked={option === treatment} onChange={() => onTreatment(option)} />
                    <span>{option}</span>
                  </label>
                ))}
              </div>
            </fieldset>
            <fieldset>
              <legend><Clock3 size={14} /> Preferred time <span className="time-zone">IST</span></legend>
              <div className="slot-grid">
                {slots.map((slot, index) => (
                  <label className="choice slot" key={slot.time}>
                    <input type="radio" name="slot" checked={index === slotIndex} onChange={() => setSlotIndex(index)} aria-label={`${slot.date}, ${slot.time} IST`} />
                    <span><strong>{slot.day}</strong>{slot.time}</span>
                  </label>
                ))}
              </div>
            </fieldset>
            <div className="booking-fields">
              <label htmlFor="patient-name">Full name<input id="patient-name" autoComplete="name" placeholder="Your full name" required maxLength={80} value={name} onChange={(event) => setName(event.target.value)} /></label>
              <label htmlFor="patient-phone">Mobile number<input id="patient-phone" type="tel" autoComplete="tel" placeholder="+91 00000 00000" required maxLength={20} value={phone} onChange={(event) => setPhone(event.target.value)} /></label>
            </div>
            {error && <p className="form-error" role="alert">{error}</p>}
            <button className="btn btn-primary w-full" type="submit"><CalendarDays size={17} /> Confirm Appointment Slot</button>
          </form>
          <p className="booking-note"><LockKeyhole size={13} /> Demo booking · Your details stay in this browser session.</p>
        </>
      )}
    </section>
  )
}