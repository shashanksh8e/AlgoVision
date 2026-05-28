import { useMemo, useState } from 'react'
import { generateDijkstraSteps, getDefaultWeightedGraph } from '../../utils/generators/dijkstra'
import { useVisualizationPlayer } from '../../hooks/useVisualizationPlayer'
import VisualizationControls from './VisualizationControls'
import GraphCanvas from './GraphCanvas'

export default function DijkstraViz({ onProgress }) {
  const [startNode, setStartNode] = useState('A')
  const [key, setKey] = useState(0)

  const steps = useMemo(() => {
    const g = getDefaultWeightedGraph()
    g.start = startNode
    return generateDijkstraSteps(g)
  }, [startNode, key])

  const player = useVisualizationPlayer(steps, () => onProgress?.(100, true))
  const step = player.currentStep

  return (
    <div className="space-y-4">
      <div className="glass rounded-2xl p-4 flex gap-3 items-center">
        <label className="text-sm text-gray-400">Source</label>
        <select value={startNode} onChange={(e) => setStartNode(e.target.value)} className="input-field w-24">
          {['A', 'B', 'C', 'D', 'E', 'F'].map((n) => (
            <option key={n} value={n}>
              {n}
            </option>
          ))}
        </select>
        <button className="btn-primary" onClick={() => { setKey((k) => k + 1); player.restart(); onProgress?.(10, false) }}>
          Reset
        </button>
      </div>

      <div className="glass rounded-2xl p-4 min-h-[340px]">
        <GraphCanvas
          nodes={step?.nodes ?? []}
          edges={step?.edges ?? []}
          visited={step?.finalized ?? []}
          current={step?.current}
          dist={step?.dist}
          finalized={step?.finalized ?? []}
          relax={step?.relax}
          edgeWeights
        />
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
