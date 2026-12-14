import { useEffect, useState } from 'react'
import { config } from '../data/config'
import { socialLinks } from '../components/social'
import SectionHeading, { Reveal } from '../components/SectionHeading'
import Button from '../components/Button'
const field = 'w-full border-b border-ink/25 bg-transparent py-3 outline-none transition-colors focus:border-orange placeholder:text-mute/70'
export default function Contact() {
  const [f, setF] = useState({ name: '', email: '', product: '', qty: '', details: '' })
  useEffect(() => { const h = (e) => setF((s) => ({ ...s, product: e.detail })); window.addEventListener('inquire', h); return () => window.removeEventListener('inquire', h) }, [])
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value })
  const send = (e) => {
    e.preventDefault()
    const body = `Name: ${f.name}\nEmail: ${f.email}\nProduct: ${f.product}\nQuantity: ${f.qty}\n\n${f.details}`
    window.location.href = `mailto:${config.email}?subject=${encodeURIComponent('Project inquiry: ' + (f.product || 'CNM Collection'))}&body=${encodeURIComponent(body)}`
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
        <Button type="submit" variant="orange">Send Inquiry</Button>
      </form></Reveal>
    </section>
  )
}
