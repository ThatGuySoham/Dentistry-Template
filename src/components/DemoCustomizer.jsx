import { useState } from 'react'
import { Settings } from 'lucide-react'
import { getFlags, stripUnsafe, LIMITS } from '../utils/sanitizeParams.js'

const FIELDS = [['clinic', 'Clinic'], ['area', 'Area'], ['doctor', 'Doctor'], ['offer', 'Offer']]

// Presenter-only: renders nothing unless the URL has ?edit=1 (and never with ?clean=1).
export default function DemoCustomizer({ s, setS }) {
  const [{ edit, clean }] = useState(() => getFlags(location.search))
  const [open, setOpen] = useState(false)
  if (!edit || clean) return null
  return (
    <>
      {open && (
        <div className="pop glass">
          {FIELDS.map(([k, label]) => (
            <div key={k}>
              <label htmlFor={'c-' + k}>{label}</label>
              <input id={'c-' + k} value={s[k]} maxLength={LIMITS[k]}
                onChange={e => setS({ ...s, [k]: stripUnsafe(e.target.value).slice(0, LIMITS[k]) })} />
            </div>
          ))}
        </div>
      )}
      <button className="gear glass" aria-label="Customize demo" onClick={() => setOpen(o => !o)}><Settings size={18} /></button>
    </>
  )
}
