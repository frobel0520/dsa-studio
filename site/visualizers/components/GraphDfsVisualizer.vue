<script setup lang="ts">
import { computed, ref } from 'vue'
import { GRAPH_DFS_PSEUDOCODE, generateGraphDfsSteps } from '../engine/graphDfs'
import type { GraphEdge, GraphNode } from '../engine/types'
import CodeTrace from './CodeTrace.vue'
import StepPlayer from './StepPlayer.vue'

const NODES: GraphNode[] = [
  { id: 0, label: 'A', x: 190, y: 36 },
  { id: 1, label: 'B', x: 90, y: 100 },
  { id: 2, label: 'C', x: 290, y: 100 },
  { id: 3, label: 'D', x: 55, y: 195 },
  { id: 4, label: 'E', x: 155, y: 195 },
  { id: 5, label: 'F', x: 290, y: 195 }
]

const EDGES: GraphEdge[] = [
  { from: 0, to: 1 },
  { from: 0, to: 2 },
  { from: 1, to: 3 },
  { from: 1, to: 4 },
  { from: 2, to: 5 },
  { from: 4, to: 5 }
]

const startNode = ref(0)
const currentStep = ref(0)

const steps = computed(() =>
  generateGraphDfsSteps(NODES, EDGES, startNode.value, false)
)
const step = computed(() => steps.value[currentStep.value] ?? steps.value[0])

function setStartNode(id: number): void {
  startNode.value = id
  currentStep.value = 0
}

function nodeById(id: number): GraphNode {
  return NODES.find((n) => n.id === id) ?? NODES[0]
}

function sameUndirectedEdge(a: GraphEdge | null, b: GraphEdge): boolean {
  if (!a) return false
  return (
    (a.from === b.from && a.to === b.to) ||
    (a.from === b.to && a.to === b.from)
  )
}

function edgeClass(edge: GraphEdge): Record<string, boolean> {
  const s = step.value
  return {
    'is-active': sameUndirectedEdge(s.activeTreeEdge, edge),
    'is-checking': sameUndirectedEdge(s.checkingEdge, edge),
    'is-backtrack': sameUndirectedEdge(s.backtrackEdge, edge),
    'is-explored': s.exploredEdges.some((e) => sameUndirectedEdge(e, edge))
  }
}

function nodeClass(id: number): Record<string, boolean> {
  const s = step.value
  return {
    'is-current': s.currentNode === id,
    'is-in-stack': s.callStack.includes(id) && s.currentNode !== id,
    'is-visited': s.visited.includes(id) && !s.callStack.includes(id)
  }
}
</script>

<template>
  <section class="dsa-viz-card" aria-label="DFS 走訪互動動畫">
    <div class="dsa-viz-toolbar">
      <div class="dsa-preset-group">
        <span class="dsa-toolbar-label">起點節點：</span>
        <button
          v-for="node in NODES"
          :key="node.id"
          type="button"
          class="dsa-chip"
          :class="{ active: startNode === node.id }"
          @click="setStartNode(node.id)"
        >
          {{ node.label }}
        </button>
      </div>

      <div class="dsa-legend">
        <span class="dsa-legend-item"><i class="dot pivot" />目前節點</span>
        <span class="dsa-legend-item"><i class="dot comparing" />Call Stack 中</span>
        <span class="dsa-legend-item"><i class="dot sorted" />已完成回溯</span>
      </div>
    </div>

    <div class="dsa-graph-grid">
      <div class="dsa-svg-box">
        <div class="dsa-panel-title">DFS 走訪過程</div>
        <svg viewBox="0 0 360 235" class="dsa-graph-svg" role="img" aria-label="DFS 圖形走訪動畫">
          <line
            v-for="(edge, idx) in EDGES"
            :key="idx"
            :x1="nodeById(edge.from).x"
            :y1="nodeById(edge.from).y"
            :x2="nodeById(edge.to).x"
            :y2="nodeById(edge.to).y"
            class="dsa-graph-edge"
            :class="edgeClass(edge)"
          />

          <g v-for="node in NODES" :key="node.id">
            <circle
              v-if="step.currentNode === node.id"
              :cx="node.x"
              :cy="node.y"
              r="27"
              class="dsa-pulse-ring"
            />
            <circle
              :cx="node.x"
              :cy="node.y"
              r="20"
              class="dsa-graph-node"
              :class="nodeClass(node.id)"
            />
            <text :x="node.x" :y="node.y + 5" text-anchor="middle" class="dsa-graph-label">
              {{ node.label }}
            </text>
          </g>
        </svg>
      </div>

      <div class="dsa-struct-panels">
        <div class="dsa-panel">
          <div class="dsa-panel-title">Call Stack（頂端在最上）</div>
          <TransitionGroup name="dsa-stack" tag="div" class="dsa-stack-list">
            <div
              v-for="id in [...step.callStack].reverse()"
              :key="id"
              class="dsa-stack-frame"
              :class="{ top: id === step.currentNode }"
            >
              dfs({{ nodeById(id).label }})
            </div>
          </TransitionGroup>
          <div v-if="step.callStack.length === 0" class="dsa-empty-hint">
            （Call Stack 為空）
          </div>
        </div>

        <div class="dsa-panel">
          <div class="dsa-panel-title">走訪順序（Traversal Order）</div>
          <div class="dsa-order-row">
            <span
              v-for="id in step.traversalOrder"
              :key="id"
              class="dsa-order-pill"
            >
              {{ nodeById(id).label }}
            </span>
            <span v-if="step.traversalOrder.length === 0" class="dsa-empty-hint">
              尚未開始
            </span>
          </div>
        </div>
      </div>
    </div>

    <StepPlayer
      v-model:current-step="currentStep"
      :total-steps="steps.length"
      :description="step.description"
    />

    <CodeTrace
      title="DFS 遞迴執行追蹤"
      :lines="GRAPH_DFS_PSEUDOCODE"
      :active-line="step.codeLine"
    />
  </section>
</template>
