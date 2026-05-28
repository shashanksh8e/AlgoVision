import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { generateLinearSearchSteps, parseArrayInput } from '../../utils/generators/linearSearch'
import { useVisualizationPlayer } from '../../hooks/useVisualizationPlayer'
import VisualizationControls from './VisualizationControls'

export default function LinearSearchViz({ onProgress }) {
  const [input, setInput] = useState('4, 2, 7, 1, 9, 3')
  const [target, setTarget] = useState('7')
  const [key, setKey] = useState(0)
  const steps = useMemo(() => {
    const arr = parseArrayInput(input, [4, 2, 7, 1, 9, 3])
    return generateLinearSearchSteps(arr, parseInt(target, 10) || 7)
  }, [input, target, key])
  const player = useVisualizationPlayer(steps, () => onProgress?.(100, true))
  const step = player.currentStep

  const cellColor = (i) => {
    if (step?.found && step.current === i) return '#34d399'
    if (step?.current === i) return '#fbbf24'
    if (step?.scanned?.includes(i)) return '#374151'
    return '#6366f1'
  }

  return (
    <div className="space-y-4">
      <div className="glass rounded-2xl p-4 grid sm:grid-cols-3 gap-3">
        <input className="input-field font-mono text-sm sm:col-span-2" value={input} onChange={(e) => setInput(e.target.value)} />
        <input className="input-field font-mono text-sm" value={target} onChange={(e) => setTarget(e.target.value)} placeholder="Target" />
        <button className="btn-primary sm:col-span-3" onClick={() => { player.restart(); setKey((k) => k + 1); onProgress?.(10, false) }}>Apply & Search</button>
      </div>
      <div className="glass rounded-2xl p-8 min-h-[200px] flex flex-wrap items-center justify-center gap-3">
        {step?.array?.map((val, i) => (
          <motion.div
            key={`${key}-${i}`}
            animate={{ scale: step.current === i ? 1.1 : 1, backgroundColor: cellColor(i) }}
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
