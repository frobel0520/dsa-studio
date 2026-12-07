<script setup lang="ts">
import { Motion } from 'motion-v'
import { computed, ref } from 'vue'
import { HASH_MAP_PSEUDOCODE, generateHashMapSteps } from '../engine/hashMap'
import CodeTrace from './CodeTrace.vue'
import StepPlayer from './StepPlayer.vue'

const PRESETS: Record<string, { label: string; nums: number[]; target: number }> = {
  classic: { label: '[2, 7, 11, 15], target = 9', nums: [2, 7, 11, 15], target: 9 },
  later: { label: '[3, 5, 1, 8, 4], target = 9', nums: [3, 5, 1, 8, 4], target: 9 }
}

const activePreset = ref('later')
const currentStep = ref(0)

const steps = computed(() => {
  const p = PRESETS[activePreset.value]
  return generateHashMapSteps(p.nums, p.target)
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
    aria-label="Hash Map Two Sum 互動動畫"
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
      <span v-if="step.needValue !== null" class="dsa-step-badge">
        尋找補數：{{ step.needValue }}
      </span>
    </div>

    <div class="dsa-workbench-grid">
      <div class="dsa-array-stage" style="gap: 1rem">
        <div class="dsa-cell-row">
          <div v-for="(val, idx) in step.nums" :key="idx" class="dsa-cell-col">
            <div
              class="dsa-cell-box"
              :class="{
                'is-found': step.matchedPair?.includes(idx),
                'is-mid': step.currentIndex === idx && !step.matchedPair?.includes(idx)
              }"
            >
              {{ val }}
            </div>
            <span class="dsa-bar-idx">[{{ idx }}]</span>
          </div>
        </div>

        <div class="dsa-panel">
          <div class="dsa-panel-title">雜湊表 seen（value → index）</div>
          <div class="dsa-order-row">
            <span
              v-for="entry in step.seen"
              :key="entry.key"
              class="dsa-pointer-pill"
              :style="{
                fontSize: '0.8rem',
                padding: '3px 8px',
                background:
                  step.matchedPair && entry.idx === step.matchedPair[0]
                    ? 'var(--dsa-sorted)'
                    : undefined,
                color:
                  step.matchedPair && entry.idx === step.matchedPair[0]
                    ? '#ffffff'
                    : undefined
              }"
            >
              {{ entry.key }} → [{{ entry.idx }}]
            </span>
            <span v-if="step.seen.length === 0" class="dsa-empty-hint">（空雜湊表）</span>
          </div>
        </div>
      </div>

      <CodeTrace
        title="Hash Map 一次遍歷追蹤"
        :lines="HASH_MAP_PSEUDOCODE"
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
