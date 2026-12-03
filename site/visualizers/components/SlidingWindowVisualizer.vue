<script setup lang="ts">
import { Motion } from 'motion-v'
import { computed, ref } from 'vue'
import {
  SLIDING_WINDOW_PSEUDOCODE,
  generateSlidingWindowSteps
} from '../engine/slidingWindow'
import CodeTrace from './CodeTrace.vue'
import StepPlayer from './StepPlayer.vue'

const PRESETS: Record<string, { label: string; text: string }> = {
  classic: { label: 'abcabcbb', text: 'abcabcbb' },
  pwwkew: { label: 'pwwkew', text: 'pwwkew' },
  dvdf: { label: 'dvdf（經典陷阱）', text: 'dvdf' }
}

const activePreset = ref('classic')
const currentStep = ref(0)

const steps = computed(() =>
  generateSlidingWindowSteps(PRESETS[activePreset.value].text)
)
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
    aria-label="Sliding Window 互動動畫"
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
          "{{ p.label }}"
        </button>
      </div>
      <div class="dsa-legend">
        <span class="dsa-step-badge">目前視窗長度：{{ step.currentLen }}</span>
        <span class="dsa-step-badge">最長紀錄：{{ step.bestLen }}</span>
      </div>
    </div>

    <div class="dsa-workbench-grid">
      <div class="dsa-array-stage" style="justify-content: center; gap: 1rem">
        <div class="dsa-cell-row">
          <div
            v-for="(ch, idx) in step.chars"
            :key="idx"
            class="dsa-cell-col"
          >
            <div
              class="dsa-cell-box"
              :class="{
                'in-window': idx >= step.left && idx <= step.right,
                'is-dup': step.duplicateChar !== null && idx === step.right
              }"
            >
              {{ ch }}
            </div>
            <span class="dsa-bar-idx">{{ idx }}</span>
            <div class="dsa-pointer-row">
              <span v-if="idx === step.left" class="dsa-pointer-pill">L</span>
              <span v-if="idx === step.right" class="dsa-pointer-pill">R</span>
            </div>
          </div>
        </div>

        <div class="dsa-panel">
          <div class="dsa-panel-title">視窗內字元集合（seen set）</div>
          <div class="dsa-order-row">
            <span
              v-for="ch in step.windowChars"
              :key="ch"
              class="dsa-order-pill"
            >
              '{{ ch }}'
            </span>
            <span v-if="step.windowChars.length === 0" class="dsa-empty-hint">
              （空集合）
            </span>
          </div>
        </div>
      </div>

      <CodeTrace
        title="滑動視窗程式碼同步追蹤"
        :lines="SLIDING_WINDOW_PSEUDOCODE"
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
