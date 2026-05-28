import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { generateBubbleSortSteps, parseArrayInput } from '../../utils/generators/bubbleSort'
import { useVisualizationPlayer } from '../../hooks/useVisualizationPlayer'
import VisualizationControls from './VisualizationControls'

export default function BubbleSortViz({ onProgress }) {
  const [input, setInput] = useState('64, 34, 25, 12, 22, 11, 90')
  const [arrayKey, setArrayKey] = useState(0)

  const steps = useMemo(() => {
    const arr = parseArrayInput(input)
    return generateBubbleSortSteps(arr)
  }, [input, arrayKey])

  const player = useVisualizationPlayer(steps, () => onProgress?.(100, true))

  const step = player.currentStep
  const maxVal = Math.max(...(step?.array ?? [1]), 1)

  const applyInput = () => {
    player.restart()
    setArrayKey((k) => k + 1)
    onProgress?.(10, false)
  }

  return (
    <div className="space-y-4">
      <div className="glass rounded-2xl p-4 flex flex-col sm:flex-row gap-3">
        <input
          className="input-field flex-1 font-mono text-sm"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Comma-separated numbers (2-20)"
        />
        <button onClick={applyInput} className="btn-primary whitespace-nowrap">
          Apply Input
        </button>
      </div>

      <div className="glass rounded-2xl p-6 min-h-[280px] flex items-end justify-center gap-1.5 md:gap-2">
        {step?.array.map((val, i) => {
          const isCompare = step.comparing?.includes(i)
          const isSwap = step.swapping?.includes(i)
          const isSorted = step.sorted?.includes(i)
          return (
            <motion.div
              key={`${arrayKey}-${i}-${val}`}
              layout
              animate={{
                height: `${(val / maxVal) * 200 + 24}px`,
                backgroundColor: isSwap
                  ? '#f472b6'
                  : isCompare
                    ? '#fbbf24'
                    : isSorted
                      ? '#34d399'
                      : '#6366f1',
              }}
              transition={{ type: 'spring', stiffness: 300, damping: 28 }}
              className="w-8 md:w-10 rounded-t-lg flex items-end justify-center pb-2 shadow-lg"
            >
              <span className="text-[10px] md:text-xs font-bold text-white/90">{val}</span>
            </motion.div>
          )
        })}
      </div>

      <VisualizationControls
        isPlaying={player.isPlaying}
        onPlay={player.play}
        onPause={player.pause}
        onRestart={() => {
          player.restart()
          onProgress?.(0, false)
        }}
        onStep={() => {
          player.step()
          onProgress?.(Math.min(95, Math.round((player.stepIndex / steps.length) * 100)), false)
        }}
        speed={player.speed}
        onSpeedChange={player.setSpeed}
        stepInfo={step?.message}
        disabled={!steps.length}
      />
    </div>
  )
}
