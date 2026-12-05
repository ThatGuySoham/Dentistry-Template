import { motion, useScroll, useTransform } from 'framer-motion'

// variant "hero" = blue + peach blobs, "treat" = sky + peach blobs
export default function PolymorphicBlobs({ variant = 'hero' }) {
  const { scrollY } = useScroll()
  const y1 = useTransform(scrollY, [0, 1500], [0, 180])
  const y2 = useTransform(scrollY, [0, 1500], [0, -120])
  const hero = variant === 'hero'
  return (
    <>
      <motion.div className="blob" style={{ y: y1, width: 'min(620px,90vw)', height: 'min(560px,80vw)', left: hero ? '-10%' : 'auto', right: hero ? 'auto' : '-8%', top: hero ? '-5%' : 0,
        background: 'linear-gradient(135deg,rgba(56,189,248,.22),rgba(30,95,216,.16))' }} />
      <motion.div className="blob" style={{ y: y2, width: 'min(460px,70vw)', height: 'min(420px,60vw)', right: '-8%', bottom: 0, animationDelay: '-5s',
        background: 'rgba(255,154,92,.16)' }} />
    </>
  )
}
