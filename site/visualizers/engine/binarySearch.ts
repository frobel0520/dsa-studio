export interface BinarySearchStep {
  nums: number[]
  target: number
  left: number
  right: number
  mid: number | null
  foundIndex: number | null
  codeLine: number
  description: string
}

export const BINARY_SEARCH_PSEUDOCODE = [
  'left, right = 0, len(nums) - 1',
  'while left <= right:',
  '    mid = left + (right - left) // 2',
  '    if nums[mid] == target: return mid',
  '    elif nums[mid] < target: left = mid + 1',
  '    else: right = mid - 1',
  'return -1  # 找不到目標值'
]

export function generateBinarySearchSteps(
  nums: number[],
  target: number
): BinarySearchStep[] {
  let left = 0
  let right = nums.length - 1
  const steps: BinarySearchStep[] = []

  steps.push({
    nums,
    target,
    left,
    right,
    mid: null,
    foundIndex: null,
    codeLine: 0,
    description: `在已排序陣列中搜尋目標值 ${target}，初始區間 [${left}..${right}]。`
  })

  while (left <= right) {
    const mid = left + Math.floor((right - left) / 2)
    steps.push({
      nums,
      target,
      left,
      right,
      mid,
      foundIndex: null,
      codeLine: 2,
      description: `計算中點 mid = ${mid}，檢查 nums[${mid}] = ${nums[mid]} 與 target = ${target}。`
    })

    if (nums[mid] === target) {
      steps.push({
        nums,
        target,
        left,
        right,
        mid,
        foundIndex: mid,
        codeLine: 3,
        description: `命中目標！nums[${mid}] == ${target}，直接回傳索引 ${mid}。`
      })
      return steps
    }

    if (nums[mid] < target) {
      left = mid + 1
      steps.push({
        nums,
        target,
        left,
        right,
        mid,
        foundIndex: null,
        codeLine: 4,
        description: `${nums[mid]} < ${target}，左半邊全部太小，一次淘汰並把 left 更新為 ${left}。`
      })
    } else {
      right = mid - 1
      steps.push({
        nums,
        target,
        left,
        right,
        mid,
        foundIndex: null,
        codeLine: 5,
        description: `${nums[mid]} > ${target}，右半邊全部太大，一次淘汰並把 right 更新為 ${right}。`
      })
    }
  }

  steps.push({
    nums,
    target,
    left,
    right,
    mid: null,
    foundIndex: -1,
    codeLine: 6,
    description: `搜尋區間已空（left > right），陣列中不存在 ${target}，回傳 -1。`
  })

  return steps
}
