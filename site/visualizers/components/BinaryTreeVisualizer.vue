<script setup lang="ts">
import { Motion } from 'motion-v'
import { computed, ref } from 'vue'
import {
  TREE_DFS_PSEUDOCODE,
  type TreeNodeSpec,
  type TreeOrder,
  generateBinaryTreeDfsSteps
} from '../engine/binaryTreeDfs'
import CodeTrace from './CodeTrace.vue'
import StepPlayer from './StepPlayer.vue'

const TREE_NODES: TreeNodeSpec[] = [
  { id: 0, val: 4, left: 1, right: 2, x: 185, y: 38 },
  { id: 1, val: 2, left: 3, right: 4, x: 100, y: 110 },
  { id: 2, val: 6, left: 5, right: 6, x: 270, y: 110 },
  { id: 3, val: 1, left: null, right: null, x: 55, y: 185 },
  { id: 4, val: 3, left: null, right: null, x: 145, y: 185 },
  { id: 5, val: 5, left: null, right: null, x: 225, y: 185 },
  { id: 6, val: 7, left: null, right: null, x: 315, y: 185 }
]

const MODES: Array<{ key: TreeOrder; label: string }> = [
  { key: 'preorder', label: 'Preorder（根→左→右）' },
  { key: 'inorder', label: 'Inorder（左→根→右）' },
  { key: 'postorder', label: 'Postorder（左→右→根）' }
]

const mode = ref<TreeOrder>('inorder')
const currentStep = ref(0)

const steps = computed(() => generateBinaryTreeDfsSteps(TREE_NODES, 0, mode.value))
const step = computed(() => steps.value[currentStep.value] ?? steps.value[0])

function setMode(next: TreeOrder): void {
  mode.value = next
  currentStep.value = 0
}

function byId(id: number): TreeNodeSpec {
  return TREE_NODES.find((n) => n.id === id) ?? TREE_NODES[0]
}

const edges = computed(() => {
  const list: Array<{ from: TreeNodeSpec; to: TreeNodeSpec }> = []
  for (const n of TREE_NODES) {
    if (n.left !== null) list.push({ from: n, to: byId(n.left) })
    if (n.right !== null) list.push({ from: n, to: byId(n.right) })
  }
  return list
})
</script>

<template>
  <Motion
    as="section"
    :initial="{ opacity: 0, y: 10 }"
    :animate="{ opacity: 1, y: 0 }"
    :transition="{ duration: 0.35 }"
    class="dsa-viz-card"
    aria-label="Binary Tree DFS 走訪互動動畫"
  >
    <div class="dsa-viz-toolbar">
      <div class="dsa-preset-group">
        <button
          v-for="m in MODES"
          :key="m.key"
          type="button"
          class="dsa-chip"
          :class="{ active: mode === m.key }"
          @click="setMode(m.key)"
        >
          {{ m.label }}
        </button>
      </div>
    </div>

    <div class="dsa-workbench-grid">
      <div class="dsa-svg-box">
        <div class="dsa-panel-title">二元搜尋樹（注意 Inorder 輸出剛好是由小到大！）</div>
        <svg viewBox="0 0 370 225" class="dsa-graph-svg" role="img" aria-label="二元樹走訪動畫">
          <line
            v-for="(e, idx) in edges"
            :key="idx"
            :x1="e.from.x"
            :y1="e.from.y"
            :x2="e.to.x"
            :y2="e.to.y"
            class="dsa-graph-edge"
          />

          <g v-for="node in TREE_NODES" :key="node.id">
            <circle
              v-if="step.currentId === node.id"
              :cx="node.x"
              :cy="node.y"
              r="25"
              class="dsa-pulse-ring"
            />
            <circle
              :cx="node.x"
              :cy="node.y"
              r="19"
              class="dsa-graph-node"
              :class="{
                'is-current': step.currentId === node.id,
                'is-in-stack':
                  step.callStack.includes(node.id) &&
                  step.currentId !== node.id &&
                  !step.visitedIds.includes(node.id),
                'is-visited':
                  step.visitedIds.includes(node.id) && step.currentId !== node.id
              }"
            />
            <text :x="node.x" :y="node.y + 5" text-anchor="middle" class="dsa-graph-label">
              {{ node.val }}
            </text>
          </g>
        </svg>

        <div class="dsa-panel" style="margin-top: 0.6rem">
          <div class="dsa-panel-title">輸出順序（output）</div>
          <div class="dsa-order-row">
            <span v-for="(val, i) in step.output" :key="i" class="dsa-order-pill">
              {{ val }}
            </span>
            <span v-if="step.output.length === 0" class="dsa-empty-hint">尚未記錄節點</span>
          </div>
        </div>
      </div>

      <CodeTrace
        :title="`${mode.toUpperCase()} 程式碼同步追蹤`"
        :lines="TREE_DFS_PSEUDOCODE[mode]"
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
