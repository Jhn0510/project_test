// src/composables/useTheme.ts
import { ref, onMounted } from 'vue'

export const useTheme = () => {
  const currentTheme = ref<'light' | 'dark'>('light')
  
  // 初始化主题
  const initTheme = () => {
    const savedTheme = localStorage.getItem('theme') as 'light' | 'dark' | null
    const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches
    
    if (savedTheme) {
      currentTheme.value = savedTheme
    } else if (systemPrefersDark) {
      currentTheme.value = 'dark'
    }
    
    applyTheme(currentTheme.value)
  }
  
  // 应用主题
  const applyTheme = (theme: 'light' | 'dark') => {
    document.documentElement.classList.remove('light', 'dark')
    document.documentElement.classList.add(theme)
    localStorage.setItem('theme', theme)
  }
  
  // 切换主题
  const toggleTheme = () => {
    currentTheme.value = currentTheme.value === 'light' ? 'dark' : 'light'
    applyTheme(currentTheme.value)
  }
  
  onMounted(() => {
    initTheme()
  })
  
  return {
    currentTheme,
    toggleTheme
  }
}