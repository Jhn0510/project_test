<!-- src/components/ThemeSwitcher.vue -->
<template>
  <div class="flex items-center gap-4 p-4 bg-light-card dark:bg-dark-card rounded-lg shadow">
    <!-- 暗黑模式切换 -->
    <button 
      @click="toggleTheme"
      class="p-2 rounded-lg bg-light-hover dark:bg-dark-hover text-light-text dark:text-dark-text hover:opacity-80 transition-opacity"
      :title="currentTheme === 'light' ? '切换到暗色模式' : '切换到亮色模式'"
    >
      <div v-if="currentTheme === 'light'" i-carbon-moon class="w-5 h-5" />
      <div v-else i-carbon-sun class="w-5 h-5" />
    </button>
    
    <!-- 主题色切换 -->
    <div class="flex gap-2 items-center">
      <span class="text-sm text-light-text dark:text-dark-text">主题色:</span>
      <button
        v-for="(theme, key) in colorThemes"
        :key="key"
        @click="switchColor(key)"
        :class="[
          'w-5 h-5 rounded-full border-2',
          currentColor === key ? 'border-primary ring-2 ring-primary/30' : 'border-light-border dark:border-dark-border',
          `bg-[${theme.primary}]`
        ]"
        :title="theme.name"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { useTheme } from '../composables/useTheme'
import { useColorTheme } from '../composables/useColorTheme'

const { currentTheme, toggleTheme } = useTheme()
const { colorThemes, currentColor, switchColor } = useColorTheme()
</script>