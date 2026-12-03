<script setup lang="ts">
import { Motion } from 'motion-v'
import { computed, ref } from 'vue'
import {
  MONOTONIC_STACK_PSEUDOCODE,
  generateMonotonicStackSteps
} from '../engine/monotonicStack'
import CodeTrace from './CodeTrace.vue'
import StepPlayer from './StepPlayer.vue'

const PRESETS: Record<string, { label: string; temps: number[] }> = {
  classic: {
    label: '經典溫度 [73,74,75,71,69,72,76,73]',
    temps: [73, 74, 75, 71, 69, 72, 76, 73]
  },
  cooling: {
    label: '持續降溫 [80,76,72,70,68]',
    temps: [80, 76, 72, 70, 68]
  }
}

const activePreset = ref('classic')
const currentStep = ref(0)

const steps = computed(() =>
  generateMonotonicStackSteps(PRESETS[activePreset.value].temps)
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
    aria-label="Monotonic Stack 互動動畫"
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
    </div>

    <div class="dsa-workbench-grid">
      <div class="dsa-array-stage" style="gap: 0.9rem">
        <div class="dsa-cell-row">
          <div v-for="(t, idx) in step.temps" :key="idx" class="dsa-cell-col">
            <div
              class="dsa-cell-box"
              :class="{
                'is-mid': step.currentDay === idx,
                'is-dup': step.poppedDay === idx,
                'in-window': step.stack.includes(idx) && step.currentDay !== idx
              }"
            >
              {{ t }}°
            </div>
            <span class="dsa-bar-idx">d{{ idx }}</span>
            <span class="dsa-ans-pill" :class="{ filled: step.answers[idx] > 0 }">
              +{{ step.answers[idx] }}
            </span>
          </div>
        </div>

        <div class="dsa-panel">
          <div class="dsa-panel-title">單調遞減堆疊（頂端在最上）</div>
          <TransitionGroup name="dsa-stack" tag="div" class="dsa-stack-list">
            <div
              v-for="idx in [...step.stack].reverse()"
              :key="idx"
              class="dsa-stack-frame"
              :class="{ top: idx === step.stack[step.stack.length - 1] }"
            >
              day {{ idx }}（{{ step.temps[idx] }}°）
            </div>
          </TransitionGroup>
          <div v-if="step.stack.length === 0" class="dsa-empty-hint">（堆疊為空）</div>
        </div>
      </div>

      <CodeTrace
        title="單調堆疊程式碼同步追蹤"
        :lines="MONOTONIC_STACK_PSEUDOCODE"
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
