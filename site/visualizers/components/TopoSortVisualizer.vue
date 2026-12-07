<script setup lang="ts">
import { Motion } from 'motion-v'
import { computed, ref } from 'vue'
import {
  TOPO_SORT_PSEUDOCODE,
  generateTopoSortSteps
} from '../engine/topologicalSort'
import type { GraphEdge, GraphNode } from '../engine/types'
import CodeTrace from './CodeTrace.vue'
import StepPlayer from './StepPlayer.vue'

const NODES: GraphNode[] = [
  { id: 0, label: 'C0', x: 60, y: 110 },
  { id: 1, label: 'C1', x: 165, y: 45 },
  { id: 2, label: 'C2', x: 165, y: 175 },
  { id: 3, label: 'C3', x: 285, y: 110 }
]

const PRESETS: Record<string, { label: string; edges: GraphEdge[] }> = {
  dag: {
    label: '無環 DAG（可修完）',
    edges: [
      { from: 0, to: 1 },
      { from: 0, to: 2 },
      { from: 1, to: 3 },
      { from: 2, to: 3 }
    ]
  },
  cycle: {
    label: '循環依賴（偵測成環）',
    edges: [
      { from: 0, to: 1 },
      { from: 1, to: 3 },
      { from: 3, to: 2 },
      { from: 2, to: 1 }
    ]
  }
}

const activePreset = ref('dag')
const currentStep = ref(0)

const edges = computed(() => PRESETS[activePreset.value].edges)
const steps = computed(() => generateTopoSortSteps(NODES, edges.value))
const step = computed(() => steps.value[currentStep.value] ?? steps.value[0])

function selectPreset(key: string): void {
  activePreset.value = key
  currentStep.value = 0
}

function nodeById(id: number): GraphNode {
  return NODES.find((n) => n.id === id) ?? NODES[0]
}

function edgePos(edge: GraphEdge) {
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
    y2: t.y - (dy / len) * (r + 7)
  }
}

function isActiveEdge(edge: GraphEdge): boolean {
  const a = step.value.activeEdge
  return a !== null && a.from === edge.from && a.to === edge.to
}
</script>

<template>
  <Motion
    as="section"
    :initial="{ opacity: 0, y: 10 }"
    :animate="{ opacity: 1, y: 0 }"
    :transition="{ duration: 0.35 }"
    class="dsa-viz-card"
    aria-label="Topological Sort 互動動畫"
  >
    <div class="dsa-viz-toolbar">
      <div class="dsa-preset-group">
        <button
          v-for="(p, key) in PRESETS"
          :key="key"
          type="button"
          class="dsa-chip"
          :class="{ active: activePreset === key }"
          @click="selectPreset(key)"
        >
          {{ p.label }}
        </button>
      </div>
      <div class="dsa-edge-summary">
        Queue (in=0)：
        <span v-for="id in step.queue" :key="id" class="dsa-pointer-pill">
          {{ nodeById(id).label }}
        </span>
        <span v-if="step.queue.length === 0" class="dsa-empty-hint">空</span>
      </div>
    </div>

    <div class="dsa-workbench-grid">
      <div class="dsa-svg-box">
        <div class="dsa-panel-title">Kahn's BFS 拓撲排序（下方數字為剩餘入度 in）</div>
        <svg viewBox="0 0 350 220" class="dsa-graph-svg" role="img" aria-label="拓撲排序依賴圖">
          <defs>
            <marker
              id="topo-arrow"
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
              id="topo-arrow-active"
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

          <line
            v-for="(edge, idx) in edges"
            :key="idx"
            :x1="edgePos(edge).x1"
            :y1="edgePos(edge).y1"
            :x2="edgePos(edge).x2"
            :y2="edgePos(edge).y2"
            class="dsa-graph-edge"
            :class="{ 'is-active': isActiveEdge(edge) }"
            :marker-end="isActiveEdge(edge) ? 'url(#topo-arrow-active)' : 'url(#topo-arrow)'"
          />

          <g v-for="node in NODES" :key="node.id">
            <circle
              :cx="node.x"
              :cy="node.y"
              r="20"
              class="dsa-graph-node"
              :class="{
                'is-current': step.currentNode === node.id,
                'is-visited': step.order.includes(node.id) && step.currentNode !== node.id,
                'is-in-stack': step.queue.includes(node.id) && step.currentNode !== node.id
              }"
            />
            <text :x="node.x" :y="node.y + 5" text-anchor="middle" class="dsa-graph-label">
              {{ node.label }}
            </text>
            <text
              :x="node.x"
              :y="node.y + 33"
              text-anchor="middle"
              font-size="11"
              font-weight="700"
              fill="var(--dsa-compare)"
            >
              in={{ step.indegree[node.id] }}
            </text>
          </g>
        </svg>

        <div class="dsa-panel" style="margin-top: 0.5rem">
          <div class="dsa-panel-title">拓撲排序結果（order）</div>
          <div class="dsa-order-row">
            <span v-for="id in step.order" :key="id" class="dsa-order-pill">
              {{ nodeById(id).label }}
            </span>
            <span v-if="step.order.length === 0" class="dsa-empty-hint">尚未取出節點</span>
          </div>
        </div>
      </div>

      <CodeTrace
        title="Kahn's BFS 程式碼同步追蹤"
        :lines="TOPO_SORT_PSEUDOCODE"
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
