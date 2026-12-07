<script setup lang="ts">
import { Motion } from 'motion-v'
import { computed, ref } from 'vue'
import { KADANE_PSEUDOCODE, generateKadaneSteps } from '../engine/kadane'
import CodeTrace from './CodeTrace.vue'
import StepPlayer from './StepPlayer.vue'

const PRESETS: Record<string, { label: string; nums: number[] }> = {
  classic: {
    label: '[-2, 1, -3, 4, -1, 2, 1, -5, 4]',
    nums: [-2, 1, -3, 4, -1, 2, 1, -5, 4]
  },
  allNeg: {
    label: '全負數 [-5, -2, -8, -1, -4]',
    nums: [-5, -2, -8, -1, -4]
  }
}

const activePreset = ref('classic')
const currentStep = ref(0)

const steps = computed(() => generateKadaneSteps(PRESETS[activePreset.value].nums))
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
    aria-label="Kadane 最大子陣列互動動畫"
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
        <span class="dsa-step-badge">目前區間和 curr = {{ step.currSum }}</span>
        <span class="dsa-step-badge">最大紀錄 best = {{ step.bestSum }}</span>
      </div>
    </div>

    <div class="dsa-workbench-grid">
      <div class="dsa-array-stage" style="justify-content: center; gap: 0.9rem">
        <div class="dsa-panel-title" style="text-align: center">
          目前連續子陣列：[{{ step.windowStart }}..{{ step.windowEnd }}]
          <span v-if="step.restarted" style="color: var(--dsa-swap)">（丟棄負前綴，重新開始！）</span>
        </div>
        <div class="dsa-cell-row">
          <div v-for="(val, idx) in step.nums" :key="idx" class="dsa-cell-col">
            <div
              class="dsa-cell-box"
              :class="{
                'is-mid': step.currentIndex === idx,
                'in-window':
                  idx >= step.windowStart &&
                  idx <= step.windowEnd &&
                  step.currentIndex !== idx,
                'is-found':
                  step.currentIndex === null &&
                  idx >= step.bestRange[0] &&
                  idx <= step.bestRange[1]
              }"
            >
              {{ val }}
            </div>
            <span class="dsa-bar-idx">[{{ idx }}]</span>
          </div>
        </div>
      </div>

      <CodeTrace
        title="Kadane 演算法程式碼同步追蹤"
        :lines="KADANE_PSEUDOCODE"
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
