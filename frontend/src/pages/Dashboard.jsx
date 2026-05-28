import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Trophy, TrendingUp, Clock, CheckCircle2 } from 'lucide-react'
import { progressApi } from '../api/client'
import { ALGORITHMS, getAlgorithm } from '../data/algorithms'
import { useAuth } from '../context/AuthContext'

export default function Dashboard() {
  const { isAuthenticated } = useAuth()
  const [stats, setStats] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!isAuthenticated) {
      setLoading(false)
      return
    }
    progressApi
      .dashboard()
      .then(({ data }) => setStats(data))
      .catch(() => setStats(null))
      .finally(() => setLoading(false))
  }, [isAuthenticated])

  if (!isAuthenticated) {
    return (
      <div className="max-w-lg mx-auto text-center py-20 glass rounded-3xl p-8">
        <h2 className="font-display text-2xl font-bold mb-4">Sign in to track progress</h2>
        <p className="text-gray-400 mb-6">Save completed algorithms and view your learning dashboard.</p>
        <Link to="/login" className="btn-primary">
          Sign in
        </Link>
      </div>
    )
  }

  if (loading) {
    return <div className="text-center py-20 text-gray-400">Loading dashboard...</div>
  }

  const progressMap = Object.fromEntries((stats?.progress_by_algorithm ?? []).map((p) => [p.algorithm_id, p]))

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="font-display text-3xl md:text-4xl font-bold gradient-text mb-2">Your Dashboard</h1>
        <p className="text-gray-400">Track your DSA learning journey</p>
      </motion.div>

      <div className="grid sm:grid-cols-3 gap-6">
        {[
          { icon: TrendingUp, label: 'Overall progress', value: `${stats?.overall_progress ?? 0}%`, color: 'text-accent-light' },
          { icon: CheckCircle2, label: 'Completed', value: `${stats?.completed_count ?? 0} / ${stats?.total_algorithms ?? 5}`, color: 'text-mint' },
          { icon: Trophy, label: 'Algorithms', value: stats?.total_algorithms ?? 5, color: 'text-amber-400' },
        ].map((card, i) => (
          <motion.div
            key={card.label}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08 }}
            className="glass rounded-2xl p-6"
          >
            <card.icon className={`w-8 h-8 ${card.color} mb-3`} />
            <p className="text-gray-500 text-sm">{card.label}</p>
            <p className="font-display text-3xl font-bold mt-1">{card.value}</p>
          </motion.div>
        ))}
      </div>

      <section className="glass rounded-2xl p-6">
        <h2 className="font-display text-xl font-semibold mb-6">Progress by algorithm</h2>
        <div className="space-y-4">
          {ALGORITHMS.map((algo) => {
            const p = progressMap[algo.id]
            const percent = p?.progress_percent ?? 0
            return (
              <Link key={algo.id} to={`/learn/${algo.id}`} className="block group">
                <div className="flex justify-between text-sm mb-1">
                  <span className="group-hover:text-accent-light transition-colors">{algo.title}</span>
                  <span className="text-gray-500">
                    {p?.completed ? '✓ Complete' : `${percent}%`}
                  </span>
                </div>
                <div className="h-2 rounded-full bg-white/5 overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${percent}%` }}
                    className={`h-full rounded-full bg-gradient-to-r ${algo.color}`}
                  />
                </div>
              </Link>
            )
          })}
        </div>
      </section>

      {stats?.recent_views?.length > 0 && (
        <section className="glass rounded-2xl p-6">
          <h2 className="font-display text-xl font-semibold mb-4 flex items-center gap-2">
            <Clock className="w-5 h-5 text-gray-400" />
            Recently viewed
          </h2>
          <div className="flex flex-wrap gap-3">
            {stats.recent_views.map((r) => {
              const algo = getAlgorithm(r.algorithm_id)
              return (
                <Link
                  key={r.algorithm_id + r.viewed_at}
                  to={`/learn/${r.algorithm_id}`}
                  className="px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-sm transition-colors"
                >
                  {algo?.title ?? r.algorithm_id}
                </Link>
              )
            })}
          </div>
        </section>
      )}
    </div>
  )
}
