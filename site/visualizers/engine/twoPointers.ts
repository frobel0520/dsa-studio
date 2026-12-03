export interface TwoPointersStep {
  heights: number[]
  left: number
  right: number
  currentArea: number
  bestArea: number
  bestPair: [number, number]
  waterHeight: number
  codeLine: number
  description: string
}

export const TWO_POINTERS_PSEUDOCODE = [
  'left, right = 0, len(height) - 1; best = 0',
  'while left < right:',
  '    h = min(height[left], height[right])',
  '    best = max(best, h * (right - left))',
  '    if height[left] < height[right]:',
  '        left += 1   # 移動較矮的一側',
  '    else:',
  '        right -= 1  # 移動較矮的一側'
]

export function generateTwoPointersSteps(heights: number[]): TwoPointersStep[] {
  if (heights.length < 2) {
    return [
      {
        heights,
        left: 0,
        right: Math.max(heights.length - 1, 0),
        currentArea: 0,
        bestArea: 0,
        bestPair: [0, 0],
        waterHeight: 0,
        codeLine: 0,
        description: '至少需要 2 根柱子才能盛水。'
      }
    ]
  }

  let left = 0
  let right = heights.length - 1
  let bestArea = 0
  let bestPair: [number, number] = [left, right]
  const steps: TwoPointersStep[] = []

  steps.push({
    heights,
    left,
    right,
    currentArea: 0,
    bestArea: 0,
    bestPair,
    waterHeight: 0,
    codeLine: 0,
    description: `初始化雙指標 left = 0、right = ${right}，寬度從最大開始向中間收斂。`
  })

  while (left < right) {
    const waterHeight = Math.min(heights[left], heights[right])
    const width = right - left
    const area = waterHeight * width
    const improved = area > bestArea
    if (improved) {
      bestArea = area
      bestPair = [left, right]
    }

    steps.push({
      heights,
      left,
      right,
      currentArea: area,
      bestArea,
      bestPair: [...bestPair],
      waterHeight,
      codeLine: 3,
      description: `計算 [${left}, ${right}]：高度 min(${heights[left]}, ${heights[right]}) = ${waterHeight}，寬度 ${width}，面積 = ${area}${improved ? '（刷新最大面積！）' : ''}。`
    })

    if (heights[left] < heights[right]) {
      const prev = left
      left += 1
      steps.push({
        heights,
        left,
        right,
        currentArea: area,
        bestArea,
        bestPair: [...bestPair],
        waterHeight: 0,
        codeLine: 5,
        description: `height[${prev}] (${heights[prev]}) < height[${right}] (${heights[right]})：移動較高的邊不可能變大，因此將較矮的 left 右移至 ${left}。`
      })
    } else {
      const prev = right
      right -= 1
      steps.push({
        heights,
        left,
        right,
        currentArea: area,
        bestArea,
        bestPair: [...bestPair],
        waterHeight: 0,
        codeLine: 7,
        description: `height[${left}] (${heights[left]}) >= height[${prev}] (${heights[prev]})：將較矮的 right 左移至 ${right}。`
      })
    }
  }

  steps.push({
    heights,
    left: bestPair[0],
    right: bestPair[1],
    currentArea: bestArea,
    bestArea,
    bestPair: [...bestPair],
    waterHeight: Math.min(heights[bestPair[0]], heights[bestPair[1]]),
    codeLine: 1,
    description: `雙指標相遇結束！最大盛水面積為 ${bestArea}（柱子 index ${bestPair[0]} 與 ${bestPair[1]}）。`
  })

  return steps
}
