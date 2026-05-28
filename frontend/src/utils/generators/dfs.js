import { getDefaultGraph } from './bfs'

export { getDefaultGraph }

export function generateDfsSteps(graph) {
  const g = graph || getDefaultGraph()
  const { nodes, edges, start } = g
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
  const stack = [start]
  const order = []

  steps.push({
    nodes,
    edges,
    visited: [],
    stack: [...stack],
    current: null,
    order: [],
    message: `Initialize DFS from ${start} (push to stack)`,
  })

  while (stack.length > 0) {
    const current = stack.pop()
    if (visited.has(current)) {
      steps.push({
        nodes,
        edges,
        visited: [...visited],
        stack: [...stack],
        current,
        order: [...order],
        message: `Skip ${current} — already visited`,
      })
      continue
    }
    visited.add(current)
    order.push(current)
    steps.push({
      nodes,
      edges,
      visited: [...visited],
      stack: [...stack],
      current,
      order: [...order],
      message: `Visit ${current}`,
    })

    const neighbors = [...adj[current]].reverse()
    for (const neighbor of neighbors) {
      if (!visited.has(neighbor)) {
        stack.push(neighbor)
        steps.push({
          nodes,
          edges,
          visited: [...visited],
          stack: [...stack],
          current,
          order: [...order],
          activeEdge: [current, neighbor],
          highlight: neighbor,
          message: `Push unvisited neighbor ${neighbor} onto stack`,
        })
      }
    }
  }

  steps.push({
    nodes,
    edges,
    visited: [...visited],
    stack: [],
    current: null,
    order: [...order],
    done: true,
    message: `DFS complete: ${order.join(' → ')}`,
  })
  return steps
}
