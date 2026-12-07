<script setup lang="ts">
import { Motion } from 'motion-v'
import { computed, ref } from 'vue'
import {
  TRIE_PSEUDOCODE,
  type TrieNodeView,
  generateTrieSteps
} from '../engine/trie'
import CodeTrace from './CodeTrace.vue'
import StepPlayer from './StepPlayer.vue'

const WORDS = ['app', 'apple', 'bat']
const currentStep = ref(0)

const steps = computed(() => generateTrieSteps(WORDS))
const step = computed(() => steps.value[currentStep.value] ?? steps.value[0])

function parentOf(node: TrieNodeView): TrieNodeView | null {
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
    aria-label="Trie 前綴樹互動動畫"
  >
    <div class="dsa-viz-toolbar">
      <div class="dsa-edge-summary">
        已收錄單字：
        <span v-for="w in step.words" :key="w" class="dsa-order-pill">{{ w }}</span>
        <span v-if="step.words.length === 0" class="dsa-empty-hint">尚未完成任何單字</span>
      </div>
      <div class="dsa-legend">
        <span class="dsa-legend-item"><i class="dot pivot" />目前節點</span>
        <span class="dsa-legend-item"><i class="dot sorted" />單字結尾 (is_end)</span>
      </div>
    </div>

    <div class="dsa-workbench-grid">
      <div class="dsa-svg-box">
        <div class="dsa-panel-title">Trie 樹狀結構（觀察 "app" 與 "apple" 共享前綴）</div>
        <svg viewBox="0 0 360 265" class="dsa-graph-svg" role="img" aria-label="Trie 前綴樹動畫">
          <template v-for="node in step.nodes" :key="`edge-${node.id}`">
            <line
              v-if="parentOf(node)"
              :x1="parentOf(node)!.x"
              :y1="parentOf(node)!.y"
              :x2="node.x"
              :y2="node.y"
              class="dsa-graph-edge"
              :class="{ 'is-active': node.id === step.activeNodeId }"
            />
          </template>

          <g v-for="node in step.nodes" :key="`node-${node.id}`">
            <circle
              v-if="node.isEnd"
              :cx="node.x"
              :cy="node.y"
              r="19"
              fill="none"
              stroke="var(--dsa-sorted)"
              stroke-width="2"
              stroke-dasharray="3 2"
            />
            <circle
              :cx="node.x"
              :cy="node.y"
              r="15"
              class="dsa-graph-node"
              :class="{
                'is-current': node.id === step.activeNodeId,
                'is-visited': node.isEnd && node.id !== step.activeNodeId
              }"
            />
            <text
              :x="node.x"
              :y="node.y + 4"
              text-anchor="middle"
              font-size="11"
              class="dsa-graph-label"
            >
              {{ node.char === 'root' ? '●' : node.char }}
            </text>
          </g>
        </svg>
      </div>

      <CodeTrace
        title="Trie Insert 程式碼同步追蹤"
        :lines="TRIE_PSEUDOCODE"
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
