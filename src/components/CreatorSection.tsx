import { motion } from 'framer-motion'
import { ArrowLeft } from 'lucide-react'

type CreatorSectionProps = {
  onBack: () => void
}

export default function CreatorSection({ onBack }: CreatorSectionProps) {
  return (
    <motion.section
      className="creator-screen"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 1.25, ease: [0.76, 0, 0.24, 1] }}
      aria-label="Creator credits"
    >
      <motion.div
        className="creator-screen__glow"
        initial={{ opacity: 0, scale: 0.78 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 5.2, delay: 0.7, ease: 'easeOut' }}
      />
      <motion.button
        type="button"
        className="creator-screen__back"
        onClick={onBack}
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.62 }}
        whileHover={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.8 }}
      >
        <ArrowLeft size={15} strokeWidth={1.5} />
        <span>BACK</span>
      </motion.button>

      <motion.div
        className="creator-title"
        initial={{ scale: 1.12 }}
        animate={{ scale: 1 }}
        transition={{ duration: 7.2, ease: [0.18, 0.65, 0.25, 1] }}
      >
        <motion.h1
          initial={{ opacity: 0, filter: 'blur(12px)', letterSpacing: '0.5em' }}
          animate={{ opacity: 1, filter: 'blur(0px)', letterSpacing: '0.28em' }}
          transition={{ duration: 2.3, delay: 1.35, ease: 'easeOut' }}
        >
          VICKY
        </motion.h1>
        <motion.p
          className="creator-title__agent"
          initial={{ opacity: 0, y: 12, letterSpacing: '0.65em' }}
          animate={{ opacity: 1, y: 0, letterSpacing: '0.48em' }}
          transition={{ duration: 1.9, delay: 3.25, ease: 'easeOut' }}
        >
          THE AGENT
        </motion.p>
        <motion.p
          className="creator-title__credit"
          initial={{ opacity: 0, y: 7 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 2, delay: 4.8, ease: 'easeOut' }}
        >
          <strong>A- ADVANCED AGENT WITH AUTONOMOUS INTELLIGENCE</strong>
        </motion.p>
      </motion.div>
    </motion.section>
  )
}
