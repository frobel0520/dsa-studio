import { describe, expect, it } from 'vitest'
import { generateBinarySearchSteps } from '../binarySearch'
import { generateMonotonicStackSteps } from '../monotonicStack'
import { generateSlidingWindowSteps } from '../slidingWindow'
import { generateTwoPointersSteps } from '../twoPointers'

describe('MVP array & pointer step generators', () => {
  it('computes max water area in Two Pointers', () => {
    const steps = generateTwoPointersSteps([1, 8, 6, 2, 5, 4, 8, 3, 7])
    const last = steps[steps.length - 1]
    expect(last.bestArea).toBe(49)
    expect(last.bestPair).toEqual([1, 8])
  })

  it('finds longest unique substring in Sliding Window', () => {
    const steps = generateSlidingWindowSteps('abcabcbb')
    expect(steps[steps.length - 1].bestLen).toBe(3)

    const steps2 = generateSlidingWindowSteps('pwwkew')
    expect(steps2[steps2.length - 1].bestLen).toBe(3)
  })

  it('finds existing target and returns -1 when missing in Binary Search', () => {
    const found = generateBinarySearchSteps([-1, 0, 3, 5, 9, 12], 9)
    expect(found[found.length - 1].foundIndex).toBe(4)

    const missing = generateBinarySearchSteps([-1, 0, 3, 5, 9, 12], 2)
    expect(missing[missing.length - 1].foundIndex).toBe(-1)
  })

  it('computes waiting days in Monotonic Stack', () => {
    const steps = generateMonotonicStackSteps([73, 74, 75, 71, 69, 72, 76, 73])
    expect(steps[steps.length - 1].answers).toEqual([1, 1, 4, 2, 1, 1, 0, 0])
  })
})
