import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { Menu, X, Sparkles } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { ALGORITHMS } from '../../data/algorithms'

export default function MobileNav() {
  const [open, setOpen] = useState(false)

  return (
    <header className="lg:hidden sticky top-0 z-50 glass border-b border-white/5 px-4 py-3 flex items-center justify-between">
      <Link to="/" className="flex items-center gap-2">
        <Sparkles className="w-6 h-6 text-accent-light" />
        <span className="font-display font-bold gradient-text">AlgoVision</span>
      </Link>
      <button onClick={() => setOpen(!open)} className="p-2 rounded-lg hover:bg-white/5">
        {open ? <X /> : <Menu />}
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="absolute top-full left-0 right-0 glass border-b border-white/10 p-4 max-h-[70vh] overflow-y-auto"
          >
            <NavLink to="/" onClick={() => setOpen(false)} className="block py-2 text-gray-300">
              Home
            </NavLink>
            <NavLink to="/dashboard" onClick={() => setOpen(false)} className="block py-2 text-gray-300">
              Dashboard
            </NavLink>
            {ALGORITHMS.map((a) => (
              <NavLink
                key={a.id}
                to={`/learn/${a.id}`}
                onClick={() => setOpen(false)}
                className="block py-2 text-gray-400 text-sm"
              >
                {a.title}
              </NavLink>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
