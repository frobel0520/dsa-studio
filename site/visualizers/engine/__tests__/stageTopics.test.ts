import { describe, expect, it } from 'vitest'
import { generateDpLcsSteps } from '../dpLcs'
import { generateGraphBfsSteps } from '../graphBfs'
import { generateReverseLinkedListSteps } from '../linkedList'
import type { GraphEdge, GraphNode } from '../types'

describe('MVP BFS, Linked List, and 2D DP step generators', () => {
  it('computes shortest-path distances and level order in Graph BFS', () => {
    const nodes: GraphNode[] = [
      { id: 0, label: 'A', x: 0, y: 0 },
      { id: 1, label: 'B', x: 1, y: 0 },
      { id: 2, label: 'C', x: 2, y: 0 },
      { id: 3, label: 'D', x: 3, y: 0 }
    ]
    const edges: GraphEdge[] = [
      { from: 0, to: 1 },
      { from: 0, to: 2 },
      { from: 1, to: 3 }
    ]
    const steps = generateGraphBfsSteps(nodes, edges, 0)
    const last = steps[steps.length - 1]
    expect(last.traversalOrder).toEqual([0, 1, 2, 3])
    expect(last.distances).toEqual({ 0: 0, 1: 1, 2: 1, 3: 2 })
    expect(last.queue).toEqual([])
  })

  it('reverses all next pointers in Reverse Linked List', () => {
    const steps = generateReverseLinkedListSteps([1, 2, 3, 4])
    const last = steps[steps.length - 1]
    expect(last.nextPtrs).toEqual([null, 0, 1, 2])
    expect(last.prev).toBe(3)
    expect(last.curr).toBeNull()
  })

  it('computes correct LCS length in 2D DP table', () => {
    const steps = generateDpLcsSteps('abcde', 'ace')
    const last = steps[steps.length - 1]
    expect(last.dp[5][3]).toBe(3)
  })
})
