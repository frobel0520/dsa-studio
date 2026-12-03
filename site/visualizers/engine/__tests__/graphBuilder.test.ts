import { describe, expect, it } from 'vitest'
import { generateGraphBuildSteps } from '../graphBuilder'
import type { GraphEdge, GraphNode } from '../types'

const NODES: GraphNode[] = [
  { id: 0, label: 'A', x: 0, y: 0 },
  { id: 1, label: 'B', x: 100, y: 0 },
  { id: 2, label: 'C', x: 50, y: 100 }
]

const EDGES: GraphEdge[] = [
  { from: 0, to: 1 },
  { from: 1, to: 2 }
]

describe('generateGraphBuildSteps', () => {
  it('builds symmetric adjacency list and matrix for undirected graph', () => {
    const steps = generateGraphBuildSteps(NODES, EDGES, false)
    const last = steps[steps.length - 1]

    expect(last.adjacencyList[0]).toEqual([1])
    expect(last.adjacencyList[1]).toEqual([0, 2])
    expect(last.adjacencyList[2]).toEqual([1])

    expect(last.adjacencyMatrix).toEqual([
      [0, 1, 0],
      [1, 0, 1],
      [0, 1, 0]
    ])
  })

  it('builds asymmetric adjacency list and matrix for directed graph', () => {
    const steps = generateGraphBuildSteps(NODES, EDGES, true)
    const last = steps[steps.length - 1]

    expect(last.adjacencyList[0]).toEqual([1])
    expect(last.adjacencyList[1]).toEqual([2])
    expect(last.adjacencyList[2]).toEqual([])

    expect(last.adjacencyMatrix).toEqual([
      [0, 1, 0],
      [0, 0, 1],
      [0, 0, 0]
    ])
  })
})
