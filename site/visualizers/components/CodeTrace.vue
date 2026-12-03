<script setup lang="ts">
defineProps<{
  lines: string[]
  activeLine: number
  title?: string
}>()
</script>

<template>
  <div class="dsa-code-trace">
    <div v-if="title" class="dsa-code-title">{{ title }}</div>
    <pre class="dsa-code-pre"><code><span
      v-for="(line, index) in lines"
      :key="index"
      class="dsa-code-line"
      :class="{ active: index === activeLine }"
    ><span class="dsa-line-num">{{ index + 1 }}</span>{{ line }}</span></code></pre>
  </div>
</template>
