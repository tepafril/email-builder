import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useUiStore = defineStore('ui', () => {
  const previewMode = ref<'desktop' | 'mobile'>('desktop')
  const panelOpen = ref(true)
  const togglePreview = () => {
    previewMode.value = previewMode.value === 'desktop' ? 'mobile' : 'desktop'
  }
  return { previewMode, panelOpen, togglePreview }
})
