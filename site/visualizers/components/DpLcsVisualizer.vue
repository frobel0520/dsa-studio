<script setup lang="ts">
import { Motion } from 'motion-v'
import { computed, ref } from 'vue'
import { DP_LCS_PSEUDOCODE, generateDpLcsSteps } from '../engine/dpLcs'
import CodeTrace from './CodeTrace.vue'
import StepPlayer from './StepPlayer.vue'

const PRESETS: Record<string, { label: string; t1: string; t2: string }> = {
  classic: { label: '"abcde" vs "ace"', t1: 'abcde', t2: 'ace' },
  overlap: { label: '"aggtab" vs "gxtxayb"', t1: 'aggtab', t2: 'gxtxayb' }
}

const activePreset = ref('classic')
const currentStep = ref(0)

const steps = computed(() => {
  const p = PRESETS[activePreset.value]
  return generateDpLcsSteps(p.t1, p.t2)
})
const step = computed(() => steps.value[currentStep.value] ?? steps.value[0])

function selectPreset(key: string): void {
  activePreset.value = key
  currentStep.value = 0
}

function isActive(r: number, c: number): boolean {
  return step.value.activeCell !== null &&
    step.value.activeCell[0] === r &&
    step.value.activeCell[1] === c
}

function isSource(r: number, c: number): boolean {
  return step.value.sourceCells.some(([sr, sc]) => sr === r && sc === c)
}
</script>

<template>
  <Motion
    as="section"
    :initial="{ opacity: 0, y: 10 }"
    :animate="{ opacity: 1, y: 0 }"
    :transition="{ duration: 0.35 }"
    class="dsa-viz-card"
    aria-label="2D DP LCS 互動動畫"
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
        <span class="dsa-legend-item"><i class="dot pivot" />目前填寫格</span>
        <span class="dsa-legend-item"><i class="dot comparing" />狀態轉移來源格</span>
      </div>
    </div>

    <div class="dsa-workbench-grid">
      <div class="dsa-panel" style="overflow-x: auto">
        <div class="dsa-panel-title">2D DP 狀態轉移表格（LCS）</div>
        <table class="dsa-matrix">
          <thead>
            <tr>
              <th>dp</th>
              <th>""</th>
              <th v-for="(ch, j) in Array.from(step.text2)" :key="`col-${j}`">
                {{ ch }}
              </th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="(row, i) in step.dp" :key="`row-${i}`">
              <th>{{ i === 0 ? '""' : step.text1[i - 1] }}</th>
              <td
                v-for="(val, j) in row"
                :key="`cell-${i}-${j}`"
                :style="{
                  background: isActive(i, j)
                    ? step.matched
                      ? 'var(--dsa-sorted)'
                      : 'var(--dsa-pivot)'
                    : isSource(i, j)
                      ? 'rgba(15, 118, 110, 0.22)'
                      : undefined,
                  color: isActive(i, j) ? '#ffffff' : undefined,
                  fontWeight: isActive(i, j) || isSource(i, j) ? '700' : undefined
                }"
              >
                {{ val }}
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <CodeTrace
        title="2D DP 狀態轉移程式碼同步追蹤"
        :lines="DP_LCS_PSEUDOCODE"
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
