export interface FloydCycleStep {
  values: number[]
  cycleTarget: number | null
  slow: number
  fast: number | null
  met: boolean
  codeLine: number
  description: string
}

export const FLOYD_CYCLE_PSEUDOCODE = [
  'slow = head; fast = head',
  'while fast and fast.next:',
  '    slow = slow.next        # 烏龜走 1 步',
  '    fast = fast.next.next   # 兔子走 2 步',
  '    if slow == fast:',
  '        return True         # 相遇 → 必有環！',
  'return False                # 兔子先到 None → 無環'
]

export function generateFloydCycleSteps(
  values: number[],
  cycleTarget: number | null
): FloydCycleStep[] {
  const n = values.length
  const nextOf = (idx: number | null): number | null => {
    if (idx === null) return null
    if (idx + 1 < n) return idx + 1
    return cycleTarget
  }

  let slow = 0
  let fast: number | null = 0
  const steps: FloydCycleStep[] = []

  steps.push({
    values,
    cycleTarget,
    slow,
    fast,
    met: false,
    codeLine: 0,
    description: '初始化 slow（烏龜）與 fast（兔子）皆從頭節點 index 0 出發。'
  })

  for (let guard = 0; guard < n * 3 + 4; guard += 1) {
    if (fast === null || nextOf(fast) === null) {
      steps.push({
        values,
        cycleTarget,
        slow,
        fast: null,
        met: false,
        codeLine: 6,
        description: 'fast 到達串列尾端（None），確定此鏈結串列沒有環！'
      })
      return steps
    }

    slow = nextOf(slow)!
    fast = nextOf(nextOf(fast))

    if (slow === fast) {
      steps.push({
        values,
        cycleTarget,
        slow,
        fast,
        met: true,
        codeLine: 5,
        description: `第 ${guard + 1} 輪：slow 與 fast 在節點 ${values[slow]}（index ${slow}）相遇！因為兔子每步多追近 1 格，相遇即證明必有環。`
      })
      return steps
    }

    steps.push({
      values,
      cycleTarget,
      slow,
      fast,
      met: false,
      codeLine: 3,
      description: `第 ${guard + 1} 輪：slow 走 1 步到 ${values[slow]}，fast 走 2 步到 ${fast === null ? 'None' : values[fast]}。`
    })
  }

  return steps
}
