<script setup lang="ts">
import { Motion } from 'motion-v'
import { computed, ref } from 'vue'
import {
  PREFIX_PRODUCT_PSEUDOCODE,
  generatePrefixProductSteps
} from '../engine/prefixProduct'
import CodeTrace from './CodeTrace.vue'
import StepPlayer from './StepPlayer.vue'

const PRESETS: Record<string, { label: string; nums: number[] }> = {
  classic: { label: '[1, 2, 3, 4]', nums: [1, 2, 3, 4] },
  withZero: { label: '[-1, 1, 0, -3, 3]（含 0）', nums: [-1, 1, 0, -3, 3] }
}

const activePreset = ref('classic')
const currentStep = ref(0)

const steps = computed(() =>
  generatePrefixProductSteps(PRESETS[activePreset.value].nums)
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
    aria-label="Prefix & Suffix Product 互動動畫"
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
        {{
          step.phase === 'prefix'
            ? `第 1 趟（前綴積 prefix = ${step.runningVal}）`
            : step.phase === 'suffix'
              ? `第 2 趟（後綴積 suffix = ${step.runningVal}）`
              : step.phase === 'done'
                ? '兩趟掃描完成'
                : '準備開始'
        }}
      </span>
    </div>

    <div class="dsa-workbench-grid">
      <div class="dsa-array-stage" style="justify-content: center; gap: 1rem">
        <div>
          <div class="dsa-panel-title" style="text-align: center">輸入陣列 nums</div>
          <div class="dsa-cell-row">
            <div v-for="(v, idx) in step.nums" :key="`in-${idx}`" class="dsa-cell-col">
              <div
                class="dsa-cell-box"
                :class="{ 'is-mid': step.activeIndex === idx }"
              >
                {{ v }}
              </div>
              <span class="dsa-bar-idx">[{{ idx }}]</span>
            </div>
          </div>
        </div>

        <div>
          <div class="dsa-panel-title" style="text-align: center">輸出陣列 res（前綴 × 後綴）</div>
          <div class="dsa-cell-row">
            <div v-for="(v, idx) in step.res" :key="`out-${idx}`" class="dsa-cell-col">
              <div
                class="dsa-cell-box"
                :class="{
                  'is-found': step.phase === 'done' || (step.phase === 'suffix' && step.activeIndex === idx),
                  'in-window': step.phase === 'prefix' && step.activeIndex === idx
                }"
              >
                {{ v }}
              </div>
              <span class="dsa-bar-idx">[{{ idx }}]</span>
            </div>
          </div>
        </div>
      </div>

      <CodeTrace
        title="前後綴乘積程式碼同步追蹤"
        :lines="PREFIX_PRODUCT_PSEUDOCODE"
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
