import { useEffect, useRef, useState } from 'react'
import type { FormEvent } from 'react'
import { ArrowUpRight, CheckCircle2, Mail, MessageCircle, X } from 'lucide-react'
import { emailLink, siteConfig, whatsappLink } from './config/siteConfig'
import { industries, packages } from './content'

export type QuoteSelection = { project?: string; callback?: boolean }

export default function Quote({ selection, onClose }: { selection: QuoteSelection; onClose: () => void }) {
  const [project, setProject] = useState(selection.project ?? '')
  const [name, setName] = useState('')
  const [contact, setContact] = useState('')
  const [error, setError] = useState('')
  const [message, setMessage] = useState('')
  const dialog = useRef<HTMLDialogElement>(null)
  const title = useRef<HTMLHeadingElement>(null)
  const projectField = useRef<HTMLSelectElement>(null)
  const subject = selection.callback ? 'Frontend project callback request' : 'Frontend project quote request'

  useEffect(() => {
    const modal = dialog.current
    if (modal && !modal.open) modal.showModal()
    projectField.current?.focus()
  }, [])

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const address = contact.trim()
    const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(address)
    const validPhone = /^\+?[\d\s()-]+$/.test(address) && /^\d{8,15}$/.test(address.replace(/\D/g, ''))
    if (!name.trim() || !project || (!validEmail && !validPhone)) {
      setError('Enter your name, select a project type, and provide an email or WhatsApp number.')
      return
    }
    setError('')
    setMessage(`Hi ${siteConfig.name}, I’d like ${selection.callback ? 'a callback' : 'a quote'} for my frontend project.\n\nProject: ${project}\nName: ${name.trim()}\nContact: ${address}`)
    requestAnimationFrame(() => title.current?.focus())
  }

  return (
    <dialog ref={dialog} className="quote-dialog" aria-labelledby="quote-title" onClose={onClose}
      onClick={(event) => { if (event.target === event.currentTarget) dialog.current?.close() }}>
      <div className="quote-inner">
        <button type="button" className="quote-close" aria-label="Close quote request" onClick={() => dialog.current?.close()}><X size={20} /></button>
        {message ? (
          <div className="quote-success">
            <CheckCircle2 size={33} />
            <h2 id="quote-title" tabIndex={-1} ref={title}>{selection.callback ? 'Callback request ready' : 'Quote request ready'}</h2>
            <p>Your request for <strong>{project}</strong> is ready to send. Choose WhatsApp or email to share it with the studio.</p>
            <div className="quote-actions"><a className="button button-primary" href={whatsappLink(message)} target="_blank" rel="noreferrer"><MessageCircle size={17} /> Send on WhatsApp</a><a className="button button-outline" href={emailLink(subject, message)}><Mail size={16} /> Send by Email</a></div>
          </div>
        ) : (
          <>
            <p className="kicker"><span /> Project inquiry</p>
            <h2 id="quote-title">{selection.callback ? 'Request a callback' : 'Get a free quote'}</h2>
            <p>Tell us what you’re building and how to reach you.</p>
            <form className="quote-form" onSubmit={submit}>
              <label>Project type
                <select ref={projectField} required value={project} onChange={(event) => setProject(event.target.value)}>
                  <option value="" disabled>Choose a project</option>
                  <optgroup label="Industries">{industries.map((name) => <option key={name}>{name}</option>)}</optgroup>
                  <optgroup label="Packages">{packages.map((tier) => <option key={tier.id}>{tier.name}</option>)}</optgroup>
                  <option>Other / Not sure yet</option>
                </select>
              </label>
              <label>Full name<input required autoComplete="name" maxLength={90} value={name} onChange={(event) => setName(event.target.value)} placeholder="Your full name" /></label>
              <label>WhatsApp number or email<input required maxLength={254} value={contact} onChange={(event) => setContact(event.target.value)} placeholder="+91 98765 43210 or you@company.com" /></label>
              {error && <p className="quote-error" role="alert">{error}</p>}
              <button type="submit" className="button button-primary w-full">{selection.callback ? 'Prepare Callback Request' : 'Prepare Quote Request'} <ArrowUpRight size={17} /></button>
            </form>
          </>
        )}
      </div>
    </dialog>
  )
}