export interface BitXorStep {
  nums: number[]
  currentIndex: number | null
  prevAcc: number
  currentVal: number | null
  acc: number
  codeLine: number
  description: string
}

export const BIT_XOR_PSEUDOCODE = [
  'acc = 0',
  'for num in nums:',
  '    acc ^= num   # 相同數字成對抵銷 (a ^ a = 0)',
  'return acc       # 剩下的就是唯一落單的數字'
]

export function toBits4(n: number): string {
  return (n & 0xf).toString(2).padStart(4, '0')
}

export function generateBitXorSteps(nums: number[]): BitXorStep[] {
  let acc = 0
  const steps: BitXorStep[] = []

  steps.push({
    nums,
    currentIndex: null,
    prevAcc: 0,
    currentVal: null,
    acc: 0,
    codeLine: 0,
    description: '利用 XOR 性質：a ^ a = 0、a ^ 0 = a 且滿足交換律。初始化 acc = 0 (0000)。'
  })

  for (let i = 0; i < nums.length; i += 1) {
    const val = nums[i]
    const prev = acc
    acc ^= val
    steps.push({
      nums,
      currentIndex: i,
      prevAcc: prev,
      currentVal: val,
      acc,
      codeLine: 2,
      description: `acc (${prev} = ${toBits4(prev)}) XOR ${val} (${toBits4(val)}) = ${acc} (${toBits4(acc)})。相同位元相消變 0，不同變 1。`
    })
  }

  steps.push({
    nums,
    currentIndex: null,
    prevAcc: acc,
    currentVal: null,
    acc,
    codeLine: 3,
    description: `所有成對數字都已互相抵銷！最後剩下的唯一落單數字就是 ${acc}（${toBits4(acc)}），空間 O(1)！`
  })

  return steps
}
