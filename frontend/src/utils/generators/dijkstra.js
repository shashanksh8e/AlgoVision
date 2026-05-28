const DEFAULT_WEIGHTED_GRAPH = {
  nodes: [
    { id: 'A', x: 80, y: 200 },
    { id: 'B', x: 240, y: 100 },
    { id: 'C', x: 240, y: 300 },
    { id: 'D', x: 400, y: 200 },
    { id: 'E', x: 560, y: 120 },
    { id: 'F', x: 560, y: 280 },
  ],
  edges: [
    { from: 'A', to: 'B', weight: 4 },
    { from: 'A', to: 'C', weight: 2 },
    { from: 'B', to: 'D', weight: 5 },
    { from: 'C', to: 'B', weight: 1 },
    { from: 'C', to: 'D', weight: 8 },
    { from: 'D', to: 'E', weight: 2 },
    { from: 'D', to: 'F', weight: 6 },
    { from: 'E', to: 'F', weight: 3 },
  ],
  start: 'A',
}

export function getDefaultWeightedGraph() {
  return JSON.parse(JSON.stringify(DEFAULT_WEIGHTED_GRAPH))
}

export function generateDijkstraSteps(graph = DEFAULT_WEIGHTED_GRAPH) {
  const { nodes, edges, start } = graph
  const dist = {}
  const finalized = new Set()
  nodes.forEach((n) => {
    dist[n.id] = n.id === start ? 0 : Infinity
  })

  const steps = []
  steps.push({
    nodes,
    edges,
    dist: { ...dist },
    finalized: [],
    current: null,
    message: `Initialize distances from ${start}`,
  })

  const adj = {}
  nodes.forEach((n) => {
    adj[n.id] = []
  })
  edges.forEach((e) => {
    adj[e.from].push({ to: e.to, weight: e.weight })
    adj[e.to].push({ to: e.from, weight: e.weight })
  })

  while (finalized.size < nodes.length) {
    let u = null
    let minD = Infinity
    for (const n of nodes) {
      if (!finalized.has(n.id) && dist[n.id] < minD) {
        minD = dist[n.id]
        u = n.id
      }
    }
    if (u === null || minD === Infinity) break

    finalized.add(u)
    steps.push({
      nodes,
      edges,
      dist: { ...dist },
      finalized: [...finalized],
      current: u,
      message: `Select node ${u} with distance ${dist[u]}`,
    })

    for (const { to: v, weight } of adj[u]) {
      if (finalized.has(v)) continue
      const alt = dist[u] + weight
      if (alt < dist[v]) {
        const prev = dist[v]
        dist[v] = alt
        steps.push({
          nodes,
          edges,
          dist: { ...dist },
          finalized: [...finalized],
          current: u,
          relax: { from: u, to: v, weight },
          message: `Relax ${u}→${v}: ${prev === Infinity ? '∞' : prev} → ${alt}`,
        })
      }
    }
  }

  steps.push({
    nodes,
    edges,
    dist: { ...dist },
    finalized: nodes.map((n) => n.id),
    current: null,
    done: true,
    message: 'All shortest distances computed',
  })
  return steps
}
