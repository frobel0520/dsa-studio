export interface SlidingWindowStep {
  chars: string[]
  left: number
  right: number
  duplicateChar: string | null
  windowChars: string[]
  currentLen: number
  bestLen: number
  bestRange: [number, number]
  codeLine: number
  description: string
}

export const SLIDING_WINDOW_PSEUDOCODE = [
  'seen = set(); left = 0; best = 0',
  'for right, ch in enumerate(s):',
  '    while ch in seen:',
  '        seen.remove(s[left]); left += 1',
  '    seen.add(ch)',
  '    best = max(best, right - left + 1)'
]

export function generateSlidingWindowSteps(input: string): SlidingWindowStep[] {
  const chars = Array.from(input)
  if (chars.length === 0) {
    return [
      {
        chars: [],
        left: 0,
        right: -1,
        duplicateChar: null,
        windowChars: [],
        currentLen: 0,
        bestLen: 0,
        bestRange: [0, -1],
        codeLine: 0,
        description: '空字串的最長無重複子字串長度為 0。'
      }
    ]
  }

  const seen = new Set<string>()
  let left = 0
  let bestLen = 0
  let bestRange: [number, number] = [0, 0]
  const steps: SlidingWindowStep[] = []

  steps.push({
    chars,
    left: 0,
    right: -1,
    duplicateChar: null,
    windowChars: [],
    currentLen: 0,
    bestLen: 0,
    bestRange: [0, -1],
    codeLine: 0,
    description: `準備掃描字串 "${input}"，初始視窗為空，left = 0。`
  })

  for (let right = 0; right < chars.length; right += 1) {
    const ch = chars[right]

    while (seen.has(ch)) {
      steps.push({
        chars,
        left,
        right,
        duplicateChar: ch,
        windowChars: Array.from(seen),
        currentLen: right - left,
        bestLen,
        bestRange: [...bestRange],
        codeLine: 2,
        description: `右指標遇到 '${ch}' 已存在於視窗中！準備從左側移除 '${chars[left]}' 並收縮 left。`
      })
      seen.delete(chars[left])
      left += 1
      steps.push({
        chars,
        left,
        right,
        duplicateChar: seen.has(ch) ? ch : null,
        windowChars: Array.from(seen),
        currentLen: right - left,
        bestLen,
        bestRange: [...bestRange],
        codeLine: 3,
        description: `收縮視窗：left 移至 ${left}，目前集合為 {${Array.from(seen).join(', ')}}。`
      })
    }

    seen.add(ch)
    const len = right - left + 1
    const improved = len > bestLen
    if (improved) {
      bestLen = len
      bestRange = [left, right]
    }

    steps.push({
      chars,
      left,
      right,
      duplicateChar: null,
      windowChars: Array.from(seen),
      currentLen: len,
      bestLen,
      bestRange: [...bestRange],
      codeLine: 5,
      description: `納入 '${ch}'，視窗 [${left}..${right}] = "${chars.slice(left, right + 1).join('')}"（長度 ${len}${improved ? '，刷新最長紀錄！' : ''}）。`
    })
  }

  steps.push({
    chars,
    left: bestRange[0],
    right: bestRange[1],
    duplicateChar: null,
    windowChars: chars.slice(bestRange[0], bestRange[1] + 1),
    currentLen: bestLen,
    bestLen,
    bestRange: [...bestRange],
    codeLine: 5,
    description: `掃描完成！最長無重複子字串為 "${chars.slice(bestRange[0], bestRange[1] + 1).join('')}"，長度 ${bestLen}。`
  })

  return steps
}
