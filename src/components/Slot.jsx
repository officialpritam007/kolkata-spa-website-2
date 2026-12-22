// A photo container: shows the real image when a path exists, otherwise a designed blank frame.
export default function Slot({ src, alt, label, className = '' }) {
  return src
    ? <img className={`slot ${className}`} src={src} alt={alt} loading="lazy" decoding="async" />
    : <div className={`slot blank ${className}`} role="img" aria-label={`${alt}: photo to be added`}>
        <span className="mark" aria-hidden="true">✦</span>
        {label && <span className="slot-label">{label}</span>}
      </div>
}
