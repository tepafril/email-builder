import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type { Command } from '@/types'

export const useHistoryStore = defineStore('history', () => {
  const past = ref<Command[]>([])
  const future = ref<Command[]>([])

  function execute(cmd: Command) {
    cmd.execute()
    past.value.push(cmd)
    future.value = []
  }

  function undo() {
    const cmd = past.value.pop()
    if (!cmd) return
    cmd.undo()
    future.value.push(cmd)
  }

  function redo() {
    const cmd = future.value.pop()
    if (!cmd) return
    cmd.execute()
    past.value.push(cmd)
  }

  const canUndo = computed(() => past.value.length > 0)
  const canRedo = computed(() => future.value.length > 0)

  return { execute, undo, redo, canUndo, canRedo }
})
