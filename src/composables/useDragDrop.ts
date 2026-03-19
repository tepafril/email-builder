import { ref } from 'vue'
import { useDocumentStore } from '@/stores/documentStore'

const draggingType = ref<string | null>(null)
const draggingId = ref<string | null>(null)

export function useDragDrop() {
  function onPaletteDragStart(type: string) {
    draggingType.value = type
    draggingId.value = null
  }

  function onCanvasDragStart(id: string) {
    draggingId.value = id
    draggingType.value = null
  }

  function onCanvasDrop(targetIndex: number) {
    const docStore = useDocumentStore()
    if (draggingType.value) {
      docStore.insertBlock(draggingType.value, targetIndex)
      draggingType.value = null
    }
    if (draggingId.value) {
      const fromIndex = docStore.doc.blocks.findIndex(b => b.id === draggingId.value)
      if (fromIndex !== -1) {
        const adjustedIndex = targetIndex > fromIndex ? targetIndex - 1 : targetIndex
        docStore.moveBlock(fromIndex, adjustedIndex)
      }
      draggingId.value = null
    }
  }

  function onDragEnd() {
    draggingType.value = null
    draggingId.value = null
  }

  return { draggingType, draggingId, onPaletteDragStart, onCanvasDragStart, onCanvasDrop, onDragEnd }
}
