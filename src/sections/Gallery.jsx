import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { X } from 'lucide-react'
import { gallery } from '../data/products'
import SectionHeading from '../components/SectionHeading'
import Img from '../components/Img'
export default function Gallery() {
  const [sel, setSel] = useState(null)
  return (
    <section id="gallery" className="mx-auto max-w-[1440px] px-5 py-24 lg:px-10 lg:py-32">
      <SectionHeading label="Selected Works" title={'A Collection of\nCreative Possibilities.'} />
      <div className="mt-12 grid gap-4 md:grid-cols-12">
        {gallery.map((g, i) => (
          <motion.button key={g.label} onClick={() => setSel(g)} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: (i % 3) * 0.08 }} className={`group relative overflow-hidden text-left ${g.span}`}>
            <Img src={g.img} label={g.label} i={i + 1} className="h-full min-h-[220px] w-full" />
            <span className="absolute inset-x-0 bottom-0 translate-y-full bg-ink/85 p-3 text-xs uppercase tracking-[0.18em] text-warm transition-transform duration-500 group-hover:translate-y-0">{g.label}</span>
          </motion.button>
        ))}
      </div>
      <AnimatePresence>
        {sel && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setSel(null)} className="fixed inset-0 z-[60] flex items-center justify-center bg-ink/90 p-5" role="dialog" aria-label={sel.label}>
            <button className="absolute right-5 top-5 text-warm" aria-label="Close"><X /></button>
            <motion.div initial={{ scale: 0.92 }} animate={{ scale: 1 }} exit={{ scale: 0.92 }} onClick={(e) => e.stopPropagation()} className="w-full max-w-3xl">
              <Img src={sel.img} label={sel.label} className="aspect-[4/3] w-full" /><p className="label mt-3 !text-warm">{sel.label}</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
