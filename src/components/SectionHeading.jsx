import { motion } from 'framer-motion'
export function Reveal({ children, delay = 0, className = '' }) {
  return <motion.div className={className} initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-60px' }} transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}>{children}</motion.div>
}
export default function SectionHeading({ label, title, children, light, className = '' }) {
  return (
    <Reveal className={className}>
      <p className="label mb-5"><span className="text-orange">●</span> {label}</p>
      <h2 className={`big text-5xl sm:text-6xl lg:text-7xl whitespace-pre-line ${light ? 'text-warm' : ''}`}>{title}</h2>
      {children && <p className="mt-6 max-w-md text-mute leading-relaxed">{children}</p>}
    </Reveal>
  )
}
