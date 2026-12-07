export type TreeOrder = 'preorder' | 'inorder' | 'postorder'

export interface TreeNodeSpec {
  id: number
  val: number
  left: number | null
  right: number | null
  x: number
  y: number
}

export interface BinaryTreeStep {
  nodes: TreeNodeSpec[]
  orderMode: TreeOrder
  currentId: number | null
  visitedIds: number[]
  callStack: number[]
  output: number[]
  codeLine: number
  description: string
}

export const TREE_DFS_PSEUDOCODE: Record<TreeOrder, string[]> = {
  preorder: [
    'def preorder(node):          # 根 → 左 → 右',
    '    if not node: return',
    '    output.append(node.val)  # 先記錄自己',
    '    preorder(node.left)',
    '    preorder(node.right)'
  ],
  inorder: [
    'def inorder(node):           # 左 → 根 → 右',
    '    if not node: return',
    '    inorder(node.left)',
    '    output.append(node.val)  # 左子樹完才記錄自己',
    '    inorder(node.right)'
  ],
  postorder: [
    'def postorder(node):         # 左 → 右 → 根',
    '    if not node: return',
    '    postorder(node.left)',
    '    postorder(node.right)',
    '    output.append(node.val)  # 左右都完才記錄自己'
  ]
}

export function generateBinaryTreeDfsSteps(
  nodes: TreeNodeSpec[],
  rootId: number,
  mode: TreeOrder
): BinaryTreeStep[] {
  const byId = new Map<number, TreeNodeSpec>()
  for (const n of nodes) byId.set(n.id, n)

  const visitedIds = new Set<number>()
  const callStack: number[] = []
  const output: number[] = []
  const steps: BinaryTreeStep[] = []

  const snap = (currentId: number | null, codeLine: number, description: string) => {
    steps.push({
      nodes,
      orderMode: mode,
      currentId,
      visitedIds: Array.from(visitedIds),
      callStack: [...callStack],
      output: [...output],
      codeLine,
      description
    })
  }

  snap(null, 0, `準備以 ${mode.toUpperCase()} 順序走訪二元樹。`)

  function dfs(id: number | null): void {
    if (id === null) return
    const node = byId.get(id)
    if (!node) return

    callStack.push(id)
    snap(id, 0, `進入節點 ${node.val}，推入 Call Stack。`)

    if (mode === 'preorder') {
      visitedIds.add(id)
      output.push(node.val)
      snap(id, 2, `Preorder（前序）：立刻記錄目前節點 ${node.val} → [${output.join(', ')}]。`)
    }

    if (node.left !== null) {
      snap(id, mode === 'preorder' ? 3 : 2, `往節點 ${node.val} 的左子樹深入。`)
      dfs(node.left)
    }

    if (mode === 'inorder') {
      visitedIds.add(id)
      output.push(node.val)
      snap(id, 3, `Inorder（中序）：左子樹完成，記錄節點 ${node.val} → [${output.join(', ')}]。`)
    }

    if (node.right !== null) {
      snap(id, mode === 'postorder' ? 3 : 4, `往節點 ${node.val} 的右子樹深入。`)
      dfs(node.right)
    }

    if (mode === 'postorder') {
      visitedIds.add(id)
      output.push(node.val)
      snap(id, 4, `Postorder（後序）：左右子樹皆完成，記錄節點 ${node.val} → [${output.join(', ')}]。`)
    }

    callStack.pop()
    snap(
      callStack.length > 0 ? callStack[callStack.length - 1] : null,
      1,
      `節點 ${node.val} 處理完畢，彈出 Call Stack。`
    )
  }

  dfs(rootId)
  snap(null, 0, `${mode.toUpperCase()} 走訪完成！輸出結果：[${output.join(', ')}]。`)

  return steps
}
