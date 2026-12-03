<script setup lang="ts">
import { computed, ref } from 'vue'
import {
  QUICK_SORT_PSEUDOCODE,
  generateQuickSortSteps
} from '../engine/quickSort'
import CodeTrace from './CodeTrace.vue'
import StepPlayer from './StepPlayer.vue'

const PRESETS: Record<string, { label: string; values: number[] }> = {
  classic: { label: '經典未排序', values: [38, 12, 45, 7, 29, 18, 52, 23] },
  nearly: { label: '接近已排序', values: [10, 15, 22, 18, 30, 35, 28, 42] },
  reverse: { label: '完全反序（最壞情況）', values: [50, 44, 38, 32, 26, 20, 14, 8] }
}

const activePreset = ref<string>('classic')
const values = ref<number[]>([...PRESETS.classic.values])
const currentStep = ref(0)

const steps = computed(() => generateQuickSortSteps(values.value))
const step = computed(() => steps.value[currentStep.value] ?? steps.value[0])

const maxVal = computed(() => Math.max(...values.value, 1))

// 依穩定 id 排序渲染 DOM，搭配 index 對應 translateX，讓交換產生真實平滑位移
const stableItems = computed(() => {
  const indexById = new Map<string, number>()
  step.value.items.forEach((item, idx) => indexById.set(item.id, idx))
  return [...step.value.items]
    .sort((a, b) => a.id.localeCompare(b.id, undefined, { numeric: true }))
    .map((item) => ({
      ...item,
      slotIndex: indexById.get(item.id) ?? 0
    }))
})

function selectPreset(key: string): void {
  activePreset.value = key
  values.value = [...PRESETS[key].values]
  currentStep.value = 0
}

function randomize(): void {
  activePreset.value = 'random'
  const next: number[] = []
  for (let k = 0; k < 8; k += 1) {
    next.push(Math.floor(Math.random() * 48) + 8)
  }
  values.value = next
  currentStep.value = 0
}

function barState(slotIndex: number, id: string): string {
  const s = step.value
  if (s.swapping && (s.swapping[0] === slotIndex || s.swapping[1] === slotIndex)) {
    return 'is-swapping'
  }
  if (s.pivotIndex === slotIndex) {
    return 'is-pivot'
  }
  if (
    s.comparing &&
    (s.comparing[0] === slotIndex || s.comparing[1] === slotIndex)
  ) {
    return 'is-comparing'
  }
  if (s.sortedIds.includes(id)) {
    return 'is-sorted'
  }
  if (s.low !== null && s.high !== null && (slotIndex < s.low || slotIndex > s.high)) {
    return 'is-dimmed'
  }
  return ''
}

function pointerTags(slotIndex: number): string[] {
  const s = step.value
  const tags: string[] = []
  if (s.low === slotIndex) tags.push('L')
  if (s.high === slotIndex) tags.push('R')
  if (s.pivotIndex === slotIndex) tags.push('P')
  if (s.i === slotIndex) tags.push('i')
  if (s.j === slotIndex) tags.push('j')
  return tags
}
</script>

<template>
  <section class="dsa-viz-card" aria-label="Quick Sort 互動動畫">
    <div class="dsa-viz-toolbar">
      <div class="dsa-preset-group">
        <button
          v-for="(preset, key) in PRESETS"
          :key="key"
          type="button"
          class="dsa-chip"
          :class="{ active: activePreset === key }"
          @click="selectPreset(key)"
        >
          {{ preset.label }}
        </button>
        <button
          type="button"
          class="dsa-chip"
          :class="{ active: activePreset === 'random' }"
          @click="randomize"
        >
          🎲 隨機測資
        </button>
      </div>

      <div class="dsa-legend">
        <span class="dsa-legend-item"><i class="dot pivot" />Pivot</span>
        <span class="dsa-legend-item"><i class="dot comparing" />比較中</span>
        <span class="dsa-legend-item"><i class="dot swapping" />交換位移</span>
        <span class="dsa-legend-item"><i class="dot sorted" />已就位</span>
      </div>
    </div>

    <div class="dsa-array-stage">
      <div class="dsa-bars-canvas" :style="{ '--count': values.length }">
        <div
          v-for="item in stableItems"
          :key="item.id"
          class="dsa-bar-slot"
          :style="{
            width: `${100 / values.length}%`,
            transform: `translateX(${item.slotIndex * 100}%)`
          }"
        >
          <div class="dsa-bar-wrapper">
            <span class="dsa-bar-val">{{ item.value }}</span>
            <div
              class="dsa-bar"
              :class="barState(item.slotIndex, item.id)"
              :style="{ height: `${Math.max((item.value / maxVal) * 150, 22)}px` }"
            />
            <span class="dsa-bar-idx">{{ item.slotIndex }}</span>
            <div class="dsa-pointer-row">
              <span
                v-for="tag in pointerTags(item.slotIndex)"
                :key="tag"
                class="dsa-pointer-pill"
              >
                {{ tag }}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>

    <StepPlayer
      v-model:current-step="currentStep"
      :total-steps="steps.length"
      :description="step.description"
    />

    <CodeTrace
      title="Lomuto Partition 執行追蹤"
      :lines="QUICK_SORT_PSEUDOCODE"
      :active-line="step.codeLine"
    />
  </section>
</template>
