export interface UnionFindStep {
  nodeCount: number
  parent: number[]
  rank: number[]
  activeEdge: [number, number] | null
  processedEdges: Array<[number, number]>
  cycleEdge: [number, number] | null
  components: number
  codeLine: number
  description: string
}

export const UNION_FIND_PSEUDOCODE = [
  'parent = list(range(n)); rank = [0] * n',
  'def find(x):',
  '    if parent[x] != x: parent[x] = find(parent[x])  # 路徑壓縮',
  '    return parent[x]',
  'def union(u, v):',
  '    ru, rv = find(u), find(v)',
  '    if ru == rv: return False   # 已同集合 → 偵測到環！',
  '    attach smaller rank root under larger rank root'
]

export function generateUnionFindSteps(
  nodeCount: number,
  edges: Array<[number, number]>
): UnionFindStep[] {
  const parent = Array.from({ length: nodeCount }, (_, i) => i)
  const rank = Array.from({ length: nodeCount }, () => 0)
  const processedEdges: Array<[number, number]> = []
  let components = nodeCount
  const steps: UnionFindStep[] = []

  const snap = (
    activeEdge: [number, number] | null,
    cycleEdge: [number, number] | null,
    codeLine: number,
    description: string
  ) => {
    steps.push({
      nodeCount,
      parent: [...parent],
      rank: [...rank],
      activeEdge,
      processedEdges: processedEdges.map((e) => [...e] as [number, number]),
      cycleEdge,
      components,
      codeLine,
      description
    })
  }

  function find(x: number): number {
    if (parent[x] !== x) {
      parent[x] = find(parent[x])
    }
    return parent[x]
  }

  snap(null, null, 0, `初始化 ${nodeCount} 個獨立集合，每個節點的 parent 指向自己，連通分量數 = ${components}。`)

  for (const [u, v] of edges) {
    const ru = find(u)
    const rv = find(v)
    if (ru === rv) {
      snap(
        [u, v],
        [u, v],
        6,
        `檢查邊 (${u}, ${v})：find(${u}) = find(${v}) = ${ru}，兩點已在同一個連通集合中 → 偵測到多餘邊（成環）！`
      )
      continue
    }

    if (rank[ru] < rank[rv]) {
      parent[ru] = rv
    } else if (rank[ru] > rank[rv]) {
      parent[rv] = ru
    } else {
      parent[rv] = ru
      rank[ru] += 1
    }
    components -= 1
    processedEdges.push([u, v])
    snap(
      [u, v],
      null,
      7,
      `合併邊 (${u}, ${v})：將根節點 ${ru} 與 ${rv} 依 rank 合併，剩餘連通分量數 = ${components}。`
    )
  }

  snap(null, null, 0, `Union-Find 處理完成！最終連通分量數 = ${components}。`)
  return steps
}
