<script setup lang="ts">
import { Motion } from 'motion-v'
import { computed, ref } from 'vue'
import {
  DIJKSTRA_PSEUDOCODE,
  type WeightedEdge,
  generateDijkstraSteps
} from '../engine/dijkstra'
import type { GraphNode } from '../engine/types'
import CodeTrace from './CodeTrace.vue'
import StepPlayer from './StepPlayer.vue'

const NODES: GraphNode[] = [
  { id: 0, label: 'A', x: 55, y: 115 },
  { id: 1, label: 'B', x: 175, y: 45 },
  { id: 2, label: 'C', x: 175, y: 185 },
  { id: 3, label: 'D', x: 305, y: 115 }
]

const EDGES: WeightedEdge[] = [
  { from: 0, to: 1, weight: 4 },
  { from: 0, to: 2, weight: 1 },
  { from: 2, to: 1, weight: 2 },
  { from: 1, to: 3, weight: 1 },
  { from: 2, to: 3, weight: 5 }
]

const currentStep = ref(0)
const steps = computed(() => generateDijkstraSteps(NODES, EDGES, 0))
const step = computed(() => steps.value[currentStep.value] ?? steps.value[0])

function nodeById(id: number): GraphNode {
  return NODES.find((n) => n.id === id) ?? NODES[0]
}

function edgePos(edge: WeightedEdge) {
  const s = nodeById(edge.from)
  const t = nodeById(edge.to)
  const dx = t.x - s.x
  const dy = t.y - s.y
  const len = Math.hypot(dx, dy) || 1
  const r = 22
  return {
    x1: s.x + (dx / len) * r,
    y1: s.y + (dy / len) * r,
    x2: t.x - (dx / len) * (r + 7),
    y2: t.y - (dy / len) * (r + 7),
    mx: (s.x + t.x) / 2,
    my: (s.y + t.y) / 2 - 8
  }
}

function isActiveEdge(edge: WeightedEdge): boolean {
  const a = step.value.activeEdge
  return a !== null && a.from === edge.from && a.to === edge.to
}

function fmtDist(v: number): string {
  return Number.isFinite(v) ? String(v) : '∞'
}
</script>

<template>
  <Motion
    as="section"
    :initial="{ opacity: 0, y: 10 }"
    :animate="{ opacity: 1, y: 0 }"
    :transition="{ duration: 0.35 }"
    class="dsa-viz-card"
    aria-label="Dijkstra 最短路徑互動動畫"
  >
    <div class="dsa-viz-toolbar">
      <div class="dsa-legend">
        <span class="dsa-legend-item"><i class="dot pivot" />目前鬆弛節點</span>
        <span class="dsa-legend-item"><i class="dot sorted" />已鎖定最短路</span>
      </div>
      <div class="dsa-edge-summary">
        Min-Heap PQ：
        <span
          v-for="(item, idx) in step.pq"
          :key="idx"
          class="dsa-pointer-pill"
          style="font-size: 0.78rem; padding: 2px 7px"
        >
          ({{ item.cost }}, {{ nodeById(item.node).label }})
        </span>
        <span v-if="step.pq.length === 0" class="dsa-empty-hint">空</span>
      </div>
    </div>

    <div class="dsa-workbench-grid">
      <div class="dsa-svg-box">
        <div class="dsa-panel-title">加權有向圖（起點 A，觀察經由 C 鬆弛 B 與 D）</div>
        <svg viewBox="0 0 365 225" class="dsa-graph-svg" role="img" aria-label="Dijkstra 加權圖">
          <defs>
            <marker
              id="dijk-arrow"
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto"
            >
              <path d="M 0 1 L 10 5 L 0 9 z" class="dsa-arrow-fill" />
            </marker>
            <marker
              id="dijk-arrow-active"
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="7"
              markerHeight="7"
              orient="auto"
            >
              <path d="M 0 1 L 10 5 L 0 9 z" class="dsa-arrow-fill-active" />
            </marker>
          </defs>

          <g v-for="(edge, idx) in EDGES" :key="idx">
            <line
              :x1="edgePos(edge).x1"
              :y1="edgePos(edge).y1"
              :x2="edgePos(edge).x2"
              :y2="edgePos(edge).y2"
              class="dsa-graph-edge"
              :class="{ 'is-active': isActiveEdge(edge) }"
              :marker-end="isActiveEdge(edge) ? 'url(#dijk-arrow-active)' : 'url(#dijk-arrow)'"
            />
            <text
              :x="edgePos(edge).mx"
              :y="edgePos(edge).my"
              text-anchor="middle"
              font-size="12"
              font-weight="700"
              fill="var(--dsa-accent)"
            >
              {{ edge.weight }}
            </text>
          </g>

          <g v-for="node in NODES" :key="node.id">
            <circle
              v-if="step.currentNode === node.id"
              :cx="node.x"
              :cy="node.y"
              r="26"
              class="dsa-pulse-ring"
            />
            <circle
              :cx="node.x"
              :cy="node.y"
              r="20"
              class="dsa-graph-node"
              :class="{
                'is-current': step.currentNode === node.id,
                'is-visited':
                  step.settled.includes(node.id) && step.currentNode !== node.id
              }"
            />
            <text :x="node.x" :y="node.y + 5" text-anchor="middle" class="dsa-graph-label">
              {{ node.label }}
            </text>
            <text
              :x="node.x"
              :y="node.y + 34"
              text-anchor="middle"
              font-size="11"
              font-weight="700"
              fill="var(--dsa-compare)"
            >
              dist={{ fmtDist(step.dist[node.id]) }}
            </text>
          </g>
        </svg>
      </div>

      <CodeTrace
        title="Dijkstra 鬆弛程式碼同步追蹤"
        :lines="DIJKSTRA_PSEUDOCODE"
        :active-line="step.codeLine"
      />
    </div>

    <StepPlayer
      v-model:current-step="currentStep"
      :total-steps="steps.length"
      :description="step.description"
    />
  </Motion>
</template>
