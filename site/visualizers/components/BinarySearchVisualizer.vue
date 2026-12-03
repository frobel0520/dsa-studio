<script setup lang="ts">
import { Motion } from 'motion-v'
import { computed, ref } from 'vue'
import {
  BINARY_SEARCH_PSEUDOCODE,
  generateBinarySearchSteps
} from '../engine/binarySearch'
import CodeTrace from './CodeTrace.vue'
import StepPlayer from './StepPlayer.vue'

const PRESETS: Record<string, { label: string; nums: number[]; target: number }> = {
  found: {
    label: '找得到（target = 23）',
    nums: [2, 5, 8, 12, 16, 23, 38, 56, 72],
    target: 23
  },
  missing: {
    label: '找不到（target = 19）',
    nums: [2, 5, 8, 12, 16, 23, 38, 56, 72],
    target: 19
  }
}

const activePreset = ref('found')
const currentStep = ref(0)

const steps = computed(() => {
  const p = PRESETS[activePreset.value]
  return generateBinarySearchSteps(p.nums, p.target)
})
const step = computed(() => steps.value[currentStep.value] ?? steps.value[0])

function selectPreset(key: string): void {
  activePreset.value = key
  currentStep.value = 0
}
</script>

<template>
  <Motion
    as="section"
    :initial="{ opacity: 0, y: 10 }"
    :animate="{ opacity: 1, y: 0 }"
    :transition="{ duration: 0.35 }"
    class="dsa-viz-card"
    aria-label="Binary Search 互動動畫"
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
      <div class="dsa-legend">
        <span class="dsa-step-badge">目標 Target = {{ step.target }}</span>
      </div>
    </div>

    <div class="dsa-workbench-grid">
      <div class="dsa-array-stage" style="justify-content: center">
        <div class="dsa-cell-row">
          <div v-for="(val, idx) in step.nums" :key="idx" class="dsa-cell-col">
            <div
              class="dsa-cell-box"
              :class="{
                'is-found': step.foundIndex === idx,
                'is-mid': step.mid === idx && step.foundIndex !== idx,
                'in-window':
                  idx >= step.left &&
                  idx <= step.right &&
                  step.mid !== idx &&
                  step.foundIndex !== idx,
                'is-eliminated': idx < step.left || idx > step.right
              }"
            >
              {{ val }}
            </div>
            <span class="dsa-bar-idx">{{ idx }}</span>
            <div class="dsa-pointer-row">
              <span v-if="idx === step.left" class="dsa-pointer-pill">L</span>
              <span v-if="idx === step.mid" class="dsa-pointer-pill">M</span>
              <span v-if="idx === step.right" class="dsa-pointer-pill">R</span>
            </div>
          </div>
        </div>
      </div>

      <CodeTrace
        title="Binary Search 程式碼同步追蹤"
        :lines="BINARY_SEARCH_PSEUDOCODE"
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
