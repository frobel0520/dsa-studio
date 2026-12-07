import { describe, expect, it } from 'vitest'
import { generateCoinChangeSteps } from '../coinChange'
import { generateFloydCycleSteps } from '../floydCycle'
import { generateMergeIntervalsSteps } from '../mergeIntervals'
import { generateTopoSortSteps } from '../topologicalSort'
import { generateTrieSteps } from '../trie'
import type { GraphEdge, GraphNode } from '../types'

describe('Phase 1 Batch 3 step generators', () => {
  it('computes valid topological order with Kahn BFS', () => {
    const nodes: GraphNode[] = [
      { id: 0, label: '0', x: 0, y: 0 },
      { id: 1, label: '1', x: 0, y: 0 },
      { id: 2, label: '2', x: 0, y: 0 },
      { id: 3, label: '3', x: 0, y: 0 }
    ]
    const edges: GraphEdge[] = [
      { from: 0, to: 1 },
      { from: 0, to: 2 },
      { from: 1, to: 3 },
      { from: 2, to: 3 }
    ]
    const last = generateTopoSortSteps(nodes, edges).at(-1)!
    expect(last.order).toEqual([0, 1, 2, 3])
  })

  it('shares prefix nodes in Trie insertion', () => {
    const last = generateTrieSteps(['app', 'apple']).at(-1)!
    // root + a + p + p + l + e = 6 nodes
    expect(last.nodes.length).toBe(6)
    expect(last.nodes.filter((n) => n.isEnd).length).toBe(2)
  })

  it('finds minimum coins in 1-D DP Coin Change', () => {
    const last = generateCoinChangeSteps([1, 3, 4], 6).at(-1)!
    expect(last.dp[6]).toBe(2) // 3 + 3 (greedy 4+1+1 would be 3!)
  })

  it('merges overlapping intervals', () => {
    const last = generateMergeIntervalsSteps([
      [1, 3],
      [8, 10],
      [2, 6],
      [15, 18]
    ]).at(-1)!
    expect(last.merged).toEqual([
      [1, 6],
      [8, 10],
      [15, 18]
    ])
  })

  it('detects cycle and non-cycle with Floyd slow/fast pointers', () => {
    const withCycle = generateFloydCycleSteps([3, 2, 0, -4], 1)
    expect(withCycle.at(-1)?.met).toBe(true)

    const noCycle = generateFloydCycleSteps([1, 2, 3, 4], null)
    expect(noCycle.at(-1)?.met).toBe(false)
  })
})
