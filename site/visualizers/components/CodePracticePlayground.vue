<script setup lang="ts">
import { cpp } from '@codemirror/lang-cpp'
import { python } from '@codemirror/lang-python'
import { oneDark } from '@codemirror/theme-one-dark'
import { EditorState } from '@codemirror/state'
import { EditorView, basicSetup } from 'codemirror'
import { useData } from 'vitepress'
import { computed, nextTick, onBeforeUnmount, ref, watch } from 'vue'
import { PRACTICE_PROBLEMS } from '../playground/problems'
import { type CaseRunResult, runPythonCases } from '../playground/pyodideRunner'

const props = defineProps<{
  problemId: string
}>()

const { isDark } = useData()
const problem = computed(() => PRACTICE_PROBLEMS[props.problemId])

const isOpen = ref(false)
const activeLang = ref<'python' | 'cpp'>('python')
const pythonCode = ref(problem.value?.pythonSkeleton ?? '')
const cppCode = ref(problem.value?.cppSkeleton ?? '')

const editorHost = ref<HTMLElement | null>(null)
let editorView: EditorView | null = null

const isRunning = ref(false)
const statusText = ref('尚未執行')
const results = ref<CaseRunResult[]>([])
const copiedCmd = ref(false)

const sampleCases = computed(() =>
  (problem.value?.cases ?? []).filter((c) => !c.hidden)
)
const hiddenCount = computed(
  () => (problem.value?.cases ?? []).filter((c) => c.hidden).length
)

function destroyEditor(): void {
  if (editorView) {
    editorView.destroy()
    editorView = null
  }
}

function mountEditor(): void {
  if (!editorHost.value || typeof window === 'undefined') return
  destroyEditor()

  const doc = activeLang.value === 'python' ? pythonCode.value : cppCode.value
  const langExt = activeLang.value === 'python' ? python() : cpp()
  const extensions = [
    basicSetup,
    langExt,
    EditorView.updateListener.of((update) => {
      if (update.docChanged) {
        const text = update.state.doc.toString()
        if (activeLang.value === 'python') {
          pythonCode.value = text
        } else {
          cppCode.value = text
        }
      }
    })
  ]

  if (isDark.value) {
    extensions.push(oneDark)
  }

  editorView = new EditorView({
    state: EditorState.create({ doc, extensions }),
    parent: editorHost.value
  })
}

async function toggleOpen(): Promise<void> {
  isOpen.value = !isOpen.value
  if (isOpen.value) {
    await nextTick()
    mountEditor()
  } else {
    destroyEditor()
  }
}

function switchLang(lang: 'python' | 'cpp'): void {
  if (activeLang.value === lang) return
  activeLang.value = lang
  results.value = []
  statusText.value = '尚未執行'
  if (isOpen.value) {
    mountEditor()
  }
}

function resetSkeleton(): void {
  if (!problem.value) return
  if (activeLang.value === 'python') {
    pythonCode.value = problem.value.pythonSkeleton
  } else {
    cppCode.value = problem.value.cppSkeleton
  }
  results.value = []
  statusText.value = '已重置為空白骨架'
  if (isOpen.value) {
    mountEditor()
  }
}

async function runTests(includeHidden: boolean): Promise<void> {
  if (!problem.value || activeLang.value !== 'python' || isRunning.value) return
  const targetCases = includeHidden
    ? problem.value.cases
    : problem.value.cases.filter((c) => !c.hidden)

  isRunning.value = true
  statusText.value = '載入 Python 執行環境並測試中…'
  results.value = []

  try {
    const out = await runPythonCases(pythonCode.value, targetCases)
    results.value = out
    const passedCount = out.filter((r) => r.passed).length
    if (passedCount === out.length) {
      statusText.value = includeHidden
        ? `🎉 全部通過！（${passedCount}/${out.length}，含隱藏測資）`
        : `✅ Sample 全數通過（${passedCount}/${out.length}）`
    } else {
      statusText.value = `⚠️ 通過 ${passedCount}/${out.length} 組測資`
    }
  } catch (err) {
    statusText.value = `執行環境錯誤：${err instanceof Error ? err.message : String(err)}`
  } finally {
    isRunning.value = false
  }
}

async function copyCppCommand(): Promise<void> {
  if (!problem.value || typeof navigator === 'undefined') return
  const cmd = `npm run test:cpp:practice -- ${problem.value.topicPath}`
  try {
    await navigator.clipboard.writeText(cmd)
    copiedCmd.value = true
    setTimeout(() => {
      copiedCmd.value = false
    }, 1800)
  } catch {
    copiedCmd.value = false
  }
}

watch(isDark, () => {
  if (isOpen.value) {
    mountEditor()
  }
})

onBeforeUnmount(() => {
  destroyEditor()
})
</script>

<template>
  <section v-if="problem" class="dsa-playground-card" aria-label="Optional 網頁程式練習室">
    <button type="button" class="dsa-playground-toggle" @click="toggleOpen">
      <div class="dsa-playground-toggle-left">
        <span class="dsa-optional-badge">Optional 附加練習</span>
        <strong>{{ problem.title }}（VS Code 風格網頁練習室）</strong>
      </div>
      <span class="dsa-toolbar-label">{{ isOpen ? '收合 ▲' : '展開開始寫 Code ▼' }}</span>
    </button>

    <div v-if="isOpen" class="dsa-playground-body">
      <p class="dsa-step-desc">{{ problem.summary }}</p>

      <div class="dsa-vscode-shell">
        <div class="dsa-vscode-topbar">
          <div class="dsa-vscode-tabs">
            <button
              type="button"
              class="dsa-vscode-tab"
              :class="{ active: activeLang === 'python' }"
              @click="switchLang('python')"
            >
              solution.py
            </button>
            <button
              type="button"
              class="dsa-vscode-tab"
              :class="{ active: activeLang === 'cpp' }"
              @click="switchLang('cpp')"
            >
              solution.hpp (C++20)
            </button>
          </div>

          <div class="dsa-vscode-actions">
            <button type="button" class="dsa-btn" @click="resetSkeleton">
              ↺ 重置骨架
            </button>
            <template v-if="activeLang === 'python'">
              <button
                type="button"
                class="dsa-btn"
                :disabled="isRunning"
                @click="runTests(false)"
              >
                ▶ 跑 Sample IO
              </button>
              <button
                type="button"
                class="dsa-btn dsa-btn-primary"
                :disabled="isRunning"
                @click="runTests(true)"
              >
                ✓ 提交（含隱藏測資）
              </button>
            </template>
            <template v-else>
              <button type="button" class="dsa-btn dsa-btn-primary" @click="copyCppCommand">
                {{ copiedCmd ? '✓ 已複製本機驗證指令' : '📋 複製本機 C++20 驗證指令' }}
              </button>
            </template>
          </div>
        </div>

        <div class="dsa-vscode-workspace">
          <div ref="editorHost" class="dsa-cm-host" />

          <div class="dsa-judge-panel">
            <div class="dsa-judge-header">
              <span>測資與判題</span>
              <span class="dsa-toolbar-label">{{ statusText }}</span>
            </div>

            <template v-if="activeLang === 'cpp'">
              <div class="dsa-case-card">
                <div><strong>C++20 驗證說明</strong></div>
                <div>純靜態 GitHub Pages 不內嵌大型 C++ 編譯器；可在此撰寫草稿，並於本機執行：</div>
                <div style="margin-top: 6px; font-weight: 700">
                  npm run test:cpp:practice -- {{ problem.topicPath }}
                </div>
              </div>
            </template>

            <div v-for="c in sampleCases" :key="c.name" class="dsa-case-card">
              <div><strong>{{ c.name }}（公開）</strong></div>
              <div>In: {{ c.displayInput }}</div>
              <div>Out: {{ c.displayExpected }}</div>
            </div>

            <div class="dsa-case-card">
              <div><strong>🔒 隱藏測資（{{ hiddenCount }} 組）</strong></div>
              <div>涵蓋空輸入、邊界與極端資料，點「提交」自動驗證。</div>
            </div>

            <div
              v-for="res in results"
              :key="res.name"
              class="dsa-case-card"
              :class="res.passed ? 'pass' : 'fail'"
            >
              <div>
                <strong>{{ res.passed ? '✅' : '❌' }} {{ res.name }}</strong>
                <span v-if="res.durationMs"> ({{ res.durationMs }} ms)</span>
              </div>
              <div v-if="!res.passed && !res.hidden && !res.error">
                預期：{{ res.expected }}<br />實際：{{ res.actual }}
              </div>
              <div v-if="res.error" class="dsa-judge-error">{{ res.error }}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
