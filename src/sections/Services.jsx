import { services } from '../data/services'
import SectionHeading, { Reveal } from '../components/SectionHeading'
import Img from '../components/Img'
import studio from '../assets/images/collections/studio-production.png'
export default function Services() {
  return (
    <section id="services" className="bg-beige py-24 lg:py-32">
      <div className="mx-auto grid max-w-[1440px] gap-14 px-5 lg:grid-cols-12 lg:px-10">
        <div className="lg:col-span-5 lg:sticky lg:top-28 lg:self-start">
          <SectionHeading label="Services" title={'Your Vision.\nOur Craft.'} />
          <Reveal delay={0.1}><Img src={studio} label="Studio production" i={2} className="mt-10 hidden aspect-[4/5] w-3/4 rounded-sm lg:block" /></Reveal>
        </div>
        <ol className="lg:col-span-7">
          {services.map(([t, d], i) => (
            <Reveal key={t}>
              <li className="group grid grid-cols-[3rem_1fr] gap-4 border-t border-ink/15 py-8 transition-colors hover:border-orange">
                <span className="label pt-2">0{i + 1}</span>
                <div><h3 className="font-display text-3xl font-medium transition-transform duration-300 group-hover:translate-x-2 sm:text-4xl">{t}</h3><p className="mt-2 max-w-sm text-mute">{d}</p></div>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}
