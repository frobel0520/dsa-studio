import { describe, expect, it } from 'vitest'
import { generateBitXorSteps } from '../bitXor'
import { generateHashMapSteps } from '../hashMap'
import { generateKadaneSteps } from '../kadane'
import { generateLruCacheSteps } from '../lruCache'
import { generatePrefixProductSteps } from '../prefixProduct'

describe('Phase 1 Batch 4 step generators', () => {
  it('finds complement indices in Hash Map Two Sum', () => {
    const last = generateHashMapSteps([2, 7, 11, 15], 9).at(-1)!
    expect(last.matchedPair).toEqual([0, 1])
  })

  it('computes product except self without division', () => {
    const last = generatePrefixProductSteps([1, 2, 3, 4]).at(-1)!
    expect(last.res).toEqual([24, 12, 8, 6])
  })

  it('evicts least recently used key when LRU Cache exceeds capacity', () => {
    const steps = generateLruCacheSteps(2, [
      { type: 'put', key: 'A', value: 1 },
      { type: 'put', key: 'B', value: 2 },
      { type: 'get', key: 'A' },
      { type: 'put', key: 'C', value: 3 }
    ])
    const evictStep = steps.find((s) => s.evictedKey !== null)
    expect(evictStep?.evictedKey).toBe('B')
    expect(steps.at(-1)?.order.map((x) => x.key)).toEqual(['C', 'A'])
  })

  it('computes maximum subarray sum with Kadane', () => {
    const last = generateKadaneSteps([-2, 1, -3, 4, -1, 2, 1, -5, 4]).at(-1)!
    expect(last.bestSum).toBe(6)
    expect(last.bestRange).toEqual([3, 6])
  })

  it('cancels duplicate pairs using XOR to find Single Number', () => {
    const last = generateBitXorSteps([4, 1, 2, 1, 2]).at(-1)!
    expect(last.acc).toBe(4)
  })
})
