import type { GraphDfsStep, GraphEdge, GraphNode } from './types'

export const GRAPH_DFS_PSEUDOCODE = [
  'function dfs(u):',
  '  visited.add(u); order.append(u)',
  '  for v in adj[u]:',
  '    if v in visited: continue',
  '    dfs(v)  // 沿邊深入並推入 Call Stack',
  '  // 鄰居探索完畢，從 Call Stack 回溯'
]

export function generateGraphDfsSteps(
  nodes: GraphNode[],
  edges: GraphEdge[],
  startNodeId: number,
  directed = false
): GraphDfsStep[] {
  const adj: Record<number, number[]> = {}
  for (const node of nodes) {
    adj[node.id] = []
  }
  for (const { from, to } of edges) {
    adj[from].push(to)
    if (!directed) {
      adj[to].push(from)
    }
  }
  for (const key of Object.keys(adj)) {
    adj[Number(key)].sort((a, b) => a - b)
  }

  const labelOf = (id: number): string =>
    nodes.find((n) => n.id === id)?.label ?? String(id)

  const visited = new Set<number>()
  const callStack: number[] = []
  const traversalOrder: number[] = []
  const exploredEdges: GraphEdge[] = []
  const steps: GraphDfsStep[] = []

  const snapshot = (
    partial: Omit<
      GraphDfsStep,
      'nodes' | 'edges' | 'directed' | 'visited' | 'exploredEdges' | 'callStack' | 'traversalOrder'
    >
  ): void => {
    steps.push({
      nodes,
      edges,
      directed,
      visited: Array.from(visited),
      exploredEdges: exploredEdges.map((e) => ({ ...e })),
      callStack: [...callStack],
      traversalOrder: [...traversalOrder],
      ...partial
    })
  }

  snapshot({
    currentNode: null,
    checkingEdge: null,
    activeTreeEdge: null,
    backtrackEdge: null,
    codeLine: 0,
    description: `準備從節點 ${labelOf(startNodeId)} 開始深度優先搜尋（DFS）。`
  })

  function dfs(u: number, parentEdge: GraphEdge | null): void {
    callStack.push(u)
    visited.add(u)
    traversalOrder.push(u)

    snapshot({
      currentNode: u,
      checkingEdge: null,
      activeTreeEdge: parentEdge,
      backtrackEdge: null,
      codeLine: 1,
      description: `進入 dfs(${labelOf(u)})：推入 Call Stack、標記 ${labelOf(u)} 為已拜訪，加入走訪順序。`
    })

    for (const v of adj[u]) {
      if (visited.has(v)) {
        snapshot({
          currentNode: u,
          checkingEdge: { from: u, to: v },
          activeTreeEdge: null,
          backtrackEdge: null,
          codeLine: 3,
          description: `檢查鄰居 ${labelOf(u)} → ${labelOf(v)}：節點 ${labelOf(v)} 已在 visited 中，略過以避免無窮迴圈。`
        })
        continue
      }

      const edge: GraphEdge = { from: u, to: v }
      exploredEdges.push(edge)

      snapshot({
        currentNode: u,
        checkingEdge: null,
        activeTreeEdge: edge,
        backtrackEdge: null,
        codeLine: 4,
        description: `鄰居 ${labelOf(v)} 尚未拜訪，沿邊 ${labelOf(u)} → ${labelOf(v)} 深入遞迴呼叫 dfs(${labelOf(v)})。`
      })

      dfs(v, edge)

      snapshot({
        currentNode: u,
        checkingEdge: null,
        activeTreeEdge: null,
        backtrackEdge: { from: v, to: u },
        codeLine: 2,
        description: `從 ${labelOf(v)} 回溯回到 ${labelOf(u)}，繼續檢查 ${labelOf(u)} 剩下的鄰居。`
      })
    }

    callStack.pop()
    snapshot({
      currentNode: callStack.length > 0 ? callStack[callStack.length - 1] : null,
      checkingEdge: null,
      activeTreeEdge: null,
      backtrackEdge: parentEdge ? { from: parentEdge.to, to: parentEdge.from } : null,
      codeLine: 5,
      description: `節點 ${labelOf(u)} 的所有鄰居都已探索完畢，將 ${labelOf(u)} 彈出 Call Stack。`
    })
  }

  dfs(startNodeId, null)

  snapshot({
    currentNode: null,
    checkingEdge: null,
    activeTreeEdge: null,
    backtrackEdge: null,
    codeLine: 0,
    description: `DFS 完成！從 ${labelOf(startNodeId)} 出發的走訪順序為：${traversalOrder.map(labelOf).join(' → ')}。`
  })

  return steps
}
