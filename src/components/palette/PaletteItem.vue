<script setup lang="ts">
import type { BlockDefinition } from '@/composables/useBlockRegistry'
import { useDragDrop } from '@/composables/useDragDrop'

const props = defineProps<{ blockDef: BlockDefinition }>()
const { onPaletteDragStart, onDragEnd } = useDragDrop()

function handleDragStart(e: DragEvent) {
  onPaletteDragStart(props.blockDef.type)
  e.dataTransfer?.setData('text/plain', props.blockDef.type)
}
</script>

<template>
  <div
    class="palette-item"
    draggable="true"
    @dragstart="handleDragStart"
    @dragend="onDragEnd"
  >
    <i :class="blockDef.icon"></i>
    <span>{{ blockDef.label }}</span>
  </div>
</template>

<style scoped>
.palette-item {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 10px 12px;
  margin: 4px 8px;
  border: 1px solid #e2e8f0;
  border-radius: 6px;
  cursor: grab;
  font-size: 13px;
  color: #334155;
  transition: all 0.15s;
  background: #ffffff;
  user-select: none;
}

.palette-item:hover {
  background: #f8fafc;
  border-color: #93c5fd;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.05);
}

.palette-item:active {
  cursor: grabbing;
}

.palette-item i {
  font-size: 16px;
  color: #64748b;
}
</style>
