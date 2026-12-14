import SectionHeading, { Reveal } from '../components/SectionHeading'
const steps = [['Explore', 'Browse our collections and discover products.'], ['Inquire', 'Send us your preferred product, quantity, and customization details.'], ['Confirm', 'Discuss your design, specifications, and quotation.'], ['Create', 'We bring your customized products to life.']]
export default function HowToOrder() {
  return (
    <section id="order" className="bg-beige py-24 lg:py-32">
      <div className="mx-auto max-w-[1440px] px-5 lg:px-10">
        <SectionHeading label="How to Order" title="From Idea to Reality." />
        <ol className="relative mt-14 grid gap-10 border-l border-ink/20 pl-6 lg:grid-cols-4 lg:gap-8 lg:border-l-0 lg:border-t lg:pl-0 lg:pt-8">
          {steps.map(([t, d], i) => (
            <Reveal key={t} delay={i * 0.1}>
              <li className="relative"><span className="absolute -left-[31px] top-1 h-2.5 w-2.5 rounded-full bg-orange lg:-top-[37px] lg:left-0" />
                <p className="font-display text-5xl font-bold text-ink/15">0{i + 1}</p><h3 className="mt-2 font-display text-2xl font-medium">{t}</h3><p className="mt-2 max-w-[16rem] text-mute">{d}</p></li>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}
