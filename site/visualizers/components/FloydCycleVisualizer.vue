<script setup lang="ts">
import { Motion } from 'motion-v'
import { computed, ref } from 'vue'
import {
  FLOYD_CYCLE_PSEUDOCODE,
  generateFloydCycleSteps
} from '../engine/floydCycle'
import CodeTrace from './CodeTrace.vue'
import StepPlayer from './StepPlayer.vue'

const PRESETS: Record<string, { label: string; values: number[]; cycleTarget: number | null }> = {
  cycle: {
    label: '有環（尾節點指回 index 1）',
    values: [3, 2, 0, -4, 5],
    cycleTarget: 1
  },
  linear: {
    label: '無環（正常結束於 None）',
    values: [3, 2, 0, -4, 5],
    cycleTarget: null
  }
}

const activePreset = ref('cycle')
const currentStep = ref(0)

const steps = computed(() => {
  const p = PRESETS[activePreset.value]
  return generateFloydCycleSteps(p.values, p.cycleTarget)
})
const step = computed(() => steps.value[currentStep.value] ?? steps.value[0])

function selectPreset(key: string): void {
  activePreset.value = key
  currentStep.value = 0
}

function nodeX(idx: number): number {
  return 52 + idx * 78
}
</script>

<template>
  <Motion
    as="section"
    :initial="{ opacity: 0, y: 10 }"
    :animate="{ opacity: 1, y: 0 }"
    :transition="{ duration: 0.35 }"
    class="dsa-viz-card"
    aria-label="Floyd 快慢指標判環互動動畫"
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
        <span class="dsa-legend-item"><i class="dot comparing" />slow（烏龜 1 步）</span>
        <span class="dsa-legend-item"><i class="dot pivot" />fast（兔子 2 步）</span>
        <span class="dsa-legend-item"><i class="dot sorted" />相遇點</span>
      </div>
    </div>

    <div class="dsa-workbench-grid">
      <div class="dsa-svg-box">
        <div class="dsa-panel-title">Floyd's Tortoise & Hare 追逐動畫</div>
        <svg viewBox="0 0 420 185" class="dsa-graph-svg" role="img" aria-label="快慢指標判環動畫">
          <defs>
            <marker
              id="floyd-arrow"
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto"
            >
              <path d="M 0 1 L 10 5 L 0 9 z" class="dsa-arrow-fill" />
            </marker>
          </defs>

          <!-- Forward edges -->
          <line
            v-for="idx in step.values.length - 1"
            :key="`fwd-${idx}`"
            :x1="nodeX(idx - 1) + 21"
            y1="82"
            :x2="nodeX(idx) - 26"
            y2="82"
            class="dsa-graph-edge"
            marker-end="url(#floyd-arrow)"
          />

          <!-- Back-edge curve when cycle exists -->
          <path
            v-if="step.cycleTarget !== null"
            :d="`M ${nodeX(step.values.length - 1)} 104 C ${nodeX(step.values.length - 1)} 165, ${nodeX(step.cycleTarget)} 165, ${nodeX(step.cycleTarget)} 108`"
            fill="none"
            class="dsa-graph-edge is-checking"
            marker-end="url(#floyd-arrow)"
          />

          <!-- Nodes -->
          <g v-for="(val, idx) in step.values" :key="`n-${idx}`">
            <circle
              :cx="nodeX(idx)"
              cy="82"
              r="20"
              class="dsa-graph-node"
              :class="{
                'is-visited': step.met && step.slow === idx,
                'is-current': !step.met && step.fast === idx,
                'is-in-stack': !step.met && step.slow === idx && step.fast !== idx
              }"
            />
            <text :x="nodeX(idx)" y="87" text-anchor="middle" class="dsa-graph-label">
              {{ val }}
            </text>
            <text
              v-if="step.slow === idx || step.fast === idx"
              :x="nodeX(idx)"
              y="48"
              text-anchor="middle"
              font-size="11"
              font-weight="700"
              fill="var(--dsa-accent)"
            >
              {{
                step.slow === idx && step.fast === idx
                  ? 'S + F'
                  : step.slow === idx
                    ? 'slow'
                    : 'fast'
              }}
            </text>
          </g>
        </svg>
      </div>

      <CodeTrace
        title="快慢指標判環程式碼同步追蹤"
        :lines="FLOYD_CYCLE_PSEUDOCODE"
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
