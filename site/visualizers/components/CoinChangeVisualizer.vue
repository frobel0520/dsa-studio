<script setup lang="ts">
import { Motion } from 'motion-v'
import { computed, ref } from 'vue'
import {
  COIN_CHANGE_PSEUDOCODE,
  generateCoinChangeSteps
} from '../engine/coinChange'
import CodeTrace from './CodeTrace.vue'
import StepPlayer from './StepPlayer.vue'

const PRESETS: Record<string, { label: string; coins: number[]; amount: number }> = {
  greedyTrap: {
    label: '硬幣 [1, 3, 4] 湊 6 元（破解貪心陷阱！）',
    coins: [1, 3, 4],
    amount: 6
  },
  classic: {
    label: '硬幣 [1, 2, 5] 湊 7 元',
    coins: [1, 2, 5],
    amount: 7
  }
}

const activePreset = ref('greedyTrap')
const currentStep = ref(0)

const steps = computed(() => {
  const p = PRESETS[activePreset.value]
  return generateCoinChangeSteps(p.coins, p.amount)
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
    aria-label="1-D DP Coin Change 互動動畫"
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
      <span v-if="step.activeCoin !== null" class="dsa-step-badge">
        嘗試硬幣：{{ step.activeCoin }}
      </span>
    </div>

    <div class="dsa-workbench-grid">
      <div class="dsa-array-stage" style="justify-content: center; gap: 1rem">
        <div class="dsa-panel-title" style="text-align: center">
          1-D DP 陣列（dp[a] = 湊出金額 a 的最少硬幣數）
        </div>
        <div class="dsa-cell-row">
          <div v-for="(val, idx) in step.dp" :key="idx" class="dsa-cell-col">
            <div
              class="dsa-cell-box"
              :class="{
                'is-found': step.activeAmount === idx,
                'in-window': step.fromAmount === idx
              }"
            >
              {{ val === -1 ? '∞' : val }}
            </div>
            <span class="dsa-bar-idx">a={{ idx }}</span>
            <div class="dsa-pointer-row">
              <span v-if="step.fromAmount === idx" class="dsa-pointer-pill">來源</span>
              <span v-if="step.activeAmount === idx" class="dsa-pointer-pill">目標</span>
            </div>
          </div>
        </div>
      </div>

      <CodeTrace
        title="1-D DP 狀態轉移程式碼同步追蹤"
        :lines="COIN_CHANGE_PSEUDOCODE"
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
