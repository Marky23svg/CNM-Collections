import { motion } from 'framer-motion'
import Button from '../components/Button'
import Img from '../components/Img'
import tshirt from '../assets/images/cnm-tshirt.jpg'
import mug from '../assets/images/cnm-mug.jpg'
import keychain from '../assets/images/cnm-kchain.jpg'
const ease = [0.22, 1, 0.36, 1]
const line = (d) => ({ initial: { y: '110%' }, animate: { y: 0 }, transition: { duration: 1, delay: d, ease } })
export default function Hero() {
  return (
    <section id="home" className="relative mx-auto grid min-h-screen max-w-[1440px] items-center gap-10 px-5 pb-20 pt-28 lg:grid-cols-12 lg:px-10">
      <div className="lg:col-span-7">
        <p className="label mb-6">Print. Cut. Press.</p>
        <h1 className="big text-[clamp(3.2rem,11vw,9rem)]">
          <span className="block overflow-hidden"><motion.span className="block" {...line(0.1)}>Made to be</motion.span></span>
          <span className="block overflow-hidden"><motion.span className="block" {...line(0.25)}>Personal<span className="text-orange">.</span></motion.span></span>
        </h1>
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8 }} className="mt-8 max-w-md leading-relaxed text-mute">From custom apparel to thoughtfully crafted merchandise, we transform ideas into tangible pieces worth remembering.</motion.p>
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1 }} className="mt-8 flex flex-wrap gap-3">
          <Button href="#collections">Explore Collections</Button><Button href="#contact" variant="orange">Start a Project</Button>
        </motion.div>
      </div>
      <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1.2, delay: 0.3, ease }} className="relative h-[420px] sm:h-[520px] lg:col-span-5 lg:h-[640px]">
        <Img src={tshirt} label="Printed tee" i={0} className="absolute right-0 top-0 h-[68%] w-[72%] rounded-sm" />
        <Img src={mug} label="Custom mug" i={3} className="absolute bottom-0 left-0 h-[46%] w-[48%] rounded-sm ring-8 ring-warm" />
      <Img src={keychain} label="Acrylic keychain" i={2} className="absolute bottom-[8%] right-[4%] h-[26%] w-[34%] rounded-sm ring-8 ring-warm" />
        <span className="absolute left-0 top-[12%] h-24 w-24 rounded-full bg-orange" aria-hidden />
      </motion.div>
      <a href="#collections" className="absolute bottom-6 left-5 hidden items-center gap-3 lg:left-10 md:flex" aria-label="Scroll">
        <span className="relative h-12 w-px overflow-hidden bg-ink/20"><motion.span className="absolute inset-x-0 top-0 h-4 bg-orange" animate={{ y: [0, 32, 0] }} transition={{ repeat: Infinity, duration: 2 }} /></span><span className="label">Scroll</span>
      </a>
    </section>
  )
}
