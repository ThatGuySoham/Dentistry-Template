import { useEffect, useMemo, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { ShieldCheck, Phone } from 'lucide-react'
import AnimatedLogo from './components/AnimatedLogo.jsx'
import PolymorphicBlobs from './components/PolymorphicBlobs.jsx'
import BrushTransition from './components/BrushTransition.jsx'
import BookingOfferDeck, { TREATMENTS } from './components/BookingOfferDeck.jsx'
import DemoCustomizer from './components/DemoCustomizer.jsx'
import { readParams, sanitizeSettings, getFlags, pageTitle } from './utils/sanitizeParams.js'

const REVIEWS = [
  ['Priya S.', 'My root canal was genuinely painless. I walked out in one sitting.'],
  ['Arun M.', 'Transparent pricing—the quote never changed. No surprises at the counter.'],
  ['Lakshmi R.', 'Zero waiting time. My son actually asked to go back.'],
]

export default function App() {
  const [raw, setRaw] = useState(() => readParams(location.search))
  const s = useMemo(() => sanitizeSettings(raw), [raw]) // everything rendered goes through the sanitizer
  const [{ clean }] = useState(() => getFlags(location.search))
  const [treatment, setTreatment] = useState(0)
  const brush = useRef(null)
  const go = id => brush.current?.go(id)
  useEffect(() => { document.title = pageTitle(s) }, [s])
  useEffect(() => { document.documentElement.dataset.clean = clean ? '1' : '0' }, [clean])

  return (
    <>
      <BrushTransition ref={brush} />

      <nav><div className="glass">
        <div className="brand">
          <AnimatedLogo />
          <div style={{ minWidth: 0 }}><b>{s.clinic}</b><small>{s.area}</small></div>
        </div>
        <div className="nav-r" style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
          <span className="pill">4.9 ★<span className="rv"> (380+ Reviews)</span></span>
          <button className="cta sm" onClick={() => go('booking-offer-hub')}>Claim Offer</button>
        </div>
      </div></nav>

      <header className="hero">
        <PolymorphicBlobs variant="hero" />
        <div className="wrap">
          <div className="glass status"><i />Accepting New Patients in {s.area}</div>
          <h1>
            {s.clinic.split(' ').map((w, i) => (
              <motion.span key={`${w}-${i}`} initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ type: 'spring', stiffness: 160, damping: 14, delay: i * 0.12 }}>{w}</motion.span>
            ))}
          </h1>
          <p className="sub">Gentle, microscopic dentistry and digital smile design—zero waiting time, painless care, and transparent pricing.</p>
          <div className="glass dock">
            <span className="offer">🎁 {s.offer}</span>
            <button className="cta" onClick={() => go('booking-offer-hub')}>Book Appointment &amp; Lock Offer →</button>
            <button className="ghost" onClick={() => go('treatments-section')}>Explore Treatments</button>
          </div>
        </div>
      </header>

      <section id="booking-offer-hub"><div className="wrap">
        <BookingOfferDeck s={s} treatment={treatment} setTreatment={setTreatment} />
      </div></section>

      <section id="treatments-section">
        <PolymorphicBlobs variant="treat" />
        <div className="wrap">
          <h2 className="sec-h">Treatments, made gentle</h2>
          <p style={{ color: 'var(--mut)', marginBottom: 26 }}>No scary instruments. Just calm, precise care.</p>
          <div className="grid">
            {TREATMENTS.slice(0, 4).map((t, i) => (
              <div className="glass card" key={t.title}>
                <div className="ico"><t.Icon size={24} /></div>
                <h3>{t.title}</h3><p>{t.blurb}</p>
                <button className="link" onClick={() => { setTreatment(i); go('booking-offer-hub') }}>Book with Offer →</button>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section><div className="wrap">
        <div className="glass" style={{ padding: 32, display: 'grid', gap: 14 }}>
          <span className="tag" style={{ width: 'fit-content' }}><ShieldCheck size={14} style={{ verticalAlign: -2 }} /> Painless Sterilization Guarantee</span>
          <h2 className="sec-h" style={{ margin: 0 }}>{s.doctor}</h2>
          <p style={{ color: 'var(--mut)' }}>Chief Dental Surgeon &amp; Implantologist • 12+ Years Clinical Excellence</p>
          <p><b>Clinic hours:</b> Mon–Sat: 10:00 AM – 8:30 PM</p>
        </div>
        <div className="grid" style={{ marginTop: 18 }}>
          {REVIEWS.map(([n, t]) => (
            <div className="glass rev card" key={n}><div className="stars">★★★★★</div><p>“{t}”</p><b>{n}</b></div>
          ))}
        </div>
      </div></section>

      <footer><div className="wrap">
        <b style={{ fontFamily: 'Plus Jakarta Sans' }}>{s.clinic}</b>
        <div style={{ margin: '4px 0' }}>{s.area}</div>
        <a href={`tel:+${s.phone}`}><Phone size={13} style={{ verticalAlign: -2 }} /> Call the clinic</a>
        <div style={{ marginTop: 22, fontSize: '.75rem', opacity: 0.7 }}>Interactive Clinic Web Experience crafted by SRMIST Student Web Consultancy</div>
      </div></footer>

      <DemoCustomizer s={raw} setS={setRaw} />
    </>
  )
}
