<script setup lang="ts">
import { Motion } from 'motion-v'
import { computed, ref } from 'vue'
import {
  LINKED_LIST_PSEUDOCODE,
  generateReverseLinkedListSteps
} from '../engine/linkedList'
import CodeTrace from './CodeTrace.vue'
import StepPlayer from './StepPlayer.vue'

const PRESETS: Record<string, { label: string; values: number[] }> = {
  four: { label: '4 節點 [1 → 2 → 3 → 4]', values: [1, 2, 3, 4] },
  five: { label: '5 節點 [10 → 20 → 30 → 40 → 50]', values: [10, 20, 30, 40, 50] }
}

const activePreset = ref('four')
const currentStep = ref(0)

const steps = computed(() =>
  generateReverseLinkedListSteps(PRESETS[activePreset.value].values)
)
const step = computed(() => steps.value[currentStep.value] ?? steps.value[0])

function selectPreset(key: string): void {
  activePreset.value = key
  currentStep.value = 0
}

function nodeX(idx: number): number {
  const count = step.value.values.length
  const spacing = count <= 4 ? 95 : 78
  return 55 + idx * spacing
}

function pointerTags(idx: number): string[] {
  const tags: string[] = []
  if (step.value.prev === idx) tags.push('prev')
  if (step.value.curr === idx) tags.push('curr')
  if (step.value.next === idx) tags.push('nxt')
  return tags
}
</script>

<template>
  <Motion
    as="section"
    :initial="{ opacity: 0, y: 10 }"
    :animate="{ opacity: 1, y: 0 }"
    :transition="{ duration: 0.35 }"
    class="dsa-viz-card"
    aria-label="Linked List 反轉互動動畫"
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
      <div class="dsa-svg-box">
        <div class="dsa-panel-title">鏈結串列舞台（觀察箭頭即時轉向）</div>
        <svg viewBox="0 0 430 170" class="dsa-graph-svg" role="img" aria-label="鏈結串列反轉動畫">
          <defs>
            <marker
              id="ll-arrow-fwd"
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto"
            >
              <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--vp-c-text-3)" />
            </marker>
            <marker
              id="ll-arrow-rev"
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto"
            >
              <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--dsa-sorted)" />
            </marker>
          </defs>

          <!-- Edges -->
          <template v-for="(target, idx) in step.nextPtrs" :key="`edge-${idx}`">
            <line
              v-if="target !== null && target > idx"
              :x1="nodeX(idx) + 24"
              y1="82"
              :x2="nodeX(target) - 28"
              y2="82"
              class="dsa-graph-edge"
              marker-end="url(#ll-arrow-fwd)"
            />
            <line
              v-else-if="target !== null && target < idx"
              :x1="nodeX(idx) - 24"
              y1="96"
              :x2="nodeX(target) + 28"
              y2="96"
              class="dsa-graph-edge is-explored"
              :class="{ 'is-active': step.reversedIndex === idx }"
              marker-end="url(#ll-arrow-rev)"
            />
            <text
              v-else-if="target === null && idx === 0 && step.reversedIndex === 0"
              :x="nodeX(idx) - 42"
              y="98"
              font-size="11"
              fill="var(--dsa-sorted)"
              font-weight="700"
            >
              ← None
            </text>
          </template>

          <!-- Nodes -->
          <g v-for="(val, idx) in step.values" :key="`node-${idx}`">
            <rect
              :x="nodeX(idx) - 22"
              y="66"
              width="44"
              height="38"
              rx="10"
              class="dsa-graph-node"
              :class="{
                'is-current': step.curr === idx,
                'is-visited': step.prev === idx && step.curr !== idx
              }"
            />
            <text
              :x="nodeX(idx)"
              y="90"
              text-anchor="middle"
              class="dsa-graph-label"
            >
              {{ val }}
            </text>

            <text
              v-if="pointerTags(idx).length > 0"
              :x="nodeX(idx)"
              y="48"
              text-anchor="middle"
              font-size="11"
              font-weight="700"
              fill="var(--dsa-accent)"
            >
              {{ pointerTags(idx).join(' / ') }}
            </text>
          </g>
        </svg>
      </div>

      <CodeTrace
        title="原地反轉程式碼同步追蹤"
        :lines="LINKED_LIST_PSEUDOCODE"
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
