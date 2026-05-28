import { NavLink } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  LayoutDashboard,
  Home,
  LogIn,
  LogOut,
  Sparkles,
  BarChart3,
  Search,
  GitBranch,
  Route,
  ArrowUpDown,
  Layers,
  Zap,
  ListOrdered,
} from 'lucide-react'
import { useAuth } from '../../context/AuthContext'
import { ALGORITHMS } from '../../data/algorithms'

const iconMap = {
  bars: BarChart3,
  split: ArrowUpDown,
  quick: Zap,
  select: ListOrdered,
  insert: Layers,
  search: Search,
  network: GitBranch,
  route: Route,
}

export default function Sidebar() {
  const { isAuthenticated, user, logout } = useAuth()

  const linkClass = ({ isActive }) =>
    `flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 ${
      isActive
        ? 'bg-accent/20 text-accent-light border border-accent/30'
        : 'text-gray-400 hover:text-white hover:bg-white/5'
    }`

  return (
    <aside className="hidden lg:flex flex-col w-64 min-h-screen glass border-r border-white/5 p-4">
      <NavLink to="/" className="flex items-center gap-2 px-2 py-4 mb-6">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-accent to-indigo-600 flex items-center justify-center shadow-glow">
          <Sparkles className="w-5 h-5 text-white" />
        </div>
        <span className="font-display font-bold text-xl gradient-text">AlgoVision</span>
      </NavLink>

      <nav className="flex-1 space-y-1">
        <NavLink to="/" end className={linkClass}>
          <Home className="w-4 h-4" />
          Home
        </NavLink>
        {isAuthenticated && (
          <NavLink to="/dashboard" className={linkClass}>
            <LayoutDashboard className="w-4 h-4" />
            Dashboard
          </NavLink>
        )}

        <p className="px-4 pt-6 pb-2 text-xs font-semibold text-gray-500 uppercase tracking-wider">
          Algorithms
        </p>
        {ALGORITHMS.map((algo) => {
          const Icon = iconMap[algo.icon] || BarChart3
          return (
            <NavLink key={algo.id} to={`/learn/${algo.id}`} className={linkClass}>
              <Icon className="w-4 h-4" />
              {algo.title}
            </NavLink>
          )
        })}
      </nav>

      <div className="pt-4 border-t border-white/5">
        {isAuthenticated ? (
          <div className="space-y-2">
            <p className="px-4 text-sm text-gray-400 truncate">Hi, {user?.username}</p>
            <button
              onClick={logout}
              className="flex items-center gap-3 w-full px-4 py-2.5 rounded-xl text-sm text-gray-400 hover:text-coral hover:bg-white/5"
            >
              <LogOut className="w-4 h-4" />
              Sign out
            </button>
          </div>
        ) : (
          <NavLink to="/login" className={linkClass}>
            <LogIn className="w-4 h-4" />
            Sign in
          </NavLink>
        )}
      </div>
    </aside>
  )
}
