import { Play, Pause, RotateCcw, SkipForward } from 'lucide-react'
import { motion } from 'framer-motion'

export default function VisualizationControls({
  isPlaying,
  onPlay,
  onPause,
  onRestart,
  onStep,
  speed,
  onSpeedChange,
  stepInfo,
  disabled,
}) {
  return (
    <div className="glass rounded-2xl p-4 space-y-4">
      <div className="flex flex-wrap items-center gap-3">
        {!isPlaying ? (
          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={onPlay}
            disabled={disabled}
            className="btn-primary flex items-center gap-2 disabled:opacity-50"
          >
            <Play className="w-4 h-4" />
            Play
          </motion.button>
        ) : (
          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={onPause}
            className="btn-primary flex items-center gap-2 bg-amber-600 hover:shadow-amber-500/30"
          >
            <Pause className="w-4 h-4" />
            Pause
          </motion.button>
        )}
        <button onClick={onStep} disabled={disabled || isPlaying} className="btn-ghost flex items-center gap-2 disabled:opacity-40">
          <SkipForward className="w-4 h-4" />
          Step
        </button>
        <button onClick={onRestart} className="btn-ghost flex items-center gap-2">
          <RotateCcw className="w-4 h-4" />
          Restart
        </button>
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center gap-4">
        <label className="flex items-center gap-3 text-sm text-gray-400 flex-1">
          <span className="whitespace-nowrap">Speed</span>
          <input
            type="range"
            min={1}
            max={100}
            value={speed}
            onChange={(e) => onSpeedChange(Number(e.target.value))}
            className="flex-1 accent-accent h-2 rounded-lg"
          />
          <span className="text-white w-8">{speed}%</span>
        </label>
      </div>

      {stepInfo && (
        <p className="text-sm text-gray-400 border-t border-white/5 pt-3 font-mono">{stepInfo}</p>
      )}
    </div>
  )
}
