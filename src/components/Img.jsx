const tones = ['#EDEAE4', '#E3DED5', '#D9D3C8', '#F1E2D6']
export default function Img({ src, label, i = 0, className = '' }) {
  return (
    <div className={`relative overflow-hidden ${className}`} style={{ background: tones[i % 4] }}>
      {src ? (
        <img src={src} alt={label} loading="lazy" className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
      ) : (
        <div className="absolute inset-0 flex items-end p-4 transition-transform duration-700 group-hover:scale-105">
          <span className="label">{label} · photo</span>
        </div>
      )}
    </div>
  )
}
