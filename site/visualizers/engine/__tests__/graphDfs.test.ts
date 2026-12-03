import { describe, expect, it } from 'vitest'
import { generateGraphDfsSteps } from '../graphDfs'
import type { GraphEdge, GraphNode } from '../types'

const NODES: GraphNode[] = [
  { id: 0, label: 'A', x: 0, y: 0 },
  { id: 1, label: 'B', x: 100, y: 0 },
  { id: 2, label: 'C', x: 200, y: 0 },
  { id: 3, label: 'D', x: 100, y: 100 }
]

const EDGES: GraphEdge[] = [
  { from: 0, to: 1 },
  { from: 0, to: 3 },
  { from: 1, to: 2 },
  { from: 1, to: 3 }
]

describe('generateGraphDfsSteps', () => {
  it('visits all reachable nodes without infinite loop on cycles and empties call stack', () => {
    const steps = generateGraphDfsSteps(NODES, EDGES, 0, false)
    const last = steps[steps.length - 1]

    expect(last.traversalOrder).toEqual([0, 1, 2, 3])
    expect(last.visited.sort((a, b) => a - b)).toEqual([0, 1, 2, 3])
    expect(last.callStack).toEqual([])
  })

  it('respects directed edges', () => {
    const steps = generateGraphDfsSteps(NODES, EDGES, 1, true)
    const last = steps[steps.length - 1]

    expect(last.traversalOrder).toEqual([1, 2, 3])
    expect(last.visited).not.toContain(0)
  })
})
