import { motion } from 'framer-motion'
import { Sparkles } from 'lucide-react'
import type { Message } from '../hooks/useChat'

export default function ChatMessage({ message }: { message: Message }) {
  const isVicky = message.role === 'vicky'

  return (
    <motion.article
      className={`chat-message chat-message--${message.role}`}
      initial={{ opacity: 0, y: 12, filter: 'blur(5px)' }}
      animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      transition={{ duration: 0.42, ease: 'easeOut' }}
      aria-label={isVicky ? 'Vicky says' : 'You said'}
    >
      {isVicky && <Sparkles className="chat-message__mark" size={13} aria-hidden="true" />}
      <p>{message.text}</p>
    </motion.article>
  )
}
