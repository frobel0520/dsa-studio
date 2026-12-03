<script setup lang="ts">
import { Motion } from 'motion-v'
import { computed, ref } from 'vue'
import {
  TWO_POINTERS_PSEUDOCODE,
  generateTwoPointersSteps
} from '../engine/twoPointers'
import CodeTrace from './CodeTrace.vue'
import StepPlayer from './StepPlayer.vue'

const PRESETS: Record<string, { label: string; heights: number[] }> = {
  classic: { label: '經典題 [1,8,6,2,5,4,8,3,7]', heights: [1, 8, 6, 2, 5, 4, 8, 3, 7] },
  valley: { label: '雙高峰 [6,2,1,3,2,7]', heights: [6, 2, 1, 3, 2, 7] }
}

const activePreset = ref('classic')
const currentStep = ref(0)

const heights = computed(() => PRESETS[activePreset.value].heights)
const steps = computed(() => generateTwoPointersSteps(heights.value))
const step = computed(() => steps.value[currentStep.value] ?? steps.value[0])
const maxH = computed(() => Math.max(...heights.value, 1))

function selectPreset(key: string): void {
  activePreset.value = key
  currentStep.value = 0
}

const waterStyle = computed(() => {
  const s = step.value
  const n = s.heights.length
  if (s.waterHeight <= 0 || s.right <= s.left || n === 0) {
    return { opacity: '0' }
  }
  const slotW = 100 / n
  const leftPct = (s.left + 0.5) * slotW
  const widthPct = (s.right - s.left) * slotW
  const heightPx = Math.max((s.waterHeight / maxH.value) * 140, 12)
  return {
    left: `${leftPct}%`,
    width: `${widthPct}%`,
    height: `${heightPx}px`,
    opacity: '1'
  }
})
</script>

<template>
  <Motion
    as="section"
    :initial="{ opacity: 0, y: 10 }"
    :animate="{ opacity: 1, y: 0 }"
    :transition="{ duration: 0.35 }"
    class="dsa-viz-card"
    aria-label="Two Pointers 互動動畫"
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
        <span class="dsa-step-badge">目前面積：{{ step.currentArea }}</span>
        <span class="dsa-step-badge">最大紀錄：{{ step.bestArea }}</span>
      </div>
    </div>

    <div class="dsa-workbench-grid">
      <div class="dsa-array-stage">
        <div class="dsa-water-canvas">
          <div class="dsa-water-fill" :style="waterStyle" />
          <div
            v-for="(h, idx) in step.heights"
            :key="idx"
            class="dsa-water-col"
          >
            <span class="dsa-bar-val">{{ h }}</span>
            <div
              class="dsa-bar"
              :class="{
                'is-pivot': idx === step.left || idx === step.right,
                'is-dimmed': idx < step.left || idx > step.right
              }"
              :style="{ height: `${Math.max((h / maxH) * 140, 16)}px` }"
            />
            <span class="dsa-bar-idx">{{ idx }}</span>
            <div class="dsa-pointer-row">
              <span v-if="idx === step.left" class="dsa-pointer-pill">L</span>
              <span v-if="idx === step.right" class="dsa-pointer-pill">R</span>
            </div>
          </div>
        </div>
      </div>

      <CodeTrace
        title="相向雙指標程式碼同步追蹤"
        :lines="TWO_POINTERS_PSEUDOCODE"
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
