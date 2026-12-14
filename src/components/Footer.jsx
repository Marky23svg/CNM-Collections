import { config } from '../data/config'
import { socialLinks } from './social'
export default function Footer() {
  return (
    <footer className="overflow-hidden bg-ink text-warm">
      <div className="mx-auto grid max-w-[1440px] gap-10 px-5 pt-16 lg:grid-cols-3 lg:px-10">
        <div><p className="font-display font-bold tracking-[0.22em]">CNM<span className="text-orange"> COLLECTION</span></p><p className="label mt-3">Print — Cut — Press</p></div>
        <ul className="space-y-2 text-sm text-warm/70">{['Home', 'Collections', 'Services', 'About', 'Gallery', 'Contact'].map((l) => <li key={l}><a className="hover:text-orange" href={`#${l.toLowerCase()}`}>{l}</a></li>)}</ul>
        <div className="space-y-2 text-sm text-warm/70">{socialLinks()}<a className="block hover:text-orange" href={`mailto:${config.email}`}>{config.email}</a></div>
      </div>
      <p className="mx-auto max-w-[1440px] px-5 pt-12 text-xs text-warm/40 lg:px-10">© {new Date().getFullYear()} CNM Collection. All rights reserved.</p>
      <p className="big select-none whitespace-nowrap pt-4 text-center text-[17vw] leading-none text-warm/10">CNM</p>
    </footer>
  )
}
