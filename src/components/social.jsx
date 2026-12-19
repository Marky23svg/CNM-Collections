import { config } from '../data/config'
export const socialLinks = () =>
  [['Facebook', config.facebook]].map(([n, s]) =>
    s.url ? <a key={n} href={s.url} target="_blank" rel="noreferrer" className="block hover:text-orange">{n}: {s.label}</a> : <span key={n} className="block">{n}: {s.label}</span>)
