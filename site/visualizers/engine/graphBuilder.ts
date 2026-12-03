import type { GraphBuildStep, GraphEdge, GraphNode } from './types'

export const GRAPH_BUILD_PSEUDOCODE = [
  'adjList = { v: [] for v in nodes }',
  'adjMatrix = zeros(V, V)',
  'for (u, v) in edges:',
  '  adjList[u].append(v); adjMatrix[u][v] = 1',
  '  if not directed:',
  '    adjList[v].append(u); adjMatrix[v][u] = 1'
]

function cloneAdjList(
  source: Record<number, number[]>
): Record<number, number[]> {
  const copy: Record<number, number[]> = {}
  for (const key of Object.keys(source)) {
    const numKey = Number(key)
    copy[numKey] = [...source[numKey]]
  }
  return copy
}

function cloneMatrix(matrix: number[][]): number[][] {
  return matrix.map((row) => [...row])
}

export function generateGraphBuildSteps(
  nodes: GraphNode[],
  edges: GraphEdge[],
  directed: boolean
): GraphBuildStep[] {
  const count = nodes.length
  const adjList: Record<number, number[]> = {}
  for (const node of nodes) {
    adjList[node.id] = []
  }
  const adjMatrix: number[][] = Array.from({ length: count }, () =>
    Array.from({ length: count }, () => 0)
  )
  const addedEdges: GraphEdge[] = []
  const steps: GraphBuildStep[] = []

  const labelOf = (id: number): string =>
    nodes.find((n) => n.id === id)?.label ?? String(id)

  steps.push({
    nodes,
    directed,
    allEdges: edges,
    addedEdges: [],
    activeEdge: null,
    adjacencyList: cloneAdjList(adjList),
    adjacencyMatrix: cloneMatrix(adjMatrix),
    highlightedCells: [],
    highlightedListKeys: [],
    codeLine: 0,
    description: `初始化 ${count} 個節點的空鄰接表與 ${count}×${count} 全零鄰接矩陣（模式：${directed ? '有向圖' : '無向圖'}）。`
  })

  for (const edge of edges) {
    const { from, to } = edge
    addedEdges.push({ from, to })

    if (!adjList[from].includes(to)) {
      adjList[from].push(to)
      adjList[from].sort((a, b) => a - b)
    }
    adjMatrix[from][to] = 1

    const highlightedCells: Array<[number, number]> = [[from, to]]
    const highlightedListKeys: number[] = [from]

    if (!directed) {
      if (!adjList[to].includes(from)) {
        adjList[to].push(from)
        adjList[to].sort((a, b) => a - b)
      }
      adjMatrix[to][from] = 1
      highlightedCells.push([to, from])
      if (to !== from) {
        highlightedListKeys.push(to)
      }
    }

    steps.push({
      nodes,
      directed,
      allEdges: edges,
      addedEdges: addedEdges.map((e) => ({ ...e })),
      activeEdge: { from, to },
      adjacencyList: cloneAdjList(adjList),
      adjacencyMatrix: cloneMatrix(adjMatrix),
      highlightedCells,
      highlightedListKeys,
      codeLine: directed ? 3 : 5,
      description: directed
        ? `加入有向邊 ${labelOf(from)} → ${labelOf(to)}：只在 adjList[${labelOf(from)}] 加入 ${labelOf(to)}，並將 matrix[${from}][${to}] 設為 1。`
        : `加入無向邊 ${labelOf(from)} — ${labelOf(to)}：雙向更新鄰接表（${labelOf(from)} 與 ${labelOf(to)}），並對稱設定 matrix[${from}][${to}] 與 matrix[${to}][${from}] 為 1。`
    })
  }

  steps.push({
    nodes,
    directed,
    allEdges: edges,
    addedEdges: addedEdges.map((e) => ({ ...e })),
    activeEdge: null,
    adjacencyList: cloneAdjList(adjList),
    adjacencyMatrix: cloneMatrix(adjMatrix),
    highlightedCells: [],
    highlightedListKeys: [],
    codeLine: 2,
    description: `建圖完成！共建立 ${edges.length} 條${directed ? '有向' : '無向'}邊。注意稀疏圖用鄰接表省空間 O(V+E)，稠密圖或需 O(1) 查邊時用鄰接矩陣 O(V²)。`
  })

  return steps
}
