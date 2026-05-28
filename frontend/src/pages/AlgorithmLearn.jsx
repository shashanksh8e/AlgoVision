import { useCallback, useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ChevronLeft, PlayCircle, BookOpen } from 'lucide-react'
import { getAlgorithm } from '../data/algorithms'
import { VISUALIZERS } from '../components/viz'
import ExplanationPanel from '../components/learn/ExplanationPanel'
import { progressApi } from '../api/client'
import { useAuth } from '../context/AuthContext'

export default function AlgorithmLearn() {
  const { id } = useParams()
  const algo = getAlgorithm(id)
  const Visualizer = VISUALIZERS[id]
  const { isAuthenticated } = useAuth()
  const [tab, setTab] = useState('visualize')

  const saveProgress = useCallback(
    async (percent, completed) => {
      if (!isAuthenticated) return
      try {
        await progressApi.update({
          algorithm_id: id,
          progress_percent: percent,
          completed: !!completed,
        })
      } catch {
        /* ignore */
      }
    },
    [id, isAuthenticated]
  )

  useEffect(() => {
    if (isAuthenticated && id) {
      progressApi.recordView(id).catch(() => {})
      saveProgress(5, false)
    }
  }, [id, isAuthenticated, saveProgress])

  if (!algo || !Visualizer) {
    return (
      <div className="text-center py-20">
        <p className="text-gray-400 mb-4">Algorithm not found</p>
        <Link to="/" className="btn-ghost">
          Go home
        </Link>
      </div>
    )
  }

  return (
    <div className="max-w-7xl mx-auto">
      <Link to="/" className="inline-flex items-center gap-1 text-gray-400 hover:text-white text-sm mb-6">
        <ChevronLeft className="w-4 h-4" /> Back
      </Link>

      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
        <span className="text-xs uppercase tracking-wider text-gray-500">{algo.category} · {algo.difficulty}</span>
        <h1 className="font-display text-3xl md:text-4xl font-bold mt-1 mb-2">{algo.title}</h1>
        <p className="text-gray-400 max-w-2xl">{algo.description}</p>
      </motion.div>

      <div className="flex gap-2 mb-6">
        <button
          onClick={() => setTab('visualize')}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all ${
            tab === 'visualize' ? 'bg-accent/20 text-accent-light border border-accent/30' : 'text-gray-400 hover:bg-white/5'
          }`}
        >
          <PlayCircle className="w-4 h-4" />
          Visualize
        </button>
        <button
          onClick={() => setTab('learn')}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all ${
            tab === 'learn' ? 'bg-accent/20 text-accent-light border border-accent/30' : 'text-gray-400 hover:bg-white/5'
          }`}
        >
          <BookOpen className="w-4 h-4" />
          Learn
        </button>
      </div>

      {tab === 'visualize' ? (
        <motion.div key="viz" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <Visualizer onProgress={saveProgress} />
          {!isAuthenticated && (
            <p className="text-center text-sm text-gray-500 mt-4">
              <Link to="/signup" className="text-accent-light hover:underline">
                Sign up
              </Link>{' '}
              to save your progress
            </p>
          )}
        </motion.div>
      ) : (
        <motion.div key="learn" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <ExplanationPanel algorithmId={id} />
        </motion.div>
      )}
    </div>
  )
}
