import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { categories, products } from '../data/products'
import SectionHeading from '../components/SectionHeading'
import Img from '../components/Img'
import { config } from '../data/config'
const layout = ['md:col-span-7 aspect-[4/3]', 'md:col-span-5 aspect-[4/5]', 'md:col-span-4 aspect-[4/5]', 'md:col-span-4 aspect-square', 'md:col-span-4 aspect-[4/5]', 'md:col-span-5 aspect-[4/5]', 'md:col-span-7 aspect-[4/3]']
export default function Collections() {
  const [cat, setCat] = useState('All')
  const list = cat === 'All' ? products : products.filter((p) => p.category === cat)
  return (
    <section id="collections" className="mx-auto max-w-[1440px] px-5 py-24 lg:px-10 lg:py-32">
      <SectionHeading label="Collections" title={'Thoughtfully Made.\nUniquely Yours.'}>Explore our range of customizable products, designed to make everyday items and special occasions more memorable.</SectionHeading>
      <div className="mt-10 flex flex-wrap gap-2">
        {['All', ...categories.map((c) => c.name)].map((c) => (
          <button key={c} onClick={() => setCat(c)} className={`rounded-full border px-4 py-2 text-[11px] uppercase tracking-[0.18em] transition-colors ${cat === c ? 'border-ink bg-ink text-warm' : 'border-ink/20 hover:border-orange hover:text-orange'}`}>{c}</button>
        ))}
      </div>
      <motion.div layout className="mt-10 grid gap-x-6 gap-y-12 md:grid-cols-12">
        <AnimatePresence mode="popLayout">
          {list.map((p, i) => (
            <motion.article layout key={p.name} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className={`group ${layout[i % layout.length]?.split(' ')[0]}`}>
              <Img src={p.img} label={p.name} i={i} className={`w-full ${layout[i % layout.length]?.split(' ')[1]}`} />
              <div className="mt-4 flex items-start justify-between gap-4">
                <div><p className="label">{p.category}</p><h3 className="mt-1 font-display text-xl font-medium">{p.name}</h3></div>
                <p className="text-xs text-mute">Request a Quote</p>
              </div>
              <a href={`#contact`} onClick={() => window.dispatchEvent(new CustomEvent('inquire', { detail: p.name }))} className="mt-2 inline-block border-b border-ink/30 pb-0.5 text-xs uppercase tracking-[0.15em] transition-colors group-hover:border-orange group-hover:text-orange">Inquire About This Product</a>
            </motion.article>
          ))}
        </AnimatePresence>
      </motion.div>
    </section>
  )
}
