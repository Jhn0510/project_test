// src/composables/useColorTheme.ts
import { ref, onMounted } from 'vue'

export const useColorTheme = () => {
  // 定义主题色
  const colorThemes = {
    blue: {
      name: '蓝色',
      primary: '#3b82f6',
      primaryHover: '#2563eb'
    },
    red: {
      name: '红色',
      primary: '#ef4444',
      primaryHover: '#dc2626'
    },
    green: {
      name: '绿色',
      primary: '#10b981',
      primaryHover: '#059669'
    },
    purple: {
      name: '紫色',
      primary: '#8b5cf6',
      primaryHover: '#7c3aed'
    }
  }
  
  const currentColor = ref<keyof typeof colorThemes>('blue')
  
  // 初始化颜色主题
  const initColorTheme = () => {
    const savedColor = localStorage.getItem('color-theme') as keyof typeof colorThemes | null
    if (savedColor && colorThemes[savedColor]) {
      currentColor.value = savedColor
    }
    applyColorTheme(currentColor.value)
  }
  
  // 应用颜色主题
  const applyColorTheme = (color: keyof typeof colorThemes) => {
    const theme = colorThemes[color]
    document.documentElement.style.setProperty('--color-primary', theme.primary)
    document.documentElement.style.setProperty('--color-primary-hover', theme.primaryHover)
    localStorage.setItem('color-theme', color)
  }
  
  // 切换颜色主题
  const switchColor = (color: keyof typeof colorThemes) => {
    currentColor.value = color
    applyColorTheme(color)
  }
  
  onMounted(() => {
    initColorTheme()
  })
  
  return {
    colorThemes,
    currentColor,
    switchColor
  }
}