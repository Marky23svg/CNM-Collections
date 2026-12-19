import SectionHeading, { Reveal } from '../components/SectionHeading'
import Img from '../components/Img'
import studio from '../assets/images/collections/studio-production.png'
export default function About() {
  return (
    <section id="about" className="grid lg:grid-cols-2">
      <div className="bg-black">
      <Img src={studio} label="Studio product story" i={3} className="min-h-[420px] lg:min-h-[720px] opacity-30" />
      </div>
      <div className="flex flex-col justify-center gap-8 bg-ink px-5 py-20 text-warm lg:px-16">
        <SectionHeading light label="About" title={'More Than Just\nPrinting.'} />
        <Reveal delay={0.1} className="max-w-md space-y-4 text-warm/70 leading-relaxed">
          <p>At CNM Collection, we believe every idea deserves to become something memorable.</p>
          <p>We specialize in customized and personalized products for individuals, celebrations, businesses, and special occasions.</p>
          <p>From everyday essentials to meaningful keepsakes, we bring creativity and personalization together to create products that tell your story.</p>
          <p className="label !text-orange pt-4">Print — Cut — Press</p>
        </Reveal>
      </div>
    </section>
  )
}
