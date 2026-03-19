import { computed } from 'vue'
import { useUiStore } from '@/stores/uiStore'
import { useDocumentStore } from '@/stores/documentStore'

export function useResponsivePreview() {
  const uiStore = useUiStore()
  const documentStore = useDocumentStore()

  const canvasWidth = computed(() => {
    return uiStore.previewMode === 'mobile' ? 320 : documentStore.doc.meta.width
  })

  return { canvasWidth }
}
