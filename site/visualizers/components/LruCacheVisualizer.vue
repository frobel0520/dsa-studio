<script setup lang="ts">
import { Motion } from 'motion-v'
import { computed, ref } from 'vue'
import {
  LRU_CACHE_PSEUDOCODE,
  type LruOp,
  generateLruCacheSteps
} from '../engine/lruCache'
import CodeTrace from './CodeTrace.vue'
import StepPlayer from './StepPlayer.vue'

const OPS: LruOp[] = [
  { type: 'put', key: 'A', value: 10 },
  { type: 'put', key: 'B', value: 20 },
  { type: 'put', key: 'C', value: 30 },
  { type: 'get', key: 'A' },
  { type: 'put', key: 'D', value: 40 },
  { type: 'get', key: 'B' }
]

const currentStep = ref(0)
const steps = computed(() => generateLruCacheSteps(3, OPS))
const step = computed(() => steps.value[currentStep.value] ?? steps.value[0])
</script>

<template>
  <Motion
    as="section"
    :initial="{ opacity: 0, y: 10 }"
    :animate="{ opacity: 1, y: 0 }"
    :transition="{ duration: 0.35 }"
    class="dsa-viz-card"
    aria-label="LRU Cache 互動動畫"
  >
    <div class="dsa-viz-toolbar">
      <span class="dsa-step-badge">操作：{{ step.opLabel }}</span>
      <span class="dsa-step-badge">容量：{{ step.order.length }} / {{ step.capacity }}</span>
      <span v-if="step.evictedKey" class="dsa-step-badge" style="background: rgba(194, 65, 12, 0.16); color: var(--dsa-swap)">
        已淘汰 LRU：{{ step.evictedKey }}
      </span>
    </div>

    <div class="dsa-workbench-grid">
      <div class="dsa-array-stage" style="justify-content: center; gap: 1rem">
        <div class="dsa-panel-title" style="display: flex; justify-content: space-between">
          <span>← MRU（最新使用）</span>
          <span>LRU（最久未用）→</span>
        </div>

        <TransitionGroup name="dsa-stack" tag="div" class="dsa-cell-row">
          <div
            v-for="item in step.order"
            :key="item.key"
            class="dsa-cell-col"
          >
            <div
              class="dsa-cell-box"
              style="min-width: 72px; height: 50px; flex-direction: column; gap: 1px"
              :class="{
                'is-found': step.activeKey === item.key,
                'in-window': step.activeKey !== item.key
              }"
            >
              <span>{{ item.key }}:{{ item.value }}</span>
            </div>
          </div>
        </TransitionGroup>

        <div v-if="step.order.length === 0" class="dsa-empty-hint" style="text-align: center">
          （快取為空）
        </div>
      </div>

      <CodeTrace
        title="LRU Cache（DLL + HashMap）追蹤"
        :lines="LRU_CACHE_PSEUDOCODE"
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
