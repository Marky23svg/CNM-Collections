import { useEffect, useRef, useState } from 'react'
import emailjs from '@emailjs/browser'
import { config } from '../data/config'
import { socialLinks } from '../components/social'
import SectionHeading, { Reveal } from '../components/SectionHeading'
import Button from '../components/Button'
const field = 'w-full border-b border-ink/25 bg-transparent py-3 outline-none transition-colors focus:border-orange placeholder:text-mute/70'
export default function Contact() {
  const [f, setF] = useState({ name: '', email: '', product: '', qty: '', details: '' })
  const [status, setStatus] = useState(null)
  useEffect(() => { const h = (e) => setF((s) => ({ ...s, product: e.detail })); window.addEventListener('inquire', h); return () => window.removeEventListener('inquire', h) }, [])
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value })
  const send = (e) => {
    e.preventDefault()
    setStatus('sending')
    emailjs.send(config.emailjs.serviceId, config.emailjs.templateId, {
        from_name: f.name,
        from_email: f.email,
        product: f.product,
        quantity: f.qty,
        message: f.details,
      }, config.emailjs.publicKey)
      .then(() => { setStatus('sent'); setF({ name: '', email: '', product: '', qty: '', details: '' }) })
      .catch(() => setStatus('error'))
  }
  return (
    <section id="contact" className="mx-auto grid max-w-[1440px] gap-14 px-5 py-24 lg:grid-cols-12 lg:px-10 lg:py-32">
      <div className="lg:col-span-6">
        <SectionHeading label="Start a Project" title={'Have an idea?\nLet’s make it real.'}>Whether it’s a personal project, a special occasion, or merchandise for your business, we’d love to hear from you.</SectionHeading>
        <Reveal delay={0.1} className="mt-10 space-y-2 text-sm">{socialLinks()}<a className="block hover:text-orange" href={`mailto:${config.email}`}>Email: {config.email}</a>
          {config.messenger && <a className="block hover:text-orange" href={config.messenger} target="_blank" rel="noreferrer">Messenger</a>}</Reveal>
      </div>
      <Reveal className="lg:col-span-6"><form onSubmit={send} className="space-y-6">
        <input required className={field} placeholder="Name" value={f.name} onChange={set('name')} />
        <input required type="email" className={field} placeholder="Email" value={f.email} onChange={set('email')} />
        <div className="grid gap-6 sm:grid-cols-2"><input className={field} placeholder="Product interested in" value={f.product} onChange={set('product')} /><input className={field} placeholder="Quantity" value={f.qty} onChange={set('qty')} /></div>
        <textarea rows={4} className={field} placeholder="Project details" value={f.details} onChange={set('details')} />
        <Button type="submit" variant="orange" disabled={status === 'sending'}>{status === 'sending' ? 'Sending…' : 'Send Inquiry'}</Button>
        {status === 'sent' && <p className="text-sm text-orange">Inquiry sent! We'll get back to you soon.</p>}
        {status === 'error' && <p className="text-sm text-red-500">Something went wrong. Please try again.</p>}
      </form></Reveal>
    </section>
  )
}
