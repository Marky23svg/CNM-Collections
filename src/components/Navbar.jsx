import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import Button from './Button'
const links = ['Home', 'Collections', 'Services', 'About', 'Gallery']
export default function Navbar() {
  const [solid, setSolid] = useState(false), [open, setOpen] = useState(false)
  useEffect(() => {
    const f = () => setSolid(window.scrollY > 40); f(); window.addEventListener('scroll', f, { passive: true }); return () => window.removeEventListener('scroll', f)
  }, [])
  const handleNav = (id) => {
    setOpen(false)
    setTimeout(() => {
      const el = document.querySelector(id)
      if (el) el.scrollIntoView({ behavior: 'smooth' })
    }, 300)
  }
  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-colors duration-500 ${solid || open ? 'bg-warm/90 backdrop-blur border-b border-ink/10' : 'bg-transparent'}`}>
      <nav className="mx-auto flex h-16 max-w-[1440px] items-center justify-between px-5 lg:px-10">
        <a href="#home" className="font-display text-sm font-bold tracking-[0.22em]">CNM<span className="text-orange"> COLLECTION</span></a>
        <ul className="hidden gap-9 md:flex">
          {links.map((l) => <li key={l}><a href={`#${l.toLowerCase()}`} className="group relative text-xs uppercase tracking-[0.2em]">{l}<span className="absolute -bottom-1 left-0 h-px w-0 bg-orange transition-all duration-300 group-hover:w-full" /></a></li>)}
        </ul>
        <div className="hidden items-center gap-6 md:flex">
          <a href="#contact" className="text-xs uppercase tracking-[0.2em] hover:text-orange">Contact</a>
          <Button href="#contact" variant="orange" className="!py-2.5">Start a Project</Button>
        </div>
        <button className="md:hidden" aria-label="Menu" onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
      </nav>
      <AnimatePresence>
        {open && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden md:hidden">
            <ul className="flex flex-col gap-5 px-5 pb-8 pt-2">
              {[...links, 'Contact'].map((l) => <li key={l}><a onClick={() => handleNav(`#${l.toLowerCase()}`)} href={`#${l.toLowerCase()}`} className="big text-4xl">{l}</a></li>)}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
