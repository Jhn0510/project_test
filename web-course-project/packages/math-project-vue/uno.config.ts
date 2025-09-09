// uno.config.ts
import { defineConfig, presetUno } from 'unocss'

export default defineConfig({
  presets: [
    presetUno(),
  ],
  theme: {
    colors: {
      primary: 'var(--color-primary, #3b82f6)',
      'primary-hover': 'var(--color-primary-hover, #2563eb)',
      // 亮色主题
      light: {
        background: '#f9fafb',
        card: '#ffffff',
        text: '#1f2937',
        textSecondary: '#6b7280',
        border: '#e5e7eb',
        hover: '#f3f4f6'
      },
      // 暗色主题
      dark: {
        background: '#111827',
        card: '#1f2937',
        text: '#f9fafb',
        textSecondary: '#9ca3af',
        border: '#374151',
        hover: '#374151'
      }
    }
  }
})