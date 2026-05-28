import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { generateSelectionSortSteps, parseArrayInput } from '../../utils/generators/selectionSort'
import { useVisualizationPlayer } from '../../hooks/useVisualizationPlayer'
import VisualizationControls from './VisualizationControls'

export default function SelectionSortViz({ onProgress }) {
  const [input, setInput] = useState('29, 10, 14, 37, 13')
  const [key, setKey] = useState(0)
  const steps = useMemo(() => generateSelectionSortSteps(parseArrayInput(input, [29, 10, 14, 37, 13])), [input, key])
  const player = useVisualizationPlayer(steps, () => onProgress?.(100, true))
  const step = player.currentStep
  const maxVal = Math.max(...(step?.array ?? [1]), 1)

  const barColor = (i) => {
    if (step?.sorted?.includes(i)) return '#34d399'
    if (step?.swapping?.includes(i)) return '#f472b6'
    if (step?.minIdx === i) return '#22d3ee'
    if (step?.comparing?.includes(i) || step?.current === i) return '#fbbf24'
    return '#6366f1'
  }

  return (
    <div className="space-y-4">
      <div className="glass rounded-2xl p-4 flex flex-col sm:flex-row gap-3">
        <input className="input-field flex-1 font-mono text-sm" value={input} onChange={(e) => setInput(e.target.value)} />
        <button onClick={() => { player.restart(); setKey((k) => k + 1); onProgress?.(10, false) }} className="btn-primary">Apply Input</button>
      </div>
      <div className="glass rounded-2xl p-6 min-h-[280px] flex items-end justify-center gap-1.5 md:gap-2">
        {step?.array?.map((val, i) => (
          <motion.div
            key={`${key}-${i}`}
            layout
            animate={{ height: `${(val / maxVal) * 200 + 24}px`, backgroundColor: barColor(i) }}
            transition={{ type: 'spring', stiffness: 300, damping: 28 }}
            className="w-8 md:w-10 rounded-t-lg flex items-end justify-center pb-2"
          >
            <span className="text-[10px] md:text-xs font-bold text-white">{val}</span>
          </motion.div>
        ))}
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
