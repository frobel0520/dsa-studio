export interface ArrayItem {
  id: string
  value: number
}

export interface QuickSortStep {
  items: ArrayItem[]
  low: number | null
  high: number | null
  pivotIndex: number | null
  i: number | null
  j: number | null
  comparing: [number, number] | null
  swapping: [number, number] | null
  sortedIds: string[]
  codeLine: number
  description: string
}

export interface GraphNode {
  id: number
  label: string
  x: number
  y: number
}

export interface GraphEdge {
  from: number
  to: number
}

export interface GraphBuildStep {
  nodes: GraphNode[]
  directed: boolean
  allEdges: GraphEdge[]
  addedEdges: GraphEdge[]
  activeEdge: GraphEdge | null
  adjacencyList: Record<number, number[]>
  adjacencyMatrix: number[][]
  highlightedCells: Array<[number, number]>
  highlightedListKeys: number[]
  codeLine: number
  description: string
}

export interface GraphDfsStep {
  nodes: GraphNode[]
  edges: GraphEdge[]
  directed: boolean
  currentNode: number | null
  checkingEdge: GraphEdge | null
  activeTreeEdge: GraphEdge | null
  backtrackEdge: GraphEdge | null
  visited: number[]
  exploredEdges: GraphEdge[]
  callStack: number[]
  traversalOrder: number[]
  codeLine: number
  description: string
}
