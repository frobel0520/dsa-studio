export interface KadaneStep {
  nums: number[]
  currentIndex: number | null
  windowStart: number
  windowEnd: number
  currSum: number
  bestSum: number
  bestRange: [number, number]
  restarted: boolean
  codeLine: number
  description: string
}

export const KADANE_PSEUDOCODE = [
  'curr = best = nums[0]',
  'for i in range(1, len(nums)):',
  '    if curr < 0:             # 前面是拖油瓶，果斷丟棄！',
  '        curr = nums[i]       # 從自己重新開始',
  '    else:',
  '        curr += nums[i]      # 延續前面的正貢獻',
  '    best = max(best, curr)'
]

export function generateKadaneSteps(nums: number[]): KadaneStep[] {
  if (nums.length === 0) return []
  let curr = nums[0]
  let best = nums[0]
  let start = 0
  let bestRange: [number, number] = [0, 0]
  const steps: KadaneStep[] = []

  steps.push({
    nums,
    currentIndex: 0,
    windowStart: 0,
    windowEnd: 0,
    currSum: curr,
    bestSum: best,
    bestRange: [0, 0],
    restarted: false,
    codeLine: 0,
    description: `初始化 curr = best = nums[0] = ${nums[0]}，目前最大子陣列為 [${nums[0]}]。`
  })

  for (let i = 1; i < nums.length; i += 1) {
    let restarted = false
    if (curr < 0) {
      curr = nums[i]
      start = i
      restarted = true
    } else {
      curr += nums[i]
    }

    const improved = curr > best
    if (improved) {
      best = curr
      bestRange = [start, i]
    }

    steps.push({
      nums,
      currentIndex: i,
      windowStart: start,
      windowEnd: i,
      currSum: curr,
      bestSum: best,
      bestRange: [...bestRange],
      restarted,
      codeLine: restarted ? 3 : 5,
      description: restarted
        ? `掃描 nums[${i}] = ${nums[i]}：先前累積為負（拖累總和），果斷歸零從 index ${i} 重開！curr = ${curr}${improved ? '（刷新最大和！）' : ''}。`
        : `掃描 nums[${i}] = ${nums[i]}：延續前面區間 [${start}..${i}]，curr = ${curr}${improved ? '（刷新最大和！）' : ''}。`
    })
  }

  steps.push({
    nums,
    currentIndex: null,
    windowStart: bestRange[0],
    windowEnd: bestRange[1],
    currSum: best,
    bestSum: best,
    bestRange: [...bestRange],
    restarted: false,
    codeLine: 6,
    description: `Kadane 完成！最大連續子陣列為 index [${bestRange[0]}..${bestRange[1]}]（[${nums.slice(bestRange[0], bestRange[1] + 1).join(', ')}]），總和 = ${best}。`
  })

  return steps
}
