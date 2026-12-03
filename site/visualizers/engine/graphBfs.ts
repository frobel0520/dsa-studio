import type { GraphEdge, GraphNode } from './types'

export interface GraphBfsStep {
  nodes: GraphNode[]
  edges: GraphEdge[]
  currentNode: number | null
  activeEdge: GraphEdge | null
  queue: number[]
  visited: number[]
  distances: Record<number, number>
  traversalOrder: number[]
  codeLine: number
  description: string
}

export const GRAPH_BFS_PSEUDOCODE = [
  'queue = deque([start]); visited = {start}; dist[start] = 0',
  'while queue:',
  '    u = queue.popleft(); order.append(u)',
  '    for v in adj[u]:',
  '        if v not in visited:',
  '            visited.add(v); dist[v] = dist[u] + 1',
  '            queue.append(v)'
]

export function generateGraphBfsSteps(
  nodes: GraphNode[],
  edges: GraphEdge[],
  startNodeId: number
): GraphBfsStep[] {
  const adj: Record<number, number[]> = {}
  for (const node of nodes) adj[node.id] = []
  for (const { from, to } of edges) {
    adj[from].push(to)
    adj[to].push(from)
  }
  for (const key of Object.keys(adj)) {
    adj[Number(key)].sort((a, b) => a - b)
  }

  const labelOf = (id: number): string =>
    nodes.find((n) => n.id === id)?.label ?? String(id)

  const queue: number[] = [startNodeId]
  const visited = new Set<number>([startNodeId])
  const distances: Record<number, number> = { [startNodeId]: 0 }
  const traversalOrder: number[] = []
  const steps: GraphBfsStep[] = []

  const snapshot = (
    partial: Omit<
      GraphBfsStep,
      'nodes' | 'edges' | 'queue' | 'visited' | 'distances' | 'traversalOrder'
    >
  ): void => {
    steps.push({
      nodes,
      edges,
      queue: [...queue],
      visited: Array.from(visited),
      distances: { ...distances },
      traversalOrder: [...traversalOrder],
      ...partial
    })
  }

  snapshot({
    currentNode: startNodeId,
    activeEdge: null,
    codeLine: 0,
    description: `起點 ${labelOf(startNodeId)} 入佇列，標記為已拜訪且最短步數 dist = 0。`
  })

  while (queue.length > 0) {
    const u = queue.shift()!
    traversalOrder.push(u)

    snapshot({
      currentNode: u,
      activeEdge: null,
      codeLine: 2,
      description: `從佇列前端彈出 ${labelOf(u)}（dist = ${distances[u]}），開始逐層展開其鄰居。`
    })

    for (const v of adj[u]) {
      if (visited.has(v)) continue
      visited.add(v)
      distances[v] = distances[u] + 1
      queue.push(v)

      snapshot({
        currentNode: u,
        activeEdge: { from: u, to: v },
        codeLine: 6,
        description: `發現未拜訪鄰居 ${labelOf(v)}：設定 dist[${labelOf(v)}] = ${distances[v]} 並推入 Queue 尾端。`
      })
    }
  }

  snapshot({
    currentNode: null,
    activeEdge: null,
    codeLine: 1,
    description: `BFS 完成！佇列已空，逐層走訪順序：${traversalOrder.map(labelOf).join(' → ')}。`
  })

  return steps
}
