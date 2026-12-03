import type { ArrayItem, QuickSortStep } from './types'

export const QUICK_SORT_PSEUDOCODE = [
  'function quickSort(arr, low, high):',
  '  if low >= high: return',
  '  pivot = arr[high]; i = low - 1',
  '  for j = low to high - 1:',
  '    if arr[j] <= pivot:',
  '      i++; swap(arr[i], arr[j])',
  '  swap(arr[i + 1], arr[high])  // pivot 就位',
  '  quickSort(arr, low, p - 1); quickSort(arr, p + 1, high)'
]

export function generateQuickSortSteps(values: number[]): QuickSortStep[] {
  const items: ArrayItem[] = values.map((value, idx) => ({
    id: `item-${idx}`,
    value
  }))
  const sortedIds = new Set<string>()
  const steps: QuickSortStep[] = []

  const snapshot = (
    partial: Omit<QuickSortStep, 'items' | 'sortedIds'>
  ): void => {
    steps.push({
      items: items.map((item) => ({ ...item })),
      sortedIds: Array.from(sortedIds),
      ...partial
    })
  }

  snapshot({
    low: items.length > 0 ? 0 : null,
    high: items.length > 0 ? items.length - 1 : null,
    pivotIndex: null,
    i: null,
    j: null,
    comparing: null,
    swapping: null,
    codeLine: 0,
    description:
      items.length === 0
        ? '輸入陣列為空，無需排序。'
        : `初始陣列共有 ${items.length} 個元素，準備開始 Quick Sort（Lomuto 分區）。`
  })

  function sort(low: number, high: number): void {
    if (low > high) {
      return
    }
    if (low === high) {
      sortedIds.add(items[low].id)
      snapshot({
        low,
        high,
        pivotIndex: low,
        i: null,
        j: null,
        comparing: null,
        swapping: null,
        codeLine: 1,
        description: `子區間 [${low}..${high}] 只剩單一元素 ${items[low].value}，視為已就位。`
      })
      return
    }

    const pivotValue = items[high].value
    let i = low - 1

    snapshot({
      low,
      high,
      pivotIndex: high,
      i,
      j: null,
      comparing: null,
      swapping: null,
      codeLine: 2,
      description: `處理區間 [${low}..${high}]，選擇最右側元素 arr[${high}] = ${pivotValue} 作為 pivot，初始化 i = ${i}。`
    })

    for (let j = low; j < high; j += 1) {
      snapshot({
        low,
        high,
        pivotIndex: high,
        i,
        j,
        comparing: [j, high],
        swapping: null,
        codeLine: 4,
        description: `比較 arr[${j}] = ${items[j].value} 與 pivot = ${pivotValue}。`
      })

      if (items[j].value <= pivotValue) {
        i += 1
        if (i !== j) {
          ;[items[i], items[j]] = [items[j], items[i]]
          snapshot({
            low,
            high,
            pivotIndex: high,
            i,
            j,
            comparing: null,
            swapping: [i, j],
            codeLine: 5,
            description: `${items[i].value} <= ${pivotValue}，i 前進到 ${i} 並交換 arr[${i}] 與 arr[${j}]，把它放進「小於等於 pivot」區。`
          })
        } else {
          snapshot({
            low,
            high,
            pivotIndex: high,
            i,
            j,
            comparing: null,
            swapping: null,
            codeLine: 5,
            description: `${items[j].value} <= ${pivotValue}，i 前進到 ${i}（與 j 同位置，不需移動）。`
          })
        }
      }
    }

    const pivotFinalIndex = i + 1
    if (pivotFinalIndex !== high) {
      ;[items[pivotFinalIndex], items[high]] = [
        items[high],
        items[pivotFinalIndex]
      ]
    }
    sortedIds.add(items[pivotFinalIndex].id)

    snapshot({
      low,
      high,
      pivotIndex: pivotFinalIndex,
      i,
      j: null,
      comparing: null,
      swapping: pivotFinalIndex !== high ? [pivotFinalIndex, high] : null,
      codeLine: 6,
      description: `將 pivot (${pivotValue}) 交換到最終位置 index ${pivotFinalIndex}。左側都 <= ${pivotValue}，右側都 > ${pivotValue}。`
    })

    snapshot({
      low,
      high,
      pivotIndex: pivotFinalIndex,
      i: null,
      j: null,
      comparing: null,
      swapping: null,
      codeLine: 7,
      description: `遞迴排序左側 [${low}..${pivotFinalIndex - 1}] 與右側 [${pivotFinalIndex + 1}..${high}]。`
    })

    sort(low, pivotFinalIndex - 1)
    sort(pivotFinalIndex + 1, high)
  }

  if (items.length > 0) {
    sort(0, items.length - 1)
  }

  snapshot({
    low: null,
    high: null,
    pivotIndex: null,
    i: null,
    j: null,
    comparing: null,
    swapping: null,
    codeLine: 0,
    description: `排序完成！最終結果：[${items.map((x) => x.value).join(', ')}]。`
  })

  return steps
}
