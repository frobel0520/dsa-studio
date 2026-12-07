import { describe, expect, it } from 'vitest'
import { generateBacktrackingSteps } from '../backtracking'
import { generateBinaryHeapSteps } from '../binaryHeap'
import { generateBinaryTreeDfsSteps, type TreeNodeSpec } from '../binaryTreeDfs'
import { generateDijkstraSteps, type WeightedEdge } from '../dijkstra'
import type { GraphNode } from '../types'
import { generateUnionFindSteps } from '../unionFind'

describe('Phase 1 Batch 2 step generators', () => {
  it('generates all 2^n subsets in Backtracking', () => {
    const steps = generateBacktrackingSteps([1, 2, 3])
    const last = steps[steps.length - 1]
    expect(last.results.length).toBe(8)
    expect(last.currentPath).toEqual([])
  })

  it('produces preorder, inorder, and postorder in Binary Tree DFS', () => {
    const nodes: TreeNodeSpec[] = [
      { id: 0, val: 4, left: 1, right: 2, x: 0, y: 0 },
      { id: 1, val: 2, left: 3, right: 4, x: 0, y: 0 },
      { id: 2, val: 6, left: null, right: null, x: 0, y: 0 },
      { id: 3, val: 1, left: null, right: null, x: 0, y: 0 },
      { id: 4, val: 3, left: null, right: null, x: 0, y: 0 }
    ]
    expect(generateBinaryTreeDfsSteps(nodes, 0, 'preorder').at(-1)?.output).toEqual([4, 2, 1, 3, 6])
    expect(generateBinaryTreeDfsSteps(nodes, 0, 'inorder').at(-1)?.output).toEqual([1, 2, 3, 4, 6])
    expect(generateBinaryTreeDfsSteps(nodes, 0, 'postorder').at(-1)?.output).toEqual([1, 3, 2, 6, 4])
  })

  it('maintains Min-Heap invariant across push and pop_min', () => {
    const steps = generateBinaryHeapSteps([25, 10, 18, 5, 14, 7], 1)
    const last = steps[steps.length - 1]
    expect(last.heap.length).toBe(5)
    expect(last.heap[0]).toBe(7)
    for (let i = 1; i < last.heap.length; i += 1) {
      expect(last.heap[Math.floor((i - 1) / 2)]).toBeLessThanOrEqual(last.heap[i])
    }
  })

  it('detects cycle edge and counts connected components in Union-Find', () => {
    const steps = generateUnionFindSteps(4, [
      [0, 1],
      [1, 2],
      [2, 0]
    ])
    const cycleStep = steps.find((s) => s.cycleEdge !== null)
    expect(cycleStep?.cycleEdge).toEqual([2, 0])
    expect(steps.at(-1)?.components).toBe(2)
  })

  it('computes shortest paths in Dijkstra', () => {
    const nodes: GraphNode[] = [
      { id: 0, label: 'A', x: 0, y: 0 },
      { id: 1, label: 'B', x: 0, y: 0 },
      { id: 2, label: 'C', x: 0, y: 0 },
      { id: 3, label: 'D', x: 0, y: 0 }
    ]
    const edges: WeightedEdge[] = [
      { from: 0, to: 1, weight: 4 },
      { from: 0, to: 2, weight: 1 },
      { from: 2, to: 1, weight: 2 },
      { from: 1, to: 3, weight: 1 },
      { from: 2, to: 3, weight: 5 }
    ]
    const last = generateDijkstraSteps(nodes, edges, 0).at(-1)!
    expect(last.dist).toEqual({ 0: 0, 1: 3, 2: 1, 3: 4 })
  })
})
