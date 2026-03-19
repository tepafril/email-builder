<script setup lang="ts">
import { computed } from 'vue'
import type { BlockNode } from '@/types'
import { useSelectionStore } from '@/stores/selectionStore'
import { useDocumentStore } from '@/stores/documentStore'
import { useBlockRegistry } from '@/composables/useBlockRegistry'
import { useDragDrop } from '@/composables/useDragDrop'

const props = defineProps<{
  block: BlockNode
}>()

const selectionStore = useSelectionStore()
const documentStore = useDocumentStore()
const { getDefinition } = useBlockRegistry()
const { onCanvasDragStart, onDragEnd } = useDragDrop()

const selected = computed(() => selectionStore.isSelected(props.block.id))
const blockDef = computed(() => getDefinition(props.block.type))

function handleClick(e: MouseEvent) {
  e.stopPropagation()
  selectionStore.select(props.block.id)
}

function handleDuplicate(e: MouseEvent) {
  e.stopPropagation()
  documentStore.duplicateBlock(props.block.id)
}

function handleDelete(e: MouseEvent) {
  e.stopPropagation()
  documentStore.removeBlock(props.block.id)
}

function handleDragStart(e: DragEvent) {
  onCanvasDragStart(props.block.id)
  e.dataTransfer?.setData('text/plain', props.block.id)
}
</script>

<template>
  <div
    class="canvas-block"
    :class="{ selected }"
    draggable="true"
    @click="handleClick"
    @dragstart="handleDragStart"
    @dragend="onDragEnd"
  >
    <div class="block-controls">
      <span class="control-btn drag-handle">
        <i class="pi pi-bars"></i>
      </span>
      <span class="block-type-label">{{ blockDef.label }}</span>
      <span class="control-btn" @click="handleDuplicate">
        <i class="pi pi-copy"></i>
      </span>
      <span class="control-btn delete-btn" @click="handleDelete">
        <i class="pi pi-trash"></i>
      </span>
    </div>
    <component :is="blockDef.canvasComponent" :block="block" />
  </div>
</template>

<style scoped>
.canvas-block {
  position: relative;
  cursor: pointer;
  border: 2px solid transparent;
  border-radius: 4px;
  transition: border-color 0.15s;
}

.canvas-block:hover {
  border-color: #93c5fd;
}

.canvas-block.selected {
  border-color: #3b82f6;
}

.block-controls {
  display: none;
  position: absolute;
  top: -32px;
  left: 0;
  right: 0;
  height: 28px;
  align-items: center;
  gap: 4px;
  padding: 0 4px;
  background: #3b82f6;
  border-radius: 4px 4px 0 0;
  color: white;
  font-size: 12px;
  z-index: 10;
}

.canvas-block:hover .block-controls,
.canvas-block.selected .block-controls {
  display: flex;
}

.block-type-label {
  flex: 1;
  font-weight: 500;
}

.control-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 24px;
  height: 24px;
  border-radius: 3px;
  cursor: pointer;
}

.control-btn:hover {
  background: rgba(255, 255, 255, 0.2);
}

.drag-handle {
  cursor: grab;
}
</style>
