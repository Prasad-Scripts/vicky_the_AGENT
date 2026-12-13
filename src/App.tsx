import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import AudioWaveform from './components/AudioWaveform'
import ChatInterface from './components/ChatInterface'
import CreatorSection from './components/CreatorSection'
import Navbar from './components/Navbar'
import { useChat } from './hooks/useChat'
import { useTheme } from './hooks/useTheme'

const statusLabels = {
  idle: 'SYSTEM ONLINE',
  listening: 'LISTENING',
  processing: 'PROCESSING',
  speaking: 'RESPONDING',
} as const

export default function App() {
  const { theme, toggleTheme } = useTheme()
  const { messages, status, isTyping, sendMessage, simulateListening } = useChat(theme)
  const [creatorOpen, setCreatorOpen] = useState(false)
  const [creatorSequence, setCreatorSequence] = useState(0)
  const [chatOpen, setChatOpen] = useState(false)

  useEffect(() => {
    const handleShortcuts = (event: KeyboardEvent) => {
      if (!event.ctrlKey || event.altKey || event.shiftKey) return

      const key = event.key.toLowerCase()
      if (key === 'h') {
        event.preventDefault()
        if (!event.repeat) toggleTheme()
      } else if (key === 'j' && !creatorOpen) {
        event.preventDefault()
        if (!event.repeat) setChatOpen(true)
      }
    }

    window.addEventListener('keydown', handleShortcuts)
    return () => window.removeEventListener('keydown', handleShortcuts)
  }, [creatorOpen, toggleTheme])

  const openCreator = () => {
    setCreatorSequence((sequence) => sequence + 1)
    setCreatorOpen(true)
  }

  return (
    <main className="app-shell" id="home">
      <motion.div
        className="ambient ambient--top"
        animate={{ opacity: theme === 'blue' ? 0.72 : 0.58, scale: theme === 'blue' ? 1 : 1.08 }}
        transition={{ duration: 2.5, ease: [0.22, 1, 0.36, 1] }}
        aria-hidden="true"
      />
      <div className="ambient ambient--bottom" aria-hidden="true" />
      <div className="grain" aria-hidden="true" />
      <Navbar onOpenCreator={openCreator} />

      <section className={`hero hero--${status}`} aria-label="Vicky agent status">
        <motion.div
          className="hero__eyebrow"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.25 }}
        >
          <span className="hero__eyebrow-line" />
          <span>PERSONAL INTELLIGENCE</span>
          <span className="hero__eyebrow-line" />
        </motion.div>
        <motion.h1
          className="hero__title"
          initial={{ opacity: 0, y: 14, filter: 'blur(8px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{ duration: 1, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
        >
          VICKY
        </motion.h1>
        <motion.p
          className="hero__subtitle"
          initial={{ opacity: 0, letterSpacing: '0.9em' }}
          animate={{ opacity: 1, letterSpacing: '0.56em' }}
          transition={{ duration: 1.1, delay: 0.65, ease: 'easeOut' }}
        >
          THE AGENT
        </motion.p>
        <AudioWaveform status={status} />
        <motion.div
          className="system-status"
          key={status}
          initial={{ opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.28 }}
          aria-live="polite"
        >
          <span className={`system-status__dot${status !== 'idle' ? ' system-status__dot--active' : ''}`} />
          <span>{statusLabels[status]}</span>
          <span className="system-status__divider">/</span>
          <span>V.01</span>
        </motion.div>
      </section>

      <AnimatePresence>
        {chatOpen && (
          <ChatInterface
            messages={messages}
            status={status}
            isTyping={isTyping}
            onSend={sendMessage}
            onMic={simulateListening}
          />
        )}
      </AnimatePresence>

      <AnimatePresence mode="sync">
        {creatorOpen && (
          <CreatorSection key={creatorSequence} onBack={() => setCreatorOpen(false)} />
        )}
      </AnimatePresence>
    </main>
  )
}
