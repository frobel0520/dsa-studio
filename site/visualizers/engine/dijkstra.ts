import type { GraphNode } from './types'

export interface WeightedEdge {
  from: number
  to: number
  weight: number
}

export interface DijkstraStep {
  nodes: GraphNode[]
  edges: WeightedEdge[]
  currentNode: number | null
  activeEdge: WeightedEdge | null
  settled: number[]
  dist: Record<number, number>
  pq: Array<{ node: number; cost: number }>
  codeLine: number
  description: string
}

export const DIJKSTRA_PSEUDOCODE = [
  'dist = {v: inf}; dist[start] = 0; pq = [(0, start)]',
  'while pq:',
  '    d, u = heappop(pq)          # 取出目前距離最短的節點',
  '    if d > dist[u]: continue    # 跳過過時的堆項目',
  '    for v, w in adj[u]:',
  '        if d + w < dist[v]:     # 鬆弛（Relaxation）',
  '            dist[v] = d + w; heappush(pq, (dist[v], v))'
]

export function generateDijkstraSteps(
  nodes: GraphNode[],
  edges: WeightedEdge[],
  startNodeId: number
): DijkstraStep[] {
  const adj: Record<number, Array<{ to: number; weight: number }>> = {}
  const dist: Record<number, number> = {}
  for (const n of nodes) {
    adj[n.id] = []
    dist[n.id] = Number.POSITIVE_INFINITY
  }
  for (const e of edges) {
    adj[e.from].push({ to: e.to, weight: e.weight })
  }

  const labelOf = (id: number): string =>
    nodes.find((n) => n.id === id)?.label ?? String(id)

  dist[startNodeId] = 0
  const pq: Array<{ node: number; cost: number }> = [{ node: startNodeId, cost: 0 }]
  const settled = new Set<number>()
  const steps: DijkstraStep[] = []

  const snap = (
    currentNode: number | null,
    activeEdge: WeightedEdge | null,
    codeLine: number,
    description: string
  ) => {
    steps.push({
      nodes,
      edges,
      currentNode,
      activeEdge,
      settled: Array.from(settled),
      dist: { ...dist },
      pq: [...pq].sort((a, b) => a.cost - b.cost || a.node - b.node),
      codeLine,
      description
    })
  }

  snap(
    startNodeId,
    null,
    0,
    `初始化起點 ${labelOf(startNodeId)} 距離為 0，其餘節點為 ∞，將 (0, ${labelOf(startNodeId)}) 推入 Min-Heap。`
  )

  while (pq.length > 0) {
    pq.sort((a, b) => a.cost - b.cost || a.node - b.node)
    const { node: u, cost: d } = pq.shift()!

    if (d > dist[u]) {
      snap(
        u,
        null,
        3,
        `彈出 (${d}, ${labelOf(u)})，但已有更短路徑 dist[${labelOf(u)}] = ${dist[u]}，略過過時項目。`
      )
      continue
    }

    settled.add(u)
    snap(
      u,
      null,
      2,
      `從 Priority Queue 取出最小距離節點 ${labelOf(u)}（dist = ${d}），正式鎖定其最短路徑。`
    )

    for (const { to: v, weight: w } of adj[u]) {
      const candidate = d + w
      const edge: WeightedEdge = { from: u, to: v, weight: w }
      if (candidate < dist[v]) {
        const old = Number.isFinite(dist[v]) ? String(dist[v]) : '∞'
        dist[v] = candidate
        pq.push({ node: v, cost: candidate })
        snap(
          u,
          edge,
          6,
          `鬆弛成功！${labelOf(u)} → ${labelOf(v)}（權重 ${w}）：${d} + ${w} = ${candidate} < ${old}，更新 dist[${labelOf(v)}] = ${candidate} 並入堆。`
        )
      } else {
        snap(
          u,
          edge,
          5,
          `檢查邊 ${labelOf(u)} → ${labelOf(v)}（權重 ${w}）：${d} + ${w} = ${candidate} 不比目前 dist[${labelOf(v)}] = ${dist[v]} 短，不更新。`
        )
      }
    }
  }

  snap(
    null,
    null,
    1,
    `Dijkstra 完成！從 ${labelOf(startNodeId)} 出發的最短距離已全部鎖定。`
  )

  return steps
}
