import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { generateBinarySearchSteps } from '../../utils/generators/binarySearch'
import { parseArrayInput } from '../../utils/generators/bubbleSort'
import { useVisualizationPlayer } from '../../hooks/useVisualizationPlayer'
import VisualizationControls from './VisualizationControls'

export default function BinarySearchViz({ onProgress }) {
  const [input, setInput] = useState('2, 5, 8, 12, 16, 23, 38')
  const [target, setTarget] = useState('16')
  const [key, setKey] = useState(0)

  const steps = useMemo(() => {
    const arr = parseArrayInput(input, [2, 5, 8, 12, 16, 23, 38]).sort((a, b) => a - b)
    const t = parseInt(target, 10) || 16
    return generateBinarySearchSteps(arr, t)
  }, [input, target, key])

  const player = useVisualizationPlayer(steps, () => onProgress?.(100, true))
  const step = player.currentStep

  const cellColor = (i) => {
    if (step?.found && step.mid === i) return '#34d399'
    if (step?.mid === i) return '#fbbf24'
    if (step?.eliminated?.includes(i)) return '#374151'
    if (step?.low != null && step?.high != null && i >= step.low && i <= step.high) return '#6366f1'
    return '#1f2937'
  }

  return (
    <div className="space-y-4">
      <div className="glass rounded-2xl p-4 grid sm:grid-cols-3 gap-3">
        <input className="input-field font-mono text-sm sm:col-span-2" value={input} onChange={(e) => setInput(e.target.value)} placeholder="Sorted array" />
        <input className="input-field font-mono text-sm" value={target} onChange={(e) => setTarget(e.target.value)} placeholder="Target" />
        <button
          className="btn-primary sm:col-span-3"
          onClick={() => { player.restart(); setKey((k) => k + 1); onProgress?.(10, false) }}
        >
          Apply & Search
        </button>
      </div>

      <div className="glass rounded-2xl p-8 min-h-[200px] flex flex-wrap items-center justify-center gap-3">
        {step?.array.map((val, i) => (
          <motion.div
            key={`${key}-${i}`}
            animate={{ scale: step.mid === i ? 1.1 : 1, backgroundColor: cellColor(i) }}
            className="w-14 h-14 rounded-xl flex items-center justify-center font-bold text-lg border border-white/10"
          >
            {val}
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
