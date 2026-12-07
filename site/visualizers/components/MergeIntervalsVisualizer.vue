<script setup lang="ts">
import { Motion } from 'motion-v'
import { computed, ref } from 'vue'
import {
  MERGE_INTERVALS_PSEUDOCODE,
  generateMergeIntervalsSteps
} from '../engine/mergeIntervals'
import CodeTrace from './CodeTrace.vue'
import StepPlayer from './StepPlayer.vue'

const PRESETS: Record<string, { label: string; intervals: Array<[number, number]> }> = {
  classic: {
    label: '經典重疊 [[1,3],[2,6],[8,10],[15,18]]',
    intervals: [
      [1, 3],
      [8, 10],
      [2, 6],
      [15, 18]
    ]
  },
  nested: {
    label: '完全包覆 [[1,10],[2,5],[6,9],[12,15]]',
    intervals: [
      [1, 10],
      [2, 5],
      [6, 9],
      [12, 15]
    ]
  }
}

const activePreset = ref('classic')
const currentStep = ref(0)

const steps = computed(() =>
  generateMergeIntervalsSteps(PRESETS[activePreset.value].intervals)
)
const step = computed(() => steps.value[currentStep.value] ?? steps.value[0])

const maxCoord = computed(() => {
  let m = 1
  for (const [, e] of step.value.sorted) if (e > m) m = e
  return m
})

function selectPreset(key: string): void {
  activePreset.value = key
  currentStep.value = 0
}

function barStyle(interval: [number, number]): Record<string, string> {
  const left = (interval[0] / maxCoord.value) * 100
  const width = Math.max(((interval[1] - interval[0]) / maxCoord.value) * 100, 6)
  return {
    left: `${left}%`,
    width: `${width}%`
  }
}
</script>

<template>
  <Motion
    as="section"
    :initial="{ opacity: 0, y: 10 }"
    :animate="{ opacity: 1, y: 0 }"
    :transition="{ duration: 0.35 }"
    class="dsa-viz-card"
    aria-label="Merge Intervals 互動動畫"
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
      <div class="dsa-panel" style="display: flex; flex-direction: column; gap: 0.9rem">
        <div>
          <div class="dsa-panel-title">排序後原始區間（數線對照）</div>
          <div style="display: flex; flex-direction: column; gap: 6px">
            <div
              v-for="(iv, idx) in step.sorted"
              :key="`src-${idx}`"
              style="position: relative; height: 24px; background: var(--dsa-surface); border-radius: 6px; border: 1px solid var(--dsa-border)"
            >
              <div
                :style="{
                  ...barStyle(iv),
                  position: 'absolute',
                  top: '2px',
                  bottom: '2px',
                  borderRadius: '4px',
                  background:
                    step.activeIndex === idx
                      ? step.overlapped
                        ? 'var(--dsa-pivot)'
                        : 'var(--dsa-compare)'
                      : 'var(--dsa-accent)',
                  color: '#fff',
                  fontSize: '11px',
                  fontWeight: '700',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  transition: 'all 0.25s ease'
                }"
              >
                [{{ iv[0] }},{{ iv[1] }}]
              </div>
            </div>
          </div>
        </div>

        <div>
          <div class="dsa-panel-title">合併結果（merged）</div>
          <div style="display: flex; flex-direction: column; gap: 6px">
            <div
              v-for="(iv, idx) in step.merged"
              :key="`m-${idx}`"
              style="position: relative; height: 26px; background: var(--dsa-surface); border-radius: 6px; border: 1px solid var(--dsa-border)"
            >
              <div
                :style="{
                  ...barStyle(iv),
                  position: 'absolute',
                  top: '2px',
                  bottom: '2px',
                  borderRadius: '4px',
                  background: 'var(--dsa-sorted)',
                  color: '#fff',
                  fontSize: '11px',
                  fontWeight: '700',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  transition: 'all 0.3s ease'
                }"
              >
                [{{ iv[0] }},{{ iv[1] }}]
              </div>
            </div>
          </div>
        </div>
      </div>

      <CodeTrace
        title="Merge Intervals 程式碼同步追蹤"
        :lines="MERGE_INTERVALS_PSEUDOCODE"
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
