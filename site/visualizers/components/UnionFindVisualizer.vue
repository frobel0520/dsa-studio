<script setup lang="ts">
import { Motion } from 'motion-v'
import { computed, ref } from 'vue'
import {
  UNION_FIND_PSEUDOCODE,
  generateUnionFindSteps
} from '../engine/unionFind'
import CodeTrace from './CodeTrace.vue'
import StepPlayer from './StepPlayer.vue'

const COORDS = [
  { id: 0, label: '0', x: 75, y: 55 },
  { id: 1, label: '1', x: 205, y: 45 },
  { id: 2, label: '2', x: 300, y: 120 },
  { id: 3, label: '3', x: 185, y: 185 },
  { id: 4, label: '4', x: 65, y: 165 }
]

const EDGES: Array<[number, number]> = [
  [0, 1],
  [1, 2],
  [3, 4],
  [2, 0],
  [2, 3]
]

const currentStep = ref(0)
const steps = computed(() => generateUnionFindSteps(COORDS.length, EDGES))
const step = computed(() => steps.value[currentStep.value] ?? steps.value[0])

function isSameEdge(a: [number, number] | null, b: [number, number]): boolean {
  if (!a) return false
  return (a[0] === b[0] && a[1] === b[1]) || (a[0] === b[1] && a[1] === b[0])
}
</script>

<template>
  <Motion
    as="section"
    :initial="{ opacity: 0, y: 10 }"
    :animate="{ opacity: 1, y: 0 }"
    :transition="{ duration: 0.35 }"
    class="dsa-viz-card"
    aria-label="Union-Find 並查集互動動畫"
  >
    <div class="dsa-viz-toolbar">
      <div class="dsa-edge-summary">
        依序加入邊：
        <span
          v-for="(edge, idx) in EDGES"
          :key="idx"
          class="dsa-edge-pill"
          :class="{
            active: isSameEdge(step.activeEdge, edge),
            added: step.processedEdges.some((e) => isSameEdge(e, edge))
          }"
        >
          ({{ edge[0] }}, {{ edge[1] }})
        </span>
      </div>
      <span class="dsa-step-badge">連通分量數：{{ step.components }}</span>
    </div>

    <div class="dsa-workbench-grid">
      <div class="dsa-svg-box">
        <div class="dsa-panel-title">連通集合與環偵測（紅虛線 = 多餘成環邊）</div>
        <svg viewBox="0 0 365 225" class="dsa-graph-svg" role="img" aria-label="Union-Find 連通圖">
          <line
            v-for="(e, idx) in step.processedEdges"
            :key="`p-${idx}`"
            :x1="COORDS[e[0]].x"
            :y1="COORDS[e[0]].y"
            :x2="COORDS[e[1]].x"
            :y2="COORDS[e[1]].y"
            class="dsa-graph-edge is-explored"
            :class="{ 'is-active': isSameEdge(step.activeEdge, e) }"
          />
          <line
            v-if="step.cycleEdge"
            :x1="COORDS[step.cycleEdge[0]].x"
            :y1="COORDS[step.cycleEdge[0]].y"
            :x2="COORDS[step.cycleEdge[1]].x"
            :y2="COORDS[step.cycleEdge[1]].y"
            class="dsa-graph-edge is-checking"
          />

          <g v-for="node in COORDS" :key="node.id">
            <circle
              :cx="node.x"
              :cy="node.y"
              r="20"
              class="dsa-graph-node"
              :class="{
                'is-current':
                  step.activeEdge !== null &&
                  (step.activeEdge[0] === node.id || step.activeEdge[1] === node.id),
                'is-visited': step.parent[node.id] === node.id
              }"
            />
            <text :x="node.x" :y="node.y + 5" text-anchor="middle" class="dsa-graph-label">
              {{ node.label }}
            </text>
          </g>
        </svg>

        <table class="dsa-matrix" style="margin-top: 0.5rem">
          <thead>
            <tr>
              <th>節點</th>
              <th v-for="n in COORDS" :key="n.id">{{ n.id }}</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th>parent</th>
              <td v-for="(p, i) in step.parent" :key="`p-${i}`" :class="{ one: p === i }">
                {{ p }}
              </td>
            </tr>
            <tr>
              <th>rank</th>
              <td v-for="(r, i) in step.rank" :key="`r-${i}`">{{ r }}</td>
            </tr>
          </tbody>
        </table>
      </div>

      <CodeTrace
        title="Union-Find 程式碼同步追蹤"
        :lines="UNION_FIND_PSEUDOCODE"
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
