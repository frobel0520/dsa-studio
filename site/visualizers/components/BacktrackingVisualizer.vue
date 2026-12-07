<script setup lang="ts">
import { Motion } from 'motion-v'
import { computed, ref } from 'vue'
import {
  BACKTRACKING_PSEUDOCODE,
  type DecisionNode,
  generateBacktrackingSteps
} from '../engine/backtracking'
import CodeTrace from './CodeTrace.vue'
import StepPlayer from './StepPlayer.vue'

const PRESETS: Record<string, { label: string; nums: number[] }> = {
  two: { label: '[1, 2]（4 個子集）', nums: [1, 2] },
  three: { label: '[1, 2, 3]（8 個子集）', nums: [1, 2, 3] }
}

const activePreset = ref('three')
const currentStep = ref(0)

const steps = computed(() =>
  generateBacktrackingSteps(PRESETS[activePreset.value].nums)
)
const step = computed(() => steps.value[currentStep.value] ?? steps.value[0])

function selectPreset(key: string): void {
  activePreset.value = key
  currentStep.value = 0
}

function parentOf(node: DecisionNode): DecisionNode | null {
  if (node.parentId === null) return null
  return step.value.nodes.find((n) => n.id === node.parentId) ?? null
}
</script>

<template>
  <Motion
    as="section"
    :initial="{ opacity: 0, y: 10 }"
    :animate="{ opacity: 1, y: 0 }"
    :transition="{ duration: 0.35 }"
    class="dsa-viz-card"
    aria-label="Backtracking 決策樹互動動畫"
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
        <span class="dsa-step-badge">目前 path：[{{ step.currentPath.join(', ') }}]</span>
        <span class="dsa-step-badge">已收集：{{ step.results.length }} 組</span>
      </div>
    </div>

    <div class="dsa-workbench-grid">
      <div class="dsa-svg-box">
        <div class="dsa-panel-title">決策樹舞台（左分支 = 選、右分支 = 不選）</div>
        <svg viewBox="0 0 420 245" class="dsa-graph-svg" role="img" aria-label="Backtracking 決策樹">
          <template v-for="node in step.nodes" :key="`edge-${node.id}`">
            <line
              v-if="parentOf(node)"
              :x1="parentOf(node)!.x"
              :y1="parentOf(node)!.y"
              :x2="node.x"
              :y2="node.y"
              class="dsa-graph-edge"
              :class="{
                'is-explored': node.choice === 'include',
                'is-active': node.id === step.activeNodeId
              }"
            />
          </template>

          <g v-for="node in step.nodes" :key="`node-${node.id}`">
            <rect
              :x="node.x - 24"
              :y="node.y - 14"
              width="48"
              height="26"
              rx="8"
              class="dsa-graph-node"
              :class="{
                'is-current': node.id === step.activeNodeId,
                'is-visited':
                  node.path.length <= step.nums.length &&
                  node.y >= 32 + step.nums.length * 60 &&
                  node.id !== step.activeNodeId
              }"
            />
            <text
              :x="node.x"
              :y="node.y + 3"
              text-anchor="middle"
              font-size="10"
              class="dsa-graph-label"
            >
              {{ node.label }}
            </text>
          </g>
        </svg>

        <div class="dsa-panel" style="margin-top: 0.6rem">
          <div class="dsa-panel-title">已收集的子集（res）</div>
          <div class="dsa-order-row">
            <span
              v-for="(subset, idx) in step.results"
              :key="idx"
              class="dsa-pointer-pill"
              style="font-size: 0.78rem; padding: 2px 7px"
            >
              [{{ subset.join(',') }}]
            </span>
            <span v-if="step.results.length === 0" class="dsa-empty-hint">尚未到達葉節點</span>
          </div>
        </div>
      </div>

      <CodeTrace
        title="Backtracking 程式碼同步追蹤"
        :lines="BACKTRACKING_PSEUDOCODE"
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
