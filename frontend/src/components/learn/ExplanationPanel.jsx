import { motion } from 'framer-motion'
import { BookOpen, Clock, Layers, CheckCircle2, XCircle, Lightbulb, ListOrdered } from 'lucide-react'
import { getAlgorithmContent } from '../../data/algorithms'

const fade = {
  initial: { opacity: 0, y: 12 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.35 },
}

function Card({ title, icon: Icon, children, className = '' }) {
  return (
    <motion.div {...fade} className={`glass rounded-2xl p-6 ${className}`}>
      <div className="flex items-center gap-2 mb-4">
        {Icon && <Icon className="w-5 h-5 text-accent-light" />}
        <h3 className="font-display font-semibold text-lg text-white">{title}</h3>
      </div>
      {children}
    </motion.div>
  )
}

export default function ExplanationPanel({ algorithmId }) {
  const content = getAlgorithmContent(algorithmId)
  if (!content) return null

  return (
    <div className="space-y-6">
      <Card title="What it does" icon={BookOpen}>
        <p className="text-gray-300 leading-relaxed">{content.what}</p>
      </Card>

      <Card title="Why we use it" icon={Lightbulb}>
        <p className="text-gray-300 leading-relaxed">{content.why}</p>
      </Card>

      <Card title="Real-world applications" icon={Layers}>
        <ul className="space-y-2">
          {content.applications.map((app, i) => (
            <motion.li
              key={i}
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.08 }}
              className="flex gap-2 text-gray-300"
            >
              <span className="text-mint mt-1">•</span>
              {app}
            </motion.li>
          ))}
        </ul>
      </Card>

      <Card title="Step-by-step (beginner)" icon={ListOrdered}>
        <ol className="space-y-3">
          {content.steps.map((step, i) => (
            <li key={i} className="flex gap-3">
              <span className="flex-shrink-0 w-7 h-7 rounded-lg bg-accent/20 text-accent-light text-sm font-bold flex items-center justify-center">
                {i + 1}
              </span>
              <span className="text-gray-300 pt-0.5">{step}</span>
            </li>
          ))}
        </ol>
      </Card>

      <Card title="Dry run example" icon={BookOpen} className="border border-mint/20">
        <p className="text-mint font-mono text-sm mb-3">Input: {content.dryRun.input}</p>
        <div className="space-y-2">
          {content.dryRun.trace.map((line, i) => (
            <p key={i} className="text-gray-400 text-sm font-mono bg-white/5 rounded-lg px-3 py-2">
              {line}
            </p>
          ))}
        </div>
      </Card>

      <Card title="Complexity" icon={Clock}>
        <div className="grid sm:grid-cols-2 gap-4">
          <div className="rounded-xl bg-white/5 p-4">
            <p className="text-xs text-gray-500 uppercase mb-2">Time</p>
            <p className="text-sm text-gray-300">
              Best: <span className="text-white font-mono">{content.complexity.time.best}</span>
            </p>
            <p className="text-sm text-gray-300">
              Average: <span className="text-white font-mono">{content.complexity.time.average}</span>
            </p>
            <p className="text-sm text-gray-300">
              Worst: <span className="text-white font-mono">{content.complexity.time.worst}</span>
            </p>
          </div>
          <div className="rounded-xl bg-white/5 p-4">
            <p className="text-xs text-gray-500 uppercase mb-2">Space</p>
            <p className="text-white font-mono text-lg">{content.complexity.space}</p>
          </div>
        </div>
      </Card>

      <div className="grid md:grid-cols-2 gap-6">
        <Card title="Advantages" icon={CheckCircle2}>
          <ul className="space-y-2">
            {content.pros.map((p, i) => (
              <li key={i} className="text-gray-300 text-sm flex gap-2">
                <CheckCircle2 className="w-4 h-4 text-mint flex-shrink-0 mt-0.5" />
                {p}
              </li>
            ))}
          </ul>
        </Card>
        <Card title="Disadvantages" icon={XCircle}>
          <ul className="space-y-2">
            {content.cons.map((c, i) => (
              <li key={i} className="text-gray-300 text-sm flex gap-2">
                <XCircle className="w-4 h-4 text-coral flex-shrink-0 mt-0.5" />
                {c}
              </li>
            ))}
          </ul>
        </Card>
      </div>
    </div>
  )
}
