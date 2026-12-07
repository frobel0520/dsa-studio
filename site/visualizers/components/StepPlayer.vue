<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue'

const props = defineProps<{
  totalSteps: number
  currentStep: number
  description: string
}>()

const emit = defineEmits<{
  'update:currentStep': [step: number]
}>()

const isPlaying = ref(false)
const speed = ref(1)
let timer: ReturnType<typeof setInterval> | null = null

const SPEED_OPTIONS = [0.5, 1, 2]

function stopTimer(): void {
  if (timer !== null) {
    clearInterval(timer)
    timer = null
  }
}

function startTimer(): void {
  stopTimer()
  const intervalMs = Math.round(900 / speed.value)
  timer = setInterval(() => {
    if (props.currentStep >= props.totalSteps - 1) {
      isPlaying.value = false
      stopTimer()
      return
    }
    emit('update:currentStep', props.currentStep + 1)
  }, intervalMs)
}

function togglePlay(): void {
  if (isPlaying.value) {
    isPlaying.value = false
    stopTimer()
    return
  }
  if (props.currentStep >= props.totalSteps - 1) {
    emit('update:currentStep', 0)
  }
  isPlaying.value = true
  startTimer()
}

function prevStep(): void {
  isPlaying.value = false
  stopTimer()
  if (props.currentStep > 0) {
    emit('update:currentStep', props.currentStep - 1)
  }
}

function nextStep(): void {
  isPlaying.value = false
  stopTimer()
  if (props.currentStep < props.totalSteps - 1) {
    emit('update:currentStep', props.currentStep + 1)
  }
}

function reset(): void {
  isPlaying.value = false
  stopTimer()
  emit('update:currentStep', 0)
}

function onSliderInput(event: Event): void {
  isPlaying.value = false
  stopTimer()
  const target = event.target as HTMLInputElement
  emit('update:currentStep', Number(target.value))
}

function setSpeed(nextSpeed: number): void {
  speed.value = nextSpeed
  if (isPlaying.value) {
    startTimer()
  }
}

function onKeyDown(event: KeyboardEvent): void {
  const target = event.target as HTMLElement | null
  const tag = target?.tagName
  if (
    tag === 'INPUT' ||
    tag === 'TEXTAREA' ||
    tag === 'SELECT' ||
    target?.isContentEditable ||
    Boolean(target?.closest('.cm-editor'))
  ) {
    return
  }
  if (event.key === 'ArrowLeft') {
    prevStep()
  } else if (event.key === 'ArrowRight') {
    nextStep()
  }
}

watch(
  () => props.totalSteps,
  () => {
    isPlaying.value = false
    stopTimer()
  }
)

onMounted(() => {
  window.addEventListener('keydown', onKeyDown)
})

onBeforeUnmount(() => {
  stopTimer()
  window.removeEventListener('keydown', onKeyDown)
})
</script>

<template>
  <div class="dsa-player">
    <div class="dsa-player-caption">
      <span class="dsa-step-badge">
        步驟 {{ currentStep + 1 }} / {{ Math.max(totalSteps, 1) }}
      </span>
      <p class="dsa-step-desc">{{ description }}</p>
    </div>

    <div class="dsa-player-controls">
      <div class="dsa-btn-group">
        <button
          type="button"
          class="dsa-btn"
          :disabled="currentStep <= 0"
          aria-label="上一步"
          @click="prevStep"
        >
          ◀ 上一步
        </button>
        <button
          type="button"
          class="dsa-btn dsa-btn-primary"
          :aria-label="isPlaying ? '暫停' : '播放'"
          @click="togglePlay"
        >
          {{ isPlaying ? '⏸ 暫停' : '▶ 播放' }}
        </button>
        <button
          type="button"
          class="dsa-btn"
          :disabled="currentStep >= totalSteps - 1"
          aria-label="下一步"
          @click="nextStep"
        >
          下一步 ▶
        </button>
        <button type="button" class="dsa-btn" aria-label="重置" @click="reset">
          ↺ 重置
        </button>
      </div>

      <div class="dsa-speed-group" role="group" aria-label="播放速度">
        <button
          v-for="opt in SPEED_OPTIONS"
          :key="opt"
          type="button"
          class="dsa-speed-btn"
          :class="{ active: speed === opt }"
          @click="setSpeed(opt)"
        >
          {{ opt }}x
        </button>
      </div>
    </div>

    <input
      type="range"
      class="dsa-scrubber"
      :min="0"
      :max="Math.max(totalSteps - 1, 0)"
      :value="currentStep"
      aria-label="動畫時間軸"
      @input="onSliderInput"
    />
  </div>
</template>
