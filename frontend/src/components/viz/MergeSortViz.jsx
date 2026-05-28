import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { generateMergeSortSteps } from '../../utils/generators/mergeSort'
import { parseArrayInput } from '../../utils/generators/bubbleSort'
import { useVisualizationPlayer } from '../../hooks/useVisualizationPlayer'
import VisualizationControls from './VisualizationControls'

export default function MergeSortViz({ onProgress }) {
  const [input, setInput] = useState('38, 27, 43, 3, 9, 82, 10')
  const [key, setKey] = useState(0)

  const steps = useMemo(() => generateMergeSortSteps(parseArrayInput(input, [38, 27, 43, 3, 9, 82, 10])), [input, key])
  const player = useVisualizationPlayer(steps, () => onProgress?.(100, true))
  const step = player.currentStep
  const maxVal = Math.max(...(step?.array ?? [1]), 1)

  const inRange = (i) => {
    if (step?.left == null || step?.right == null) return false
    return i >= step.left && i <= step.right
  }

  return (
    <div className="space-y-4">
      <div className="glass rounded-2xl p-4 flex flex-col sm:flex-row gap-3">
        <input className="input-field flex-1 font-mono text-sm" value={input} onChange={(e) => setInput(e.target.value)} />
        <button onClick={() => { player.restart(); setKey((k) => k + 1); onProgress?.(10, false) }} className="btn-primary">
          Apply Input
        </button>
      </div>

      <div className="glass rounded-2xl p-6 min-h-[280px] flex items-end justify-center gap-1.5 md:gap-2">
        {step?.array?.map((val, i) => {
          const active = step.highlight?.includes(i) || inRange(i)
          return (
            <motion.div
              key={`${key}-${i}`}
              layout
              animate={{
                height: `${(val / maxVal) * 200 + 24}px`,
                backgroundColor: step.phase === 'merged' && active ? '#34d399' : active ? '#22d3ee' : '#4f46e5',
                opacity: step.phase === 'split' && inRange(i) ? 1 : active ? 1 : 0.55,
              }}
              transition={{ type: 'spring', stiffness: 280, damping: 26 }}
              className="w-8 md:w-10 rounded-t-lg flex items-end justify-center pb-2"
            >
              <span className="text-[10px] md:text-xs font-bold text-white">{val}</span>
            </motion.div>
          )
        })}
      </div>

      <VisualizationControls
        isPlaying={player.isPlaying}
        onPlay={player.play}
        onPause={player.pause}
        onRestart={() => { player.restart(); onProgress?.(0, false) }}
        onStep={() => { player.step(); onProgress?.(Math.min(95, Math.round((player.stepIndex / steps.length) * 100)), false) }}
        speed={player.speed}
        onSpeedChange={player.setSpeed}
        stepInfo={step?.message}
      />
    </div>
  )
}
