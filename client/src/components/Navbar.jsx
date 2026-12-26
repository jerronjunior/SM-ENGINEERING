import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { HiMenuAlt3, HiX } from 'react-icons/hi'
import { MAIN_LINKS, QUOTE_LINK } from '../data/navigation'

const links = MAIN_LINKS

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const location = useLocation()

  const isActive = (to) =>
    to === '/' ? location.pathname === '/' : location.pathname.startsWith(to)

  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="sticky top-0 z-50 bg-brand-blue/90 backdrop-blur-md border-b border-brand-green/20 shadow-lg shadow-black/20"
    >
      <nav className="container mx-auto px-4 flex items-center justify-between h-16">
        <Link to="/" className="flex items-center gap-3 hover:opacity-80 transition">
          <img src="/logo-mark.webp" alt="" width="474" height="264" className="h-11 w-auto rounded-lg bg-white p-0.5" />
          <div>
            <p className="text-sm font-bold text-white leading-tight">SM DESIGN</p>
            <p className="text-xs font-semibold text-gray-400 tracking-widest">ENGINEERING</p>
          </div>
        </Link>

        <ul className="hidden lg:flex items-center gap-6">
          {links.map(({ to, label }) => (
            <li key={to}>
              <Link
                to={to}
                className={`text-sm font-medium transition-colors relative ${isActive(to) ? 'text-brand-green-accent' : 'text-gray-300 hover:text-white'}`}
              >
                {label}
              </Link>
            </li>
          ))}
          <li>
            <Link to={QUOTE_LINK.to} className="px-4 py-2.5 rounded-lg bg-brand-green text-white text-sm font-semibold hover:bg-brand-green-light transition-colors">{QUOTE_LINK.label}</Link>
          </li>
        </ul>

        <button
          type="button"
          className="lg:hidden p-2 text-gray-300 hover:text-white"
          onClick={() => setOpen(!open)}
          aria-label="Menu"
          aria-expanded={open}
        >
          {open ? <HiX size={24} /> : <HiMenuAlt3 size={24} />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-brand-blue-light border-t border-brand-green/20"
          >
            <ul className="container mx-auto px-4 py-4 flex flex-col gap-2">
              {[...links, QUOTE_LINK].map(({ to, label }) => (
                <li key={to}>
                  <Link
                    to={to}
                    onClick={() => setOpen(false)}
                    className={`block py-2 font-medium ${isActive(to) ? 'text-brand-green-accent' : 'text-gray-300'}`}
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  )
}
