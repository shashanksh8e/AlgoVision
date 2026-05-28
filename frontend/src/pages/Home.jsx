import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, Sparkles, Zap, BookOpen, BarChart3 } from 'lucide-react'
import { ALGORITHMS } from '../data/algorithms'

const features = [
  { icon: Zap, title: 'Real-time visuals', desc: 'Smooth animations with step-by-step tracing' },
  { icon: BookOpen, title: 'Expert explanations', desc: 'Beginner-friendly guides with dry runs & complexity' },
  { icon: BarChart3, title: 'Track progress', desc: 'Dashboard with completed topics & recent views' },
]

export default function Home() {
  return (
    <div className="max-w-6xl mx-auto">
      <motion.section
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center py-12 md:py-20"
      >
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass text-sm text-accent-light mb-6">
          <Sparkles className="w-4 h-4" />
          Premium DSA learning platform
        </div>
        <h1 className="font-display text-4xl md:text-6xl font-bold mb-6 leading-tight">
          Learn algorithms with{' '}
          <span className="gradient-text">stunning visuals</span>
        </h1>
        <p className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto mb-8">
          AlgoVision combines cinematic animations, crystal-clear explanations, and progress tracking
          so you master data structures & algorithms the intuitive way.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <Link to="/learn/bubble-sort" className="btn-primary inline-flex items-center gap-2">
            Start learning <ArrowRight className="w-4 h-4" />
          </Link>
          <Link to="/dashboard" className="btn-ghost inline-flex items-center gap-2">
            View dashboard
          </Link>
        </div>
      </motion.section>

      <section className="grid md:grid-cols-3 gap-6 mb-16">
        {features.map((f, i) => (
          <motion.div
            key={f.title}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 + i * 0.1 }}
            className="glass-hover rounded-2xl p-6"
          >
            <f.icon className="w-8 h-8 text-accent-light mb-4" />
            <h3 className="font-display font-semibold text-lg mb-2">{f.title}</h3>
            <p className="text-gray-400 text-sm">{f.desc}</p>
          </motion.div>
        ))}
      </section>

      <h2 className="font-display text-2xl font-bold mb-6">Featured algorithms</h2>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {ALGORITHMS.map((algo, i) => (
          <motion.div
            key={algo.id}
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.06 }}
          >
            <Link to={`/learn/${algo.id}`} className="block glass-hover rounded-2xl p-6 h-full group">
              <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${algo.color} mb-4 opacity-90 group-hover:scale-110 transition-transform`} />
              <span className="text-xs text-gray-500 uppercase tracking-wide">{algo.category}</span>
              <h3 className="font-display font-semibold text-xl mt-1 mb-2 group-hover:text-accent-light transition-colors">
                {algo.title}
              </h3>
              <p className="text-gray-400 text-sm">{algo.description}</p>
              <span className="inline-flex items-center gap-1 mt-4 text-sm text-accent-light">
                Explore <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
              </span>
            </Link>
          </motion.div>
        ))}
      </div>
    </div>
  )
}
