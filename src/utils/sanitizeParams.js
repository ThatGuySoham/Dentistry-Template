// Every value that arrives via URL (or the live customizer) passes through here
// before it reaches the DOM, a tel: link or a WhatsApp URL.
export const DEFAULTS = {
  clinic: 'APEX DENTAL STUDIO',
  area: 'Ramapuram, Chennai',
  doctor: 'Dr. R. Karthik, MDS',
  offer: 'Free Digital Checkup + ₹1,000 Off Aligners & Whitening',
  phone: '919876543210',
}
export const LIMITS = { clinic: 42, area: 36, doctor: 40, offer: 75 }

const TAGS = /<[^>]*>?/g // HTML tags, including unterminated ones
const BAD = /[<>{}[\]\\`]/g // angle brackets, braces, brackets, backslash, backtick
// control chars + zero-width + bidi override characters (used to visually spoof text)
const HIDDEN = /[\u0000-\u001F\u007F-\u009F\u200B-\u200F\u202A-\u202E\u2066-\u2069\uFEFF]/g
const PHONE_RE = /^91[6-9]\d{9}$/

/** Strip unsafe characters only (safe to use while the user is still typing). */
export const stripUnsafe = v => String(v ?? '').replace(TAGS, '').replace(BAD, '').replace(HIDDEN, '')

const tidy = v => stripUnsafe(v).replace(/\s+/g, ' ').trim()

function clip(v, max) {
  const chars = Array.from(v)
  return chars.length > max ? chars.slice(0, max - 1).join('').trimEnd() + '…' : v
}

export function sanitizeField(key, raw) {
  return clip(tidy(raw), LIMITS[key]) || DEFAULTS[key]
}

export function sanitizePhone(raw) {
  const digits = String(raw ?? '').replace(/\D/g, '')
  return PHONE_RE.test(digits) ? digits : DEFAULTS.phone
}

export function sanitizeSettings(s) {
  return {
    clinic: sanitizeField('clinic', s.clinic),
    area: sanitizeField('area', s.area),
    doctor: sanitizeField('doctor', s.doctor),
    offer: sanitizeField('offer', s.offer),
    phone: sanitizePhone(s.phone),
  }
}

export function readParams(search) {
  const q = new URLSearchParams(search)
  return sanitizeSettings({ clinic: q.get('clinic'), area: q.get('area'), doctor: q.get('doctor'), offer: q.get('offer'), phone: q.get('phone') })
}

export function getFlags(search) {
  const q = new URLSearchParams(search)
  return { edit: q.get('edit') === '1', clean: q.get('clean') === '1' }
}

export const pageTitle = s => `${s.clinic} | Digital Smile & Dental Care — ${s.area}`
