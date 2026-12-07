<script setup lang="ts">
import { Motion } from 'motion-v'
import { computed, ref } from 'vue'
import {
  BINARY_HEAP_PSEUDOCODE,
  generateBinaryHeapSteps
} from '../engine/binaryHeap'
import CodeTrace from './CodeTrace.vue'
import StepPlayer from './StepPlayer.vue'

const PRESETS: Record<string, { label: string; inserts: number[]; pops: number }> = {
  buildAndPop: {
    label: '依序 push [25, 10, 18, 5, 14, 7] + pop_min',
    inserts: [25, 10, 18, 5, 14, 7],
    pops: 1
  },
  reverseInsert: {
    label: '反序插入 [40, 30, 20, 10, 5]（大量上浮）',
    inserts: [40, 30, 20, 10, 5],
    pops: 1
  }
}

const activePreset = ref('buildAndPop')
const currentStep = ref(0)

const steps = computed(() => {
  const p = PRESETS[activePreset.value]
  return generateBinaryHeapSteps(p.inserts, p.pops)
})
const step = computed(() => steps.value[currentStep.value] ?? steps.value[0])

function selectPreset(key: string): void {
  activePreset.value = key
  currentStep.value = 0
}

// 最多 7 個節點的固定完全二元樹座標
const COORDS: Array<{ x: number; y: number }> = [
  { x: 185, y: 34 },
  { x: 100, y: 102 },
  { x: 270, y: 102 },
  { x: 55, y: 170 },
  { x: 145, y: 170 },
  { x: 225, y: 170 },
  { x: 315, y: 170 }
]

const treeEdges = computed(() => {
  const list: Array<{ from: number; to: number }> = []
  for (let i = 1; i < step.value.heap.length && i < COORDS.length; i += 1) {
    list.push({ from: Math.floor((i - 1) / 2), to: i })
  }
  return list
})
</script>

<template>
  <Motion
    as="section"
    :initial="{ opacity: 0, y: 10 }"
    :animate="{ opacity: 1, y: 0 }"
    :transition="{ duration: 0.35 }"
    class="dsa-viz-card"
    aria-label="Binary Heap 互動動畫"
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
      <span v-if="step.poppedValue !== null" class="dsa-step-badge">
        已彈出最小值：{{ step.poppedValue }}
      </span>
    </div>

    <div class="dsa-workbench-grid">
      <div class="dsa-svg-box">
        <div class="dsa-panel-title">樹狀視圖 ↔ 底層陣列同步（parent = (i-1)//2）</div>
        <svg viewBox="0 0 370 205" class="dsa-graph-svg" role="img" aria-label="Min-Heap 樹狀視圖">
          <line
            v-for="(e, idx) in treeEdges"
            :key="idx"
            :x1="COORDS[e.from].x"
            :y1="COORDS[e.from].y"
            :x2="COORDS[e.to].x"
            :y2="COORDS[e.to].y"
            class="dsa-graph-edge"
          />
          <g v-for="(val, idx) in step.heap.slice(0, COORDS.length)" :key="idx">
            <circle
              :cx="COORDS[idx].x"
              :cy="COORDS[idx].y"
              r="19"
              class="dsa-graph-node"
              :class="{
                'is-current': step.swappedIndices?.includes(idx),
                'is-in-stack':
                  step.activeIndices.includes(idx) &&
                  !step.swappedIndices?.includes(idx),
                'is-visited': idx === 0 && !step.activeIndices.includes(0)
              }"
            />
            <text
              :x="COORDS[idx].x"
              :y="COORDS[idx].y + 5"
              text-anchor="middle"
              class="dsa-graph-label"
            >
              {{ val }}
            </text>
          </g>
        </svg>

        <div class="dsa-cell-row" style="margin-top: 0.5rem">
          <div v-for="(val, idx) in step.heap" :key="idx" class="dsa-cell-col">
            <div
              class="dsa-cell-box"
              :class="{
                'is-dup': step.swappedIndices?.includes(idx),
                'is-mid':
                  step.activeIndices.includes(idx) &&
                  !step.swappedIndices?.includes(idx)
              }"
            >
              {{ val }}
            </div>
            <span class="dsa-bar-idx">[{{ idx }}]</span>
          </div>
          <span v-if="step.heap.length === 0" class="dsa-empty-hint">（空陣列）</span>
        </div>
      </div>

      <CodeTrace
        title="Min-Heap Sift-Up / Sift-Down 追蹤"
        :lines="BINARY_HEAP_PSEUDOCODE"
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
