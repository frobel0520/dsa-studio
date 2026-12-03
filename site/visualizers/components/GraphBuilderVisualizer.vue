<script setup lang="ts">
import { computed, ref } from 'vue'
import {
  GRAPH_BUILD_PSEUDOCODE,
  generateGraphBuildSteps
} from '../engine/graphBuilder'
import type { GraphEdge, GraphNode } from '../engine/types'
import CodeTrace from './CodeTrace.vue'
import StepPlayer from './StepPlayer.vue'

const DEFAULT_NODES: GraphNode[] = [
  { id: 0, label: 'A', x: 75, y: 55 },
  { id: 1, label: 'B', x: 225, y: 45 },
  { id: 2, label: 'C', x: 315, y: 135 },
  { id: 3, label: 'D', x: 185, y: 195 },
  { id: 4, label: 'E', x: 65, y: 165 }
]

const DEFAULT_EDGES: GraphEdge[] = [
  { from: 0, to: 1 },
  { from: 0, to: 4 },
  { from: 1, to: 2 },
  { from: 1, to: 3 },
  { from: 3, to: 4 },
  { from: 2, to: 3 }
]

const directed = ref(false)
const currentStep = ref(0)

const steps = computed(() =>
  generateGraphBuildSteps(DEFAULT_NODES, DEFAULT_EDGES, directed.value)
)
const step = computed(() => steps.value[currentStep.value] ?? steps.value[0])

function setDirected(value: boolean): void {
  directed.value = value
  currentStep.value = 0
}

function nodeById(id: number): GraphNode {
  return DEFAULT_NODES.find((n) => n.id === id) ?? DEFAULT_NODES[0]
}

function edgeCoords(edge: GraphEdge): {
  x1: number
  y1: number
  x2: number
  y2: number
} {
  const src = nodeById(edge.from)
  const dst = nodeById(edge.to)
  const dx = dst.x - src.x
  const dy = dst.y - src.y
  const len = Math.hypot(dx, dy) || 1
  const r = 22
  return {
    x1: src.x + (dx / len) * r,
    y1: src.y + (dy / len) * r,
    x2: dst.x - (dx / len) * (directed.value ? r + 6 : r),
    y2: dst.y - (dy / len) * (directed.value ? r + 6 : r)
  }
}

function isActiveEdge(edge: GraphEdge): boolean {
  const active = step.value.activeEdge
  return active !== null && active.from === edge.from && active.to === edge.to
}

function isCellHighlighted(r: number, c: number): boolean {
  return step.value.highlightedCells.some(([hr, hc]) => hr === r && hc === c)
}

function isNodeActive(id: number): boolean {
  const active = step.value.activeEdge
  return active !== null && (active.from === id || active.to === id)
}
</script>

<template>
  <section class="dsa-viz-card" aria-label="Graph 建圖互動動畫">
    <div class="dsa-viz-toolbar">
      <div class="dsa-preset-group">
        <button
          type="button"
          class="dsa-chip"
          :class="{ active: !directed }"
          @click="setDirected(false)"
        >
          無向圖（Undirected）
        </button>
        <button
          type="button"
          class="dsa-chip"
          :class="{ active: directed }"
          @click="setDirected(true)"
        >
          有向圖（Directed）
        </button>
      </div>
      <div class="dsa-edge-summary">
        Edge List：
        <span
          v-for="(edge, idx) in DEFAULT_EDGES"
          :key="idx"
          class="dsa-edge-pill"
          :class="{
            active: isActiveEdge(edge),
            added: idx < step.addedEdges.length && !isActiveEdge(edge)
          }"
        >
          ({{ nodeById(edge.from).label }}, {{ nodeById(edge.to).label }})
        </span>
      </div>
    </div>

    <div class="dsa-graph-grid">
      <div class="dsa-svg-box">
        <div class="dsa-panel-title">圖形結構（SVG）</div>
        <svg viewBox="0 0 380 240" class="dsa-graph-svg" role="img" aria-label="圖形建構畫面">
          <defs>
            <marker
              id="dsa-arrow-normal"
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path d="M 0 1 L 10 5 L 0 9 z" class="dsa-arrow-fill" />
            </marker>
            <marker
              id="dsa-arrow-active"
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="7"
              markerHeight="7"
              orient="auto-start-reverse"
            >
              <path d="M 0 1 L 10 5 L 0 9 z" class="dsa-arrow-fill-active" />
            </marker>
          </defs>

          <line
            v-for="(edge, idx) in step.addedEdges"
            :key="`${edge.from}-${edge.to}-${idx}`"
            :x1="edgeCoords(edge).x1"
            :y1="edgeCoords(edge).y1"
            :x2="edgeCoords(edge).x2"
            :y2="edgeCoords(edge).y2"
            class="dsa-graph-edge"
            :class="{ 'is-active': isActiveEdge(edge) }"
            :marker-end="
              directed
                ? isActiveEdge(edge)
                  ? 'url(#dsa-arrow-active)'
                  : 'url(#dsa-arrow-normal)'
                : undefined
            "
          />

          <g v-for="node in DEFAULT_NODES" :key="node.id" class="dsa-graph-node-group">
            <circle
              :cx="node.x"
              :cy="node.y"
              r="20"
              class="dsa-graph-node"
              :class="{ 'is-active': isNodeActive(node.id) }"
            />
            <text :x="node.x" :y="node.y + 5" text-anchor="middle" class="dsa-graph-label">
              {{ node.label }}
            </text>
          </g>
        </svg>
      </div>

      <div class="dsa-struct-panels">
        <div class="dsa-panel">
          <div class="dsa-panel-title">鄰接表（Adjacency List）</div>
          <ul class="dsa-adj-list">
            <li
              v-for="node in DEFAULT_NODES"
              :key="node.id"
              :class="{ highlight: step.highlightedListKeys.includes(node.id) }"
            >
              <span class="dsa-adj-key">{{ node.label }}</span>
              <span class="dsa-adj-arrow">→</span>
              <span class="dsa-adj-vals">
                [{{
                  step.adjacencyList[node.id]
                    .map((n) => nodeById(n).label)
                    .join(', ')
                }}]
              </span>
            </li>
          </ul>
        </div>

        <div class="dsa-panel">
          <div class="dsa-panel-title">鄰接矩陣（Adjacency Matrix）</div>
          <table class="dsa-matrix">
            <thead>
              <tr>
                <th />
                <th v-for="col in DEFAULT_NODES" :key="col.id">{{ col.label }}</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="row in DEFAULT_NODES" :key="row.id">
                <th>{{ row.label }}</th>
                <td
                  v-for="col in DEFAULT_NODES"
                  :key="col.id"
                  :class="{
                    one: step.adjacencyMatrix[row.id][col.id] === 1,
                    highlight: isCellHighlighted(row.id, col.id)
                  }"
                >
                  {{ step.adjacencyMatrix[row.id][col.id] }}
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>

    <StepPlayer
      v-model:current-step="currentStep"
      :total-steps="steps.length"
      :description="step.description"
    />

    <CodeTrace
      title="建圖流程追蹤"
      :lines="GRAPH_BUILD_PSEUDOCODE"
      :active-line="step.codeLine"
    />
  </section>
</template>
