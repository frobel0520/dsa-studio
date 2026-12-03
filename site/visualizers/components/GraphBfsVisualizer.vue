<script setup lang="ts">
import { Motion } from 'motion-v'
import { computed, ref } from 'vue'
import { GRAPH_BFS_PSEUDOCODE, generateGraphBfsSteps } from '../engine/graphBfs'
import type { GraphEdge, GraphNode } from '../engine/types'
import CodeTrace from './CodeTrace.vue'
import StepPlayer from './StepPlayer.vue'

const NODES: GraphNode[] = [
  { id: 0, label: 'A', x: 185, y: 36 },
  { id: 1, label: 'B', x: 85, y: 100 },
  { id: 2, label: 'C', x: 285, y: 100 },
  { id: 3, label: 'D', x: 50, y: 195 },
  { id: 4, label: 'E', x: 155, y: 195 },
  { id: 5, label: 'F', x: 285, y: 195 }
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

const steps = computed(() => generateGraphBfsSteps(NODES, EDGES, startNode.value))
const step = computed(() => steps.value[currentStep.value] ?? steps.value[0])

function setStartNode(id: number): void {
  startNode.value = id
  currentStep.value = 0
}

function nodeById(id: number): GraphNode {
  return NODES.find((n) => n.id === id) ?? NODES[0]
}

function sameEdge(a: GraphEdge | null, b: GraphEdge): boolean {
  if (!a) return false
  return (
    (a.from === b.from && a.to === b.to) ||
    (a.from === b.to && a.to === b.from)
  )
}
</script>

<template>
  <Motion
    as="section"
    :initial="{ opacity: 0, y: 10 }"
    :animate="{ opacity: 1, y: 0 }"
    :transition="{ duration: 0.35 }"
    class="dsa-viz-card"
    aria-label="Graph BFS 互動動畫"
  >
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
        <span class="dsa-legend-item"><i class="dot pivot" />目前展開</span>
        <span class="dsa-legend-item"><i class="dot comparing" />在 Queue 中</span>
        <span class="dsa-legend-item"><i class="dot sorted" />已走訪</span>
      </div>
    </div>

    <div class="dsa-graph-grid">
      <div class="dsa-svg-box">
        <div class="dsa-panel-title">BFS 逐層擴散（數字為最短步數 dist）</div>
        <svg viewBox="0 0 360 235" class="dsa-graph-svg" role="img" aria-label="BFS 圖形走訪動畫">
          <line
            v-for="(edge, idx) in EDGES"
            :key="idx"
            :x1="nodeById(edge.from).x"
            :y1="nodeById(edge.from).y"
            :x2="nodeById(edge.to).x"
            :y2="nodeById(edge.to).y"
            class="dsa-graph-edge"
            :class="{ 'is-active': sameEdge(step.activeEdge, edge) }"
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
              :class="{
                'is-current': step.currentNode === node.id,
                'is-in-stack':
                  step.queue.includes(node.id) && step.currentNode !== node.id,
                'is-visited':
                  step.visited.includes(node.id) &&
                  !step.queue.includes(node.id) &&
                  step.currentNode !== node.id
              }"
            />
            <text :x="node.x" :y="node.y + 5" text-anchor="middle" class="dsa-graph-label">
              {{ node.label }}
            </text>
            <text
              v-if="step.distances[node.id] !== undefined"
              :x="node.x + 24"
              :y="node.y - 14"
              font-size="11"
              font-weight="700"
              fill="var(--dsa-accent)"
            >
              d={{ step.distances[node.id] }}
            </text>
          </g>
        </svg>
      </div>

      <div class="dsa-struct-panels">
        <div class="dsa-panel">
          <div class="dsa-panel-title">Queue（先進先出，左側為隊頭）</div>
          <div class="dsa-order-row">
            <span v-for="id in step.queue" :key="id" class="dsa-pointer-pill" style="font-size: 0.85rem; padding: 3px 9px">
              {{ nodeById(id).label }}
            </span>
            <span v-if="step.queue.length === 0" class="dsa-empty-hint">（Queue 為空）</span>
          </div>
        </div>

        <CodeTrace
          title="BFS 程式碼同步追蹤"
          :lines="GRAPH_BFS_PSEUDOCODE"
          :active-line="step.codeLine"
        />
      </div>
    </div>

    <StepPlayer
      v-model:current-step="currentStep"
      :total-steps="steps.length"
      :description="step.description"
    />
  </Motion>
</template>
