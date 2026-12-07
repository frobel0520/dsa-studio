export interface HashMapStep {
  nums: number[]
  target: number
  currentIndex: number | null
  needValue: number | null
  seen: Array<{ key: number; idx: number }>
  matchedPair: [number, number] | null
  codeLine: number
  description: string
}

export const HASH_MAP_PSEUDOCODE = [
  'seen = {}  # value -> index',
  'for i, num in enumerate(nums):',
  '    need = target - num',
  '    if need in seen:',
  '        return [seen[need], i]  # O(1) 命中補數！',
  '    seen[num] = i'
]

export function generateHashMapSteps(
  nums: number[],
  target: number
): HashMapStep[] {
  const seen = new Map<number, number>()
  const steps: HashMapStep[] = []

  const snapshotSeen = () =>
    Array.from(seen.entries()).map(([key, idx]) => ({ key, idx }))

  steps.push({
    nums,
    target,
    currentIndex: null,
    needValue: null,
    seen: [],
    matchedPair: null,
    codeLine: 0,
    description: `目標 target = ${target}，初始化空雜湊表 seen，用空間換時間把 O(n²) 降到 O(n)。`
  })

  for (let i = 0; i < nums.length; i += 1) {
    const num = nums[i]
    const need = target - num
    if (seen.has(need)) {
      const prevIdx = seen.get(need)!
      steps.push({
        nums,
        target,
        currentIndex: i,
        needValue: need,
        seen: snapshotSeen(),
        matchedPair: [prevIdx, i],
        codeLine: 4,
        description: `掃描 nums[${i}] = ${num}，補數 ${target} - ${num} = ${need} 在 seen 中找到（index ${prevIdx}）！回傳 [${prevIdx}, ${i}]。`
      })
      return steps
    }

    steps.push({
      nums,
      target,
      currentIndex: i,
      needValue: need,
      seen: snapshotSeen(),
      matchedPair: null,
      codeLine: 2,
      description: `掃描 nums[${i}] = ${num}，需要補數 ${need}，目前不在 seen 中。`
    })

    seen.set(num, i)
    steps.push({
      nums,
      target,
      currentIndex: i,
      needValue: need,
      seen: snapshotSeen(),
      matchedPair: null,
      codeLine: 5,
      description: `將 ${num} -> index ${i} 存入雜湊表 seen，供後續元素 O(1) 查詢。`
    })
  }

  steps.push({
    nums,
    target,
    currentIndex: null,
    needValue: null,
    seen: snapshotSeen(),
    matchedPair: null,
    codeLine: 1,
    description: '掃描結束，找不到兩數和等於 target。'
  })
  return steps
}
