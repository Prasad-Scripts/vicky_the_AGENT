import { motion } from 'framer-motion'
import type { MotionStyle } from 'framer-motion'
import type { ChatStatus } from '../hooks/useChat'

type AudioWaveformProps = {
  status: ChatStatus
}

const bars = Array.from({ length: 49 }, (_, index) => {
  const distance = Math.abs(index - 24) / 24
  const wave = Math.sin(index * 0.71) * 0.18 + Math.cos(index * 0.29) * 0.13
  return {
    height: Math.round(13 + (1 - distance) * 27 + wave * 20),
    peak: (1 - distance * 0.45 + Math.abs(wave)) * 1.18,
    delay: (index % 11) * -0.13,
  }
})

export default function AudioWaveform({ status }: AudioWaveformProps) {
  return (
    <div className={`waveform waveform--${status}`} aria-label={`Waveform ${status}`} role="img">
      {bars.map((bar, index) => (
        <motion.span
          className="waveform__bar"
          key={index}
          style={{
            height: `${bar.height}px`,
            '--wave-peak': bar.peak,
            '--wave-delay': `${bar.delay}s`,
          } as MotionStyle}
          aria-hidden="true"
        />
      ))}
    </div>
  )
}
