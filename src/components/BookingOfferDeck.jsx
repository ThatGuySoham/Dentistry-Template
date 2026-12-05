import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { Zap, Smile, Gem, Baby, Sparkles } from 'lucide-react'

export const TREATMENTS = [
  { label: 'Tooth Pain / Laser Root Canal', title: 'Single-Sitting Laser RCT', blurb: 'Microscopic precision, zero post-op discomfort.', Icon: Zap },
  { label: 'Invisible Aligners (3D Scan)', title: 'Clear Invisible Aligners', blurb: 'Digital 3D smile preview before you start.', Icon: Smile },
  { label: 'Dental Implants', title: 'Swiss & Titanium Implants', blurb: 'Permanent tooth replacement with lifetime warranty.', Icon: Gem },
  { label: 'Kids Dental Consultation', title: 'Painless Pediatric Care', blurb: 'Gentle, anxiety-free visits designed for kids.', Icon: Baby },
  { label: 'Ultrasonic Cleaning & Whitening', title: '', blurb: '', Icon: Sparkles },
]
const DAYS = ['Today', 'Tomorrow', 'This Weekend']
const SLOTS = ['10:30 AM', '1:30 PM', '5:30 PM', '7:30 PM']
const NAME_RE = /^[\p{L}][\p{L} .]{1,49}$/u // 2–50 chars: letters, spaces, dots
const MOBILE_RE = /^[6-9]\d{9}$/ // Indian mobile
const COOLDOWN_MS = 5000

const normName = v => v.replace(/\s+/g, ' ').trim()
const normMobile = v => v.replace(/[\s-]/g, '').replace(/^(\+91|91|0)(?=\d{10}$)/, '')

function dateStr(day) {
  const d = new Date()
  if (day === 'Tomorrow') d.setDate(d.getDate() + 1)
  if (day === 'This Weekend') d.setDate(d.getDate() + ((6 - d.getDay() + 7) % 7 || 7))
  return d.toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short' })
}

const Chip = ({ on, onClick, children }) => (
  <button type="button" className={'chip' + (on ? ' on' : '')} aria-pressed={on} onClick={onClick}>{children}</button>
)

export default function BookingOfferDeck({ s, treatment, setTreatment }) {
  const [day, setDay] = useState(DAYS[0])
  const [slot, setSlot] = useState(SLOTS[0])
  const [name, setName] = useState('')
  const [mobile, setMobile] = useState('')
  const [errs, setErrs] = useState({})
  const [pass, setPass] = useState(null)
  const [cooling, setCooling] = useState(false)
  const timer = useRef(null)
  useEffect(() => () => clearTimeout(timer.current), [])

  const confirm = () => {
    if (cooling) return
    const n = normName(name), m = normMobile(mobile), e = {}
    if (!NAME_RE.test(n)) e.name = 'Enter 2–50 characters: letters, spaces and dots only.'
    if (!MOBILE_RE.test(m)) e.mobile = 'Enter a valid 10-digit Indian mobile number.'
    setErrs(e)
    if (e.name || e.mobile) return

    const when = `${dateStr(day)}, ${slot}`, tr = TREATMENTS[treatment].label
    const text = [
      `Hi ${s.clinic}, I'd like to confirm my priority slot.`,
      'Booking ID: #DNT-842', `Name: ${n}`, `Mobile: ${m}`, `Treatment: ${tr}`, `When: ${when}`, `Offer: ${s.offer}`, `Area: ${s.area}`,
    ].join('\n')
    setPass({ name: n, when, tr, link: `https://wa.me/${s.phone}?text=${encodeURIComponent(text)}` })
    setCooling(true)
    timer.current = setTimeout(() => setCooling(false), COOLDOWN_MS)
  }

  return (
    <div className="deck glass">
      <div>
        <span className="tag">Priority Web Booking Privilege — Voucher Code SMILE2026 Auto-Applied</span>
        <h2 className="sec-h">Lock your free slot in 30 seconds</h2>
        <p style={{ color: 'var(--mut)', lineHeight: 1.6 }}>Your offer: {s.offer}. Pick a treatment and slot—we hold it for you.</p>
        {pass && (
          <motion.div initial={{ opacity: 0, scale: 0.85, rotate: -2 }} animate={{ opacity: 1, scale: 1, rotate: 0 }} transition={{ type: 'spring', stiffness: 220, damping: 16 }} style={{ marginTop: 22 }}>
            <div className="pass">
              <b>DIGITAL APPOINTMENT PASS · #DNT-842</b><hr />
              <p>Clinic: {s.clinic}</p><p>Patient: {pass.name}</p><p>Treatment: {pass.tr}</p><p>When: {pass.when}</p><hr />
              <p>🎁 {s.offer} (SMILE2026)</p>
            </div>
            <a className="wa" href={pass.link} target="_blank" rel="noopener noreferrer">Send Confirmation on WhatsApp</a>
          </motion.div>
        )}
      </div>
      <div>
        <div className="step">1 · Choose treatment</div>
        <div className="chips">{TREATMENTS.map((t, i) => <Chip key={t.label} on={i === treatment} onClick={() => setTreatment(i)}><t.Icon size={15} />{t.label}</Chip>)}</div>
        <div className="step">2 · Day &amp; slot</div>
        <div className="chips">{DAYS.map(d => <Chip key={d} on={d === day} onClick={() => setDay(d)}>{d}</Chip>)}</div>
        <div className="chips" style={{ marginTop: 8 }}>{SLOTS.map(x => <Chip key={x} on={x === slot} onClick={() => setSlot(x)}>{x}</Chip>)}</div>
        <div className="step">3 · Your details</div>
        <input placeholder="Patient name" autoComplete="name" maxLength={60} value={name} onChange={e => setName(e.target.value)}
          aria-invalid={!!errs.name} aria-describedby={errs.name ? 'e-name' : undefined} />
        {errs.name && <p className="err" id="e-name" role="alert">{errs.name}</p>}
        <input placeholder="Mobile number" inputMode="tel" autoComplete="tel" maxLength={16} value={mobile} onChange={e => setMobile(e.target.value)}
          aria-invalid={!!errs.mobile} aria-describedby={errs.mobile ? 'e-mobile' : undefined} />
        {errs.mobile && <p className="err" id="e-mobile" role="alert">{errs.mobile}</p>}
        <button type="button" className="cta" style={{ width: '100%', marginTop: 6 }} disabled={cooling} onClick={confirm}>
          {cooling ? 'Pass generated ✓' : 'Confirm Free Priority Slot'}
        </button>
      </div>
    </div>
  )
}
