import { motion } from 'framer-motion'

type NavbarProps = {
  onOpenCreator: () => void
}

export default function Navbar({ onOpenCreator }: NavbarProps) {
  return (
    <header className="navbar">
      <a className="navbar__brand" href="#home" aria-label="Vicky home">
        <span>VICKY</span>
        <span className="navbar__brand-subtitle">THE AGENT</span>
      </a>
      <nav className="navbar__actions" aria-label="Main navigation">
        <motion.button
          className="creator-trigger"
          type="button"
          onClick={onOpenCreator}
          whileTap={{ scale: 0.96 }}
        >
          CREATOR <span aria-hidden="true">↗</span>
        </motion.button>
      </nav>
    </header>
  )
}
