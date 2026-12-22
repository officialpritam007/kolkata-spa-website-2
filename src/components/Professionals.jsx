import { useState } from 'react'
import { ChevronLeft, ChevronRight, MessageCircle } from 'lucide-react'
import { professionals } from '../data/professionals'
import { wa } from '../utilities/links'
import Section from './Section'
import Modal from './Modal'
import Slot from './Slot'

export default function Professionals() {
  const [person, setPerson] = useState(null)
  const [at, setAt] = useState(0)
  const open = p => { setAt(0); setPerson(p) }
  const step = d => setAt(i => (i + d + 7) % 7)
  return (
    <Section id="professionals" label="Our team" title="Professionals"
      intro="Ten spa and wellness professionals. Photographs will be added soon.">
      <div className="grid people">
        {professionals.map(p => (
          <button key={p.id} className="person reveal" onClick={() => open(p)} aria-label={`View profile of ${p.name}`}>
            <Slot src={p.photos[0]} alt={p.name} className="portrait" />
            <span className="person-name">{p.name}</span>
            <span className="person-title">{p.title}</span>
            <span className="more">View profile</span>
          </button>
        ))}
      </div>
      <Modal open={!!person} onClose={() => setPerson(null)} label={person?.name} className="profile">
        {person && <div className="profile-grid"
          onKeyDown={e => { if (e.key === 'ArrowLeft') step(-1); if (e.key === 'ArrowRight') step(1) }}>
          <div className="stage">
            <Slot key={at} src={person.photos[at]} alt={`${person.name}, photo ${at + 1}`} className="portrait fade"
              label={at === 0 ? 'Main photo' : `Gallery ${at}`} />
            <button className="icon-btn prev" onClick={() => step(-1)} aria-label="Previous photo"><ChevronLeft /></button>
            <button className="icon-btn next" onClick={() => step(1)} aria-label="Next photo"><ChevronRight /></button>
          </div>
          <div>
            <p className="label">Profile</p>
            <h3>{person.name}</h3>
            <p>{person.title}</p>
            <div className="thumbs">
              {person.photos.slice(1).map((src, i) => (
                <button key={i} className={at === i + 1 ? 'on' : ''} onClick={() => setAt(i + 1)} aria-label={`Show gallery photo ${i + 1}`}>
                  <Slot src={src} alt={`${person.name}, gallery ${i + 1}`} />
                </button>
              ))}
            </div>
            <button className="text-btn" onClick={() => setAt(0)}>Show main photo</button>
            <a className="btn gold" target="_blank" rel="noopener noreferrer"
              href={wa(`Hello, I would like to enquire about ${person.name}, Spa & Wellness Professional.`)}>
              <MessageCircle size={18} />Enquire about {person.name.split(' ')[0]}</a>
          </div>
        </div>}
      </Modal>
    </Section>
  )
}
