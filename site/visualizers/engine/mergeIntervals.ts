export interface MergeIntervalsStep {
  sorted: Array<[number, number]>
  activeIndex: number | null
  merged: Array<[number, number]>
  overlapped: boolean
  codeLine: number
  description: string
}

export const MERGE_INTERVALS_PSEUDOCODE = [
  'intervals.sort(key=lambda x: x[0])  # 先依起點排序',
  'merged = [intervals[0]]',
  'for start, end in intervals[1:]:',
  '    if start <= merged[-1][1]:      # 有重疊！',
  '        merged[-1][1] = max(merged[-1][1], end)',
  '    else:',
  '        merged.append([start, end]) # 不重疊，直接開新區間'
]

export function generateMergeIntervalsSteps(
  intervals: Array<[number, number]>
): MergeIntervalsStep[] {
  const sorted = [...intervals]
    .map(([s, e]) => [s, e] as [number, number])
    .sort((a, b) => a[0] - b[0] || a[1] - b[1])

  if (sorted.length === 0) {
    return [
      {
        sorted: [],
        activeIndex: null,
        merged: [],
        overlapped: false,
        codeLine: 0,
        description: '輸入為空。'
      }
    ]
  }

  const merged: Array<[number, number]> = [[...sorted[0]]]
  const steps: MergeIntervalsStep[] = []

  const snap = (
    activeIndex: number | null,
    overlapped: boolean,
    codeLine: number,
    description: string
  ) => {
    steps.push({
      sorted: sorted.map(([s, e]) => [s, e]),
      activeIndex,
      merged: merged.map(([s, e]) => [s, e]),
      overlapped,
      codeLine,
      description
    })
  }

  snap(
    0,
    false,
    1,
    `先依起點排序，並將第一個區間 [${sorted[0][0]}, ${sorted[0][1]}] 放進 merged。`
  )

  for (let i = 1; i < sorted.length; i += 1) {
    const [start, end] = sorted[i]
    const last = merged[merged.length - 1]
    if (start <= last[1]) {
      const prevEnd = last[1]
      last[1] = Math.max(last[1], end)
      snap(
        i,
        true,
        4,
        `檢查 [${start}, ${end}]：起點 ${start} <= 上一段終點 ${prevEnd}（重疊！）→ 合併更新為 [${last[0]}, ${last[1]}]。`
      )
    } else {
      merged.push([start, end])
      snap(
        i,
        false,
        6,
        `檢查 [${start}, ${end}]：起點 ${start} > 上一段終點 ${last[1]}（不重疊）→ 新增為獨立區間。`
      )
    }
  }

  snap(
    null,
    false,
    2,
    `合併完成！最終共 ${merged.length} 個不重疊區間：${merged.map(([s, e]) => `[${s},${e}]`).join(', ')}。`
  )
  return steps
}
