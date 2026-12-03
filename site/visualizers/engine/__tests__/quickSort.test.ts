import { describe, expect, it } from 'vitest'
import { generateQuickSortSteps } from '../quickSort'

describe('generateQuickSortSteps', () => {
  it('sorts an unsorted array while preserving item IDs at every step', () => {
    const input = [38, 12, 45, 7, 29, 18]
    const steps = generateQuickSortSteps(input)
    expect(steps.length).toBeGreaterThan(2)

    const initialIds = steps[0].items.map((x) => x.id).sort()
    for (const step of steps) {
      expect(step.items.map((x) => x.id).sort()).toEqual(initialIds)
    }

    const finalValues = steps[steps.length - 1].items.map((x) => x.value)
    expect(finalValues).toEqual([7, 12, 18, 29, 38, 45])
    expect(steps[steps.length - 1].sortedIds.length).toBe(input.length)
  })

  it('handles empty and single-element arrays', () => {
    const emptySteps = generateQuickSortSteps([])
    expect(emptySteps[emptySteps.length - 1].items).toEqual([])

    const singleSteps = generateQuickSortSteps([42])
    expect(singleSteps[singleSteps.length - 1].items.map((x) => x.value)).toEqual([42])
  })

  it('handles duplicates and reverse-sorted arrays', () => {
    const steps = generateQuickSortSteps([5, 5, 3, 2, 1, 3])
    const finalValues = steps[steps.length - 1].items.map((x) => x.value)
    expect(finalValues).toEqual([1, 2, 3, 3, 5, 5])
  })
})
