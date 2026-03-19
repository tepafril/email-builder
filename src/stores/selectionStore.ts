import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useSelectionStore = defineStore('selection', () => {
  const selectedId = ref<string | null>(null)
  const select = (id: string | null) => { selectedId.value = id }
  const isSelected = (id: string) => selectedId.value === id
  return { selectedId, select, isSelected }
})
