import { motion } from 'framer-motion'

export default function TypingIndicator() {
  return (
    <motion.div
      className="typing-indicator"
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -4 }}
      aria-label="Vicky is thinking"
      role="status"
    >
      <span className="typing-indicator__mark" aria-hidden="true" />
      <span>VICKY IS THINKING</span>
      <span className="typing-indicator__dots" aria-hidden="true">
        <i /><i /><i />
      </span>
    </motion.div>
  )
}
