export interface BinaryHeapStep {
  heap: number[]
  activeIndices: number[]
  swappedIndices: [number, number] | null
  poppedValue: number | null
  codeLine: number
  description: string
}

export const BINARY_HEAP_PSEUDOCODE = [
  'def push(heap, val):',
  '    heap.append(val); i = len(heap) - 1',
  '    while i > 0 and heap[(i - 1) // 2] > heap[i]:',
  '        swap(heap[(i - 1) // 2], heap[i]); i = (i - 1) // 2',
  'def pop_min(heap):',
  '    swap(heap[0], heap[-1]); val = heap.pop()',
  '    sift_down(heap, 0)  # 與較小孩子交換直到恢復堆性質'
]

export function generateBinaryHeapSteps(
  inserts: number[],
  popCount = 1
): BinaryHeapStep[] {
  const heap: number[] = []
  const steps: BinaryHeapStep[] = []

  const snap = (
    activeIndices: number[],
    swappedIndices: [number, number] | null,
    poppedValue: number | null,
    codeLine: number,
    description: string
  ) => {
    steps.push({
      heap: [...heap],
      activeIndices,
      swappedIndices,
      poppedValue,
      codeLine,
      description
    })
  }

  snap([], null, null, 0, '初始化空的 Min-Heap（根節點永遠是最小值，父節點 <= 子節點）。')

  for (const val of inserts) {
    heap.push(val)
    let i = heap.length - 1
    snap([i], null, null, 1, `push(${val})：先將 ${val} 放到陣列尾端（index ${i}）。`)

    while (i > 0) {
      const parent = Math.floor((i - 1) / 2)
      if (heap[parent] <= heap[i]) break
      ;[heap[parent], heap[i]] = [heap[i], heap[parent]]
      snap(
        [parent, i],
        [parent, i],
        null,
        3,
        `上浮（Sift-Up）：${heap[parent]} < 父節點 ${heap[i]}，交換 index ${i} 與 parent ${parent}。`
      )
      i = parent
    }
  }

  for (let p = 0; p < popCount && heap.length > 0; p += 1) {
    const minVal = heap[0]
    const lastIdx = heap.length - 1
    if (lastIdx === 0) {
      heap.pop()
      snap([], null, minVal, 5, `pop_min()：彈出最後一個元素 ${minVal}。`)
      continue
    }

    heap[0] = heap[lastIdx]
    heap.pop()
    snap(
      [0],
      null,
      minVal,
      5,
      `pop_min()：取出最小值 ${minVal}，將尾端元素 ${heap[0]} 補到根節點 index 0，準備下沉。`
    )

    let i = 0
    while (true) {
      const left = 2 * i + 1
      const right = 2 * i + 2
      let smallest = i
      if (left < heap.length && heap[left] < heap[smallest]) smallest = left
      if (right < heap.length && heap[right] < heap[smallest]) smallest = right
      if (smallest === i) break
      ;[heap[i], heap[smallest]] = [heap[smallest], heap[i]]
      snap(
        [i, smallest],
        [i, smallest],
        minVal,
        6,
        `下沉（Sift-Down）：與較小的子節點 ${heap[i]} 交換（index ${i} ↔ ${smallest}）。`
      )
      i = smallest
    }
  }

  snap([], null, null, 0, `操作完成！目前 Min-Heap 陣列：[${heap.join(', ')}]，堆頂最小值為 ${heap[0] ?? '空'}。`)
  return steps
}
