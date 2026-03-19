import { useHistoryStore } from '@/stores/historyStore'
import { useEventListener } from '@vueuse/core'

export function useUndoRedo() {
  const history = useHistoryStore()

  useEventListener('keydown', (e: KeyboardEvent) => {
    if ((e.ctrlKey || e.metaKey) && e.key === 'z' && !e.shiftKey) {
      e.preventDefault()
      history.undo()
    }
    if ((e.ctrlKey || e.metaKey) && (e.key === 'y' || (e.key === 'z' && e.shiftKey))) {
      e.preventDefault()
      history.redo()
    }
  })

  return { undo: history.undo, redo: history.redo, canUndo: history.canUndo, canRedo: history.canRedo }
}
