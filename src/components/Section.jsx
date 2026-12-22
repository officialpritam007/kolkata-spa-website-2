export default function Section({ id, tone = 'dark', label, title, intro, children }) {
  return (
    <section id={id} className={`section ${tone}`} aria-labelledby={`${id}-h`}>
      <div className="wrap">
        <header className="head reveal">
          <p className="label">{label}</p>
          <h2 id={`${id}-h`}>{title}</h2>
          {intro && <p className="intro">{intro}</p>}
        </header>
        {children}
      </div>
    </section>
  )
}
