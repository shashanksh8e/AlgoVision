const DEFAULT_GRAPH = {
  nodes: [
    { id: 'A', x: 120, y: 180 },
    { id: 'B', x: 280, y: 80 },
    { id: 'C', x: 280, y: 280 },
    { id: 'D', x: 440, y: 140 },
    { id: 'E', x: 440, y: 220 },
    { id: 'F', x: 560, y: 180 },
  ],
  edges: [
    ['A', 'B'],
    ['A', 'C'],
    ['B', 'D'],
    ['C', 'E'],
    ['D', 'F'],
    ['E', 'F'],
    ['B', 'C'],
  ],
  start: 'A',
}

export function getDefaultGraph() {
  return JSON.parse(JSON.stringify(DEFAULT_GRAPH))
}

export function generateBfsSteps(graph = DEFAULT_GRAPH) {
  const { nodes, edges, start } = graph
  const adj = {}
  nodes.forEach((n) => {
    adj[n.id] = []
  })
  edges.forEach(([a, b]) => {
    if (!adj[a].includes(b)) adj[a].push(b)
    if (!adj[b].includes(a)) adj[b].push(a)
  })

  const steps = []
  const visited = new Set()
  const queue = [start]
  const order = []
  visited.add(start)

  steps.push({
    nodes,
    edges,
    visited: [],
    queue: [...queue],
    current: null,
    order: [],
    message: `Initialize BFS from ${start}`,
  })

  while (queue.length > 0) {
    const current = queue.shift()
    order.push(current)
    steps.push({
      nodes,
      edges,
      visited: [...visited],
      queue: [...queue],
      current,
      order: [...order],
      activeEdge: null,
      message: `Dequeue & visit ${current}`,
    })

    for (const neighbor of adj[current]) {
      if (!visited.has(neighbor)) {
        visited.add(neighbor)
        queue.push(neighbor)
        steps.push({
          nodes,
          edges,
          visited: [...visited],
          queue: [...queue],
          current,
          order: [...order],
          activeEdge: [current, neighbor],
          highlight: neighbor,
          message: `Enqueue unvisited neighbor ${neighbor}`,
        })
      }
    }
  }

  steps.push({
    nodes,
    edges,
    visited: [...visited],
    queue: [],
    current: null,
    order: [...order],
    done: true,
    message: `BFS complete: ${order.join(' → ')}`,
  })
  return steps
}
