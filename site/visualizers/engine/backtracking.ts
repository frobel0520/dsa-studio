export interface DecisionNode {
  id: number
  parentId: number | null
  label: string
  choice: 'root' | 'include' | 'skip'
  path: number[]
  x: number
  y: number
}

export interface BacktrackingStep {
  nums: number[]
  nodes: DecisionNode[]
  activeNodeId: number
  currentPath: number[]
  results: number[][]
  codeLine: number
  description: string
}

export const BACKTRACKING_PSEUDOCODE = [
  'res = []; path = []',
  'def backtrack(i):',
  '    if i == len(nums):',
  '        res.append(path.copy()); return',
  '    path.append(nums[i])   # 分支 1：選擇 nums[i]',
  '    backtrack(i + 1)',
  '    path.pop()             # 回溯：撤銷選擇',
  '    backtrack(i + 1)       # 分支 2：不選 nums[i]'
]

export function generateBacktrackingSteps(nums: number[]): BacktrackingStep[] {
  const nodes: DecisionNode[] = []
  const results: number[][] = []
  const path: number[] = []
  const steps: BacktrackingStep[] = []
  let nextId = 0

  const addNode = (
    parentId: number | null,
    choice: 'root' | 'include' | 'skip',
    depth: number,
    x: number
  ): number => {
    const id = nextId++
    nodes.push({
      id,
      parentId,
      label: `[${path.join(',')}]`,
      choice,
      path: [...path],
      x,
      y: 32 + depth * 60
    })
    return id
  }

  const snap = (activeNodeId: number, codeLine: number, description: string) => {
    steps.push({
      nums,
      nodes: nodes.map((n) => ({ ...n, path: [...n.path] })),
      activeNodeId,
      currentPath: [...path],
      results: results.map((r) => [...r]),
      codeLine,
      description
    })
  }

  const rootId = addNode(null, 'root', 0, 210)
  snap(rootId, 0, `從空路徑 [] 開始展開 [${nums.join(', ')}] 的子集決策樹，每個元素都有「選」或「不選」兩條分支。`)

  function dfs(index: number, parentId: number, x: number, spread: number): void {
    if (index === nums.length) {
      results.push([...path])
      snap(
        parentId,
        3,
        `到達葉節點（index = ${index}），將目前路徑 [${path.join(', ')}] 收入結果集（共 ${results.length} 組）。`
      )
      return
    }

    // Branch 1: Include nums[index]
    path.push(nums[index])
    const incX = x - spread
    const incId = addNode(parentId, 'include', index + 1, incX)
    snap(
      incId,
      4,
      `選取 ${nums[index]}：推入 path → [${path.join(', ')}]，往左分支遞迴 backtrack(${index + 1})。`
    )
    dfs(index + 1, incId, incX, spread / 2)

    // Backtrack
    const popped = path.pop()!
    snap(
      parentId,
      6,
      `回溯（Backtrack）：將 ${popped} 從 path 彈出，恢復狀態 [${path.join(', ')}] 準備走「不選」分支。`
    )

    // Branch 2: Skip nums[index]
    const skipX = x + spread
    const skipId = addNode(parentId, 'skip', index + 1, skipX)
    snap(
      skipId,
      7,
      `不選 ${nums[index]}：保持 path = [${path.join(', ')}]，往右分支遞迴 backtrack(${index + 1})。`
    )
    dfs(index + 1, skipId, skipX, spread / 2)
  }

  dfs(0, rootId, 210, 96)

  snap(
    rootId,
    0,
    `決策樹探索完成！共產生 2^${nums.length} = ${results.length} 個子集。`
  )

  return steps
}
