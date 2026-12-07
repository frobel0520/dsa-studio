export interface TrieNodeView {
  id: number
  parentId: number | null
  char: string
  isEnd: boolean
  x: number
  y: number
}

export interface TrieStep {
  nodes: TrieNodeView[]
  activeNodeId: number
  words: string[]
  codeLine: number
  description: string
}

export const TRIE_PSEUDOCODE = [
  'def insert(root, word):',
  '    node = root',
  '    for ch in word:',
  '        if ch not in node.children:',
  '            node.children[ch] = TrieNode()',
  '        node = node.children[ch]',
  '    node.is_end = True  # 標記單字結尾'
]

export function generateTrieSteps(words: string[]): TrieStep[] {
  interface InternalNode {
    id: number
    parentId: number | null
    char: string
    isEnd: boolean
    depth: number
    children: Map<string, InternalNode>
  }

  let nextId = 0
  const root: InternalNode = {
    id: nextId++,
    parentId: null,
    char: 'root',
    isEnd: false,
    depth: 0,
    children: new Map()
  }

  const layoutNodes = (): TrieNodeView[] => {
    const byDepth: InternalNode[][] = []
    const traverse = (node: InternalNode) => {
      if (!byDepth[node.depth]) byDepth[node.depth] = []
      byDepth[node.depth].push(node)
      for (const child of node.children.values()) traverse(child)
    }
    traverse(root)

    const views: TrieNodeView[] = []
    byDepth.forEach((level, d) => {
      const gap = 360 / (level.length + 1)
      level.forEach((node, idx) => {
        views.push({
          id: node.id,
          parentId: node.parentId,
          char: node.char,
          isEnd: node.isEnd,
          x: Math.round(gap * (idx + 1)),
          y: 30 + d * 42
        })
      })
    })
    return views
  }

  const insertedWords: string[] = []
  const steps: TrieStep[] = []

  const snap = (activeNodeId: number, codeLine: number, description: string) => {
    steps.push({
      nodes: layoutNodes(),
      activeNodeId,
      words: [...insertedWords],
      codeLine,
      description
    })
  }

  snap(root.id, 0, `初始化空前綴樹（Trie），準備依序插入 [${words.map((w) => `"${w}"`).join(', ')}]。`)

  for (const word of words) {
    let curr = root
    snap(curr.id, 1, `開始插入 "${word}"：從 root 出發。`)

    for (const ch of word) {
      if (!curr.children.has(ch)) {
        const created: InternalNode = {
          id: nextId++,
          parentId: curr.id,
          char: ch,
          isEnd: false,
          depth: curr.depth + 1,
          children: new Map()
        }
        curr.children.set(ch, created)
        curr = created
        snap(curr.id, 4, `字元 '${ch}' 尚不存在，新建子節點 '${ch}' 並向下移動。`)
      } else {
        curr = curr.children.get(ch)!
        snap(curr.id, 5, `共享既有前綴節點 '${ch}'，直接往下走（不重複建節點）。`)
      }
    }

    curr.isEnd = true
    insertedWords.push(word)
    snap(curr.id, 6, `將節點 '${curr.char}' 標記為 is_end = True，完成 "${word}" 插入！`)
  }

  snap(root.id, 0, `Trie 建樹完成！查詢任何長度為 L 的單字或前綴都只需 O(L) 時間。`)
  return steps
}
