export interface LinkedListStep {
  values: number[]
  /** 每個節點 i 目前指向的目標索引，null 代表指向 None/nullptr */
  nextPtrs: Array<number | null>
  prev: number | null
  curr: number | null
  next: number | null
  reversedIndex: number | null
  codeLine: number
  description: string
}

export const LINKED_LIST_PSEUDOCODE = [
  'prev = None; curr = head',
  'while curr is not None:',
  '    nxt = curr.next      # 1. 先存下一個節點避免斷鏈',
  '    curr.next = prev     # 2. 反轉箭頭指向 prev',
  '    prev = curr          # 3. prev 前進一步',
  '    curr = nxt           # 4. curr 前進一步',
  'return prev              # prev 即為新 head'
]

export function generateReverseLinkedListSteps(
  values: number[]
): LinkedListStep[] {
  const n = values.length
  const nextPtrs: Array<number | null> = values.map((_, idx) =>
    idx + 1 < n ? idx + 1 : null
  )
  const steps: LinkedListStep[] = []

  const snapshot = (
    partial: Omit<LinkedListStep, 'values' | 'nextPtrs'>
  ): void => {
    steps.push({
      values: [...values],
      nextPtrs: [...nextPtrs],
      ...partial
    })
  }

  let prev: number | null = null
  let curr: number | null = n > 0 ? 0 : null

  snapshot({
    prev,
    curr,
    next: null,
    reversedIndex: null,
    codeLine: 0,
    description: '初始化 prev = None、curr 指向頭節點（index 0），準備逐一反轉箭頭。'
  })

  while (curr !== null) {
    const nxt = nextPtrs[curr]
    snapshot({
      prev,
      curr,
      next: nxt,
      reversedIndex: null,
      codeLine: 2,
      description: `先用 nxt 記住 curr(${values[curr]}) 的下一個節點 ${nxt === null ? 'None' : values[nxt]}，避免反轉後找不到剩餘串列。`
    })

    nextPtrs[curr] = prev
    snapshot({
      prev,
      curr,
      next: nxt,
      reversedIndex: curr,
      codeLine: 3,
      description: `核心動作：把節點 ${values[curr]} 的 next 指標反轉指向 ${prev === null ? 'None' : values[prev]}！`
    })

    prev = curr
    curr = nxt
    snapshot({
      prev,
      curr,
      next: nxt,
      reversedIndex: null,
      codeLine: 5,
      description: `同步推進指標：prev 移到 ${values[prev]}，curr 移到 ${curr === null ? 'None' : values[curr]}。`
    })
  }

  snapshot({
    prev,
    curr: null,
    next: null,
    reversedIndex: null,
    codeLine: 6,
    description: `反轉完成！curr 已到達 None，回傳 prev（${prev === null ? 'None' : values[prev]}）作為新的頭節點。`
  })

  return steps
}
