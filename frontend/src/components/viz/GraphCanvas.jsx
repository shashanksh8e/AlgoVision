import { motion } from 'framer-motion'

export default function GraphCanvas({
  nodes,
  edges,
  visited = [],
  current = null,
  highlight = null,
  activeEdge = null,
  dist = null,
  finalized = [],
  relax = null,
  edgeWeights = false,
}) {
  const nodeMap = Object.fromEntries(nodes.map((n) => [n.id, n]))

  const edgeList = edges.map((e) => {
    if (typeof e[0] === 'string') return { from: e[0], to: e[1], weight: null }
    return e
  })

  return (
    <svg viewBox="0 0 640 360" className="w-full h-auto max-h-[360px]">
      {edgeList.map((e, idx) => {
        const a = nodeMap[e.from ?? e[0]]
        const b = nodeMap[e.to ?? e[1]]
        if (!a || !b) return null
        const from = e.from ?? e[0]
        const to = e.to ?? e[1]
        const isActive =
          (activeEdge && activeEdge[0] === from && activeEdge[1] === to) ||
          (activeEdge && activeEdge[0] === to && activeEdge[1] === from) ||
          (relax && ((relax.from === from && relax.to === to) || (relax.from === to && relax.to === from)))
        const midX = (a.x + b.x) / 2
        const midY = (a.y + b.y) / 2
        return (
          <g key={idx}>
            <motion.line
              x1={a.x}
              y1={a.y}
              x2={b.x}
              y2={b.y}
              stroke={isActive ? '#f472b6' : '#4b5563'}
              strokeWidth={isActive ? 3 : 2}
              animate={{ stroke: isActive ? '#f472b6' : '#4b5563' }}
            />
            {edgeWeights && e.weight != null && (
              <text x={midX} y={midY - 6} fill="#9ca3af" fontSize="11" textAnchor="middle">
                {e.weight}
              </text>
            )}
          </g>
        )
      })}
      {nodes.map((n) => {
        const isVisited = visited.includes(n.id)
        const isCurrent = current === n.id
        const isHighlight = highlight === n.id
        const isFinal = finalized.includes(n.id)
        let fill = '#312e81'
        if (isFinal) fill = '#34d399'
        else if (isCurrent) fill = '#fbbf24'
        else if (isHighlight) fill = '#f472b6'
        else if (isVisited) fill = '#6366f1'

        return (
          <g key={n.id}>
            <motion.circle
              cx={n.x}
              cy={n.y}
              r={isCurrent ? 28 : 24}
              fill={fill}
              stroke="rgba(255,255,255,0.2)"
              strokeWidth={2}
              animate={{ r: isCurrent ? 28 : 24 }}
              transition={{ type: 'spring', stiffness: 400 }}
            />
            <text x={n.x} y={n.y + 5} fill="white" fontSize="14" fontWeight="bold" textAnchor="middle">
              {n.id}
            </text>
            {dist && dist[n.id] !== undefined && (
              <text x={n.x} y={n.y + 38} fill="#a5b4fc" fontSize="10" textAnchor="middle">
                d={dist[n.id] === Infinity ? '∞' : dist[n.id]}
              </text>
            )}
          </g>
        )
      })}
    </svg>
  )
}
