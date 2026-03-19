import { defineStore } from 'pinia'
import { ref, watch } from 'vue'
import type { EmailDocument, BlockNode } from '@/types'
import { useHistoryStore } from './historyStore'
import { useBlockRegistry } from '@/composables/useBlockRegistry'
import { nanoid } from 'nanoid'
import { useDebounceFn } from '@vueuse/core'

const STORAGE_KEY = 'email-builder-doc'

function defaultDocument(): EmailDocument {
  return {
    version: '1.0',
    meta: {
      title: 'Untitled Email',
      previewText: '',
      width: 600,
      backgroundColor: '#f4f4f4',
    },
    blocks: [],
  }
}

function loadFromStorage(): EmailDocument | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return null
    const parsed = JSON.parse(raw) as EmailDocument
    if (parsed.version && parsed.meta && Array.isArray(parsed.blocks)) {
      return parsed
    }
  } catch {
    // ignore invalid data
  }
  return null
}

export const useDocumentStore = defineStore('document', () => {
  const saved = loadFromStorage()
  const doc = ref<EmailDocument>(saved ?? defaultDocument())
  const history = useHistoryStore()

  // Autosave with debounce
  const debouncedSave = useDebounceFn(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(doc.value))
  }, 500)

  watch(doc, () => {
    debouncedSave()
  }, { deep: true })

  function insertBlock(type: string, atIndex: number) {
    const registry = useBlockRegistry()
    const newBlock: BlockNode = {
      id: nanoid(),
      type,
      props: registry.getDefaults(type),
    }
    history.execute({
      description: `Add ${type} block`,
      execute: () => doc.value.blocks.splice(atIndex, 0, newBlock),
      undo: () => doc.value.blocks.splice(atIndex, 1),
    })
  }

  function moveBlock(fromIndex: number, toIndex: number) {
    history.execute({
      description: 'Move block',
      execute: () => {
        const [block] = doc.value.blocks.splice(fromIndex, 1)
        doc.value.blocks.splice(toIndex, 0, block)
      },
      undo: () => {
        const [block] = doc.value.blocks.splice(toIndex, 1)
        doc.value.blocks.splice(fromIndex, 0, block)
      },
    })
  }

  function updateBlockProps(id: string, patch: Record<string, unknown>) {
    const block = doc.value.blocks.find(b => b.id === id)
    if (!block) return
    const previous = { ...block.props }
    history.execute({
      description: 'Update block',
      execute: () => Object.assign(block.props, patch),
      undo: () => { block.props = previous },
    })
  }

  function removeBlock(id: string) {
    const index = doc.value.blocks.findIndex(b => b.id === id)
    if (index === -1) return
    const removed = doc.value.blocks[index]
    history.execute({
      description: 'Remove block',
      execute: () => doc.value.blocks.splice(index, 1),
      undo: () => doc.value.blocks.splice(index, 0, removed),
    })
  }

  function duplicateBlock(id: string) {
    const index = doc.value.blocks.findIndex(b => b.id === id)
    if (index === -1) return
    const original = doc.value.blocks[index]
    const clone: BlockNode = {
      ...JSON.parse(JSON.stringify(original)),
      id: nanoid(),
    }
    const insertAt = index + 1
    history.execute({
      description: 'Duplicate block',
      execute: () => doc.value.blocks.splice(insertAt, 0, clone),
      undo: () => doc.value.blocks.splice(insertAt, 1),
    })
  }

  function updateMeta(patch: Partial<EmailDocument['meta']>) {
    Object.assign(doc.value.meta, patch)
  }

  function loadDocument(incoming: EmailDocument) {
    doc.value = incoming
  }

  function newDocument() {
    localStorage.removeItem(STORAGE_KEY)
    doc.value = defaultDocument()
  }

  function getDefaultDocument(): EmailDocument {
    return defaultDocument()
  }

  return { doc, insertBlock, moveBlock, updateBlockProps, removeBlock, duplicateBlock, updateMeta, loadDocument, newDocument, getDefaultDocument }
})
