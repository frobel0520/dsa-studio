<script setup lang="ts">
import { Motion } from 'motion-v'
import { computed, ref } from 'vue'
import {
  BIT_XOR_PSEUDOCODE,
  generateBitXorSteps,
  toBits4
} from '../engine/bitXor'
import CodeTrace from './CodeTrace.vue'
import StepPlayer from './StepPlayer.vue'

const PRESETS: Record<string, { label: string; nums: number[] }> = {
  classic: { label: '[4, 1, 2, 1, 2] → 落單 4', nums: [4, 1, 2, 1, 2] },
  mixed: { label: '[7, 3, 5, 3, 7] → 落單 5', nums: [7, 3, 5, 3, 7] }
}

const activePreset = ref('classic')
const currentStep = ref(0)

const steps = computed(() => generateBitXorSteps(PRESETS[activePreset.value].nums))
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
    aria-label="Bit Manipulation XOR 互動動畫"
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
      <span class="dsa-step-badge">
        目前 acc = {{ step.acc }}（{{ toBits4(step.acc) }}₂）
      </span>
    </div>

    <div class="dsa-workbench-grid">
      <div class="dsa-array-stage" style="justify-content: center; gap: 1rem">
        <div class="dsa-cell-row">
          <div v-for="(val, idx) in step.nums" :key="idx" class="dsa-cell-col">
            <div
              class="dsa-cell-box"
              style="flex-direction: column; height: 52px; min-width: 52px"
              :class="{
                'is-mid': step.currentIndex === idx,
                'is-eliminated':
                  step.currentIndex !== null && idx < step.currentIndex
              }"
            >
              <span>{{ val }}</span>
              <span style="font-size: 0.65rem; opacity: 0.8">{{ toBits4(val) }}</span>
            </div>
          </div>
        </div>

        <div class="dsa-panel" style="font-family: var(--vp-font-family-mono); font-size: 0.82rem; text-align: center">
          <div v-if="step.currentVal !== null">
            {{ toBits4(step.prevAcc) }} ({{ step.prevAcc }}) <strong>XOR</strong>
            {{ toBits4(step.currentVal) }} ({{ step.currentVal }})
            = <strong style="color: var(--dsa-sorted)">{{ toBits4(step.acc) }} ({{ step.acc }})</strong>
          </div>
          <div v-else>
            最終結果：<strong style="color: var(--dsa-sorted)">{{ toBits4(step.acc) }}₂ = {{ step.acc }}</strong>
          </div>
        </div>
      </div>

      <CodeTrace
        title="XOR 位元消去程式碼同步追蹤"
        :lines="BIT_XOR_PSEUDOCODE"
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
