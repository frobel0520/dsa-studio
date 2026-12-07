export interface PrefixProductStep {
  nums: number[]
  res: number[]
  phase: 'init' | 'prefix' | 'suffix' | 'done'
  activeIndex: number | null
  runningVal: number
  codeLine: number
  description: string
}

export const PREFIX_PRODUCT_PSEUDOCODE = [
  'res = [1] * len(nums)',
  'prefix = 1',
  'for i in range(len(nums)):          # 第 1 趟：左側乘積',
  '    res[i] = prefix; prefix *= nums[i]',
  'suffix = 1',
  'for i in range(len(nums) - 1, -1, -1):  # 第 2 趟：右側乘積',
  '    res[i] *= suffix; suffix *= nums[i]'
]

export function generatePrefixProductSteps(nums: number[]): PrefixProductStep[] {
  const n = nums.length
  const res = Array.from({ length: n }, () => 1)
  const steps: PrefixProductStep[] = []

  steps.push({
    nums,
    res: [...res],
    phase: 'init',
    activeIndex: null,
    runningVal: 1,
    codeLine: 0,
    description: '不用除法！初始化 res 全為 1，準備分「左到右前綴積」與「右到左後綴積」兩趟完成。'
  })

  let prefix = 1
  for (let i = 0; i < n; i += 1) {
    res[i] = prefix
    const usedPrefix = prefix
    prefix *= nums[i]
    steps.push({
      nums,
      res: [...res],
      phase: 'prefix',
      activeIndex: i,
      runningVal: prefix,
      codeLine: 3,
      description: `第 1 趟（前綴）：res[${i}] 填入左側乘積 ${usedPrefix}，接著 prefix 更新為 ${usedPrefix} × ${nums[i]} = ${prefix}。`
    })
  }

  let suffix = 1
  for (let i = n - 1; i >= 0; i -= 1) {
    const before = res[i]
    const usedSuffix = suffix
    res[i] *= suffix
    suffix *= nums[i]
    steps.push({
      nums,
      res: [...res],
      phase: 'suffix',
      activeIndex: i,
      runningVal: suffix,
      codeLine: 6,
      description: `第 2 趟（後綴）：res[${i}] = ${before} × 右側乘積 ${usedSuffix} = ${res[i]}，接著 suffix 更新為 ${suffix}。`
    })
  }

  steps.push({
    nums,
    res: [...res],
    phase: 'done',
    activeIndex: null,
    runningVal: 1,
    codeLine: 0,
    description: `完成！除了自己以外的乘積為 [${res.join(', ')}]，全程 O(n) 時間、O(1) 額外空間。`
  })
  return steps
}
