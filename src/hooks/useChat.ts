import { useCallback, useEffect, useRef, useState } from 'react'
import type { Theme } from './useTheme'

export type Message = {
  id: number
  role: 'user' | 'vicky'
  text: string
}

export type ChatStatus = 'idle' | 'listening' | 'processing' | 'speaking'

const replies: Record<Theme, string[]> = {
  blue: [
    'Good evening. How can I assist you today?',
    "Certainly. I'll take care of that.",
    'Your request has been processed.',
    'Is there anything else you need?',
  ],
  red: [
    'Seriously? You need my help with that?',
    "Fine. I'll handle it.",
    'You could have done that yourself, but here we are.',
    'Anything else, or can I finally rest?',
  ],
}

export function useChat(theme: Theme) {
  const [messages, setMessages] = useState<Message[]>([])
  const [status, setStatus] = useState<ChatStatus>('idle')
  const [isTyping, setIsTyping] = useState(false)
  const nextId = useRef(0)
  const timers = useRef<number[]>([])
  const statusTimer = useRef<number | null>(null)
  const activeTheme = useRef(theme)
  activeTheme.current = theme

  useEffect(
    () => () => {
      timers.current.forEach(window.clearTimeout)
    },
    [],
  )

  const schedule = useCallback((callback: () => void, delay: number) => {
    const timer = window.setTimeout(() => {
      timers.current = timers.current.filter((pendingTimer) => pendingTimer !== timer)
      callback()
    }, delay)
    timers.current.push(timer)
    return timer
  }, [])

  const sendMessage = useCallback(
    (rawText: string) => {
      const text = rawText.trim()
      if (!text || isTyping) return

      if (statusTimer.current !== null) {
        window.clearTimeout(statusTimer.current)
        timers.current = timers.current.filter((timer) => timer !== statusTimer.current)
        statusTimer.current = null
      }

      setMessages((current) => [...current, { id: nextId.current++, role: 'user', text }])
      setStatus('processing')
      setIsTyping(true)

      schedule(() => {
        setStatus('speaking')
        setMessages((current) => [
          ...current,
          {
            id: nextId.current++,
            role: 'vicky',
            text:
              replies[activeTheme.current][
                Math.floor(Math.random() * replies[activeTheme.current].length)
              ],
          },
        ])
        setIsTyping(false)
        statusTimer.current = schedule(() => {
          statusTimer.current = null
          setStatus('idle')
        }, 1500)
      }, 1100 + Math.min(text.length * 18, 1100))
    },
    [isTyping, schedule],
  )

  const simulateListening = useCallback(() => {
    if (status !== 'idle' || isTyping) return
    setStatus('listening')
    statusTimer.current = schedule(() => {
      statusTimer.current = null
      setStatus('idle')
    }, 2200)
  }, [isTyping, schedule, status])

  return { messages, status, isTyping, sendMessage, simulateListening }
}
