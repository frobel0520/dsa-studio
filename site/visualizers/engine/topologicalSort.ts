import type { GraphEdge, GraphNode } from './types'

export interface TopoSortStep {
  nodes: GraphNode[]
  edges: GraphEdge[]
  currentNode: number | null
  activeEdge: GraphEdge | null
  indegree: Record<number, number>
  queue: number[]
  order: number[]
  codeLine: number
  description: string
}

export const TOPO_SORT_PSEUDOCODE = [
  'indegree = count incoming edges for each node',
  'queue = deque([v for v in nodes if indegree[v] == 0])',
  'while queue:',
  '    u = queue.popleft(); order.append(u)',
  '    for v in adj[u]:',
  '        indegree[v] -= 1',
  '        if indegree[v] == 0: queue.append(v)'
]

export function generateTopoSortSteps(
  nodes: GraphNode[],
  edges: GraphEdge[]
): TopoSortStep[] {
  const adj: Record<number, number[]> = {}
  const indegree: Record<number, number> = {}
  for (const n of nodes) {
    adj[n.id] = []
    indegree[n.id] = 0
  }
  for (const e of edges) {
    adj[e.from].push(e.to)
    indegree[e.to] += 1
  }
  for (const key of Object.keys(adj)) adj[Number(key)].sort((a, b) => a - b)

  const labelOf = (id: number) => nodes.find((n) => n.id === id)?.label ?? String(id)
  const queue = nodes.filter((n) => indegree[n.id] === 0).map((n) => n.id)
  const order: number[] = []
  const steps: TopoSortStep[] = []

  const snap = (
    currentNode: number | null,
    activeEdge: GraphEdge | null,
    codeLine: number,
    description: string
  ) => {
    steps.push({
      nodes,
      edges,
      currentNode,
      activeEdge,
      indegree: { ...indegree },
      queue: [...queue],
      order: [...order],
      codeLine,
      description
    })
  }

  snap(
    null,
    null,
    1,
    `統計每個節點的入度（前置條件數），將入度為 0 的節點 [${queue.map(labelOf).join(', ')}] 放入 Queue。`
  )

  while (queue.length > 0) {
    const u = queue.shift()!
    order.push(u)
    snap(
      u,
      null,
      3,
      `取出無前置依賴的 ${labelOf(u)} 加入拓撲順序，準備移除它對後續課程的限制。`
    )

    for (const v of adj[u]) {
      indegree[v] -= 1
      const becameZero = indegree[v] === 0
      if (becameZero) queue.push(v)
      snap(
        u,
        { from: u, to: v },
        becameZero ? 6 : 5,
        `移除邊 ${labelOf(u)} → ${labelOf(v)}：indegree[${labelOf(v)}] 降為 ${indegree[v]}${becameZero ? '（歸零！推入 Queue）' : ''}。`
      )
    }
  }

  const hasCycle = order.length < nodes.length
  snap(
    null,
    null,
    2,
    hasCycle
      ? `Queue 已空但只完成 ${order.length}/${nodes.length} 個節點 → 圖中存在循環依賴（Cycle）！`
      : `拓撲排序完成！合法修課順序：${order.map(labelOf).join(' → ')}。`
  )

  return steps
}
