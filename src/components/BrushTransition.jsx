import { forwardRef, useImperativeHandle, useRef } from 'react'
import { motion, useAnimation } from 'framer-motion'

const Wave = ({ fill, d }) => (
  <svg viewBox="0 0 1200 90" preserveAspectRatio="none"><path fill={fill} d={d} /></svg>
)
const D1 = 'M0 0H1200V30C1130 80 1070 10 1000 50S880 85 800 40 690 10 600 55 480 85 400 40 290 15 200 55 70 70 0 30Z'
const D2 = 'M0 0H1200V40C1120 80 1060 20 980 55S860 80 780 35 680 20 590 60 470 80 380 40 280 25 190 60 60 75 0 40Z'
const IDLE_Y = '-130%' // far enough that the wave edge can never peek over the navbar

// usage: ref.current.go('booking-offer-hub')
export default forwardRef(function BrushTransition(_, ref) {
  const a = useAnimation()
  const b = useAnimation()
  const root = useRef(null)
  const busy = useRef(false)

  useImperativeHandle(ref, () => ({
    async go(id) {
      const jump = () => document.getElementById(id)?.scrollIntoView()
      if (busy.current) return
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) return jump()
      busy.current = true
      root.current.style.visibility = 'visible'
      const t = { duration: 0.325, ease: [0.76, 0, 0.24, 1] }
      try {
        await Promise.all([a.start({ y: '0%', transition: t }), b.start({ y: '0%', transition: { ...t, delay: 0.07 } })])
        jump()
        await Promise.all([a.start({ y: '100%', transition: t }), b.start({ y: '100%', transition: { ...t, delay: 0.07 } })])
      } finally {
        a.set({ y: IDLE_Y }); b.set({ y: IDLE_Y })
        root.current.style.visibility = 'hidden'
        busy.current = false
      }
    },
  }), [a, b])

  return (
    <div className="brush" ref={root} aria-hidden="true">
      <motion.div initial={{ y: IDLE_Y }} animate={a} style={{ background: '#1E5FD8' }}><Wave fill="#1E5FD8" d={D1} /></motion.div>
      <motion.div initial={{ y: IDLE_Y }} animate={b} style={{ background: '#BFE3FF', opacity: 0.85 }}><Wave fill="#BFE3FF" d={D2} /></motion.div>
    </div>
  )
})
