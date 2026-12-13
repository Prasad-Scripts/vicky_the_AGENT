import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUp, Mic } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import type { FormEvent } from 'react'
import type { ChatStatus, Message } from '../hooks/useChat'
import ChatMessage from './ChatMessage'
import TypingIndicator from './TypingIndicator'

type ChatInterfaceProps = {
  messages: Message[]
  status: ChatStatus
  isTyping: boolean
  onSend: (text: string) => void
  onMic: () => void
}

export default function ChatInterface({
  messages,
  status,
  isTyping,
  onSend,
  onMic,
}: ChatInterfaceProps) {
  const [draft, setDraft] = useState('')
  const listRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: 'smooth' })
  }, [messages, isTyping])

  useEffect(() => {
    inputRef.current?.focus()
  }, [])

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!draft.trim() || isTyping) return
    onSend(draft)
    setDraft('')
  }

  return (
    <motion.section
      className="chat-dock"
      aria-label="Chat with Vicky"
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 14 }}
      transition={{ duration: 0.32, ease: 'easeOut' }}
    >
      <div className="chat-history" ref={listRef} aria-live="polite">
        <AnimatePresence initial={false}>
          {messages.map((message) => <ChatMessage key={message.id} message={message} />)}
        </AnimatePresence>
        <AnimatePresence>{isTyping && <TypingIndicator />}</AnimatePresence>
      </div>
      <form className="composer" onSubmit={handleSubmit}>
        <button
          className={`composer__mic${status === 'listening' ? ' composer__mic--active' : ''}`}
          type="button"
          aria-label={status === 'listening' ? 'Listening simulation active' : 'Simulate listening'}
          onClick={onMic}
          title="Simulate listening"
        >
          <Mic size={17} strokeWidth={1.7} />
        </button>
        <input
          ref={inputRef}
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
          placeholder="Talk to Vicky..."
          aria-label="Message Vicky"
          autoComplete="off"
          disabled={isTyping}
        />
        <span className="composer__hint">↵</span>
        <button
          className="composer__send"
          type="submit"
          disabled={!draft.trim() || isTyping}
          aria-label="Send message"
        >
          <ArrowUp size={17} strokeWidth={2} />
        </button>
      </form>
      <p className="chat-footnote">A LOCAL SIMULATION · NO AUDIO IS RECORDED</p>
    </motion.section>
  )
}
