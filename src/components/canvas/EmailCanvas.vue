<script setup lang="ts">
import { computed, ref } from 'vue'
import { useDocumentStore } from '@/stores/documentStore'
import { useSelectionStore } from '@/stores/selectionStore'
import { useDragDrop } from '@/composables/useDragDrop'
import { useResponsivePreview } from '@/composables/useResponsivePreview'
import CanvasBlock from './CanvasBlock.vue'
import CanvasPlaceholder from './CanvasPlaceholder.vue'

const documentStore = useDocumentStore()
const selectionStore = useSelectionStore()
const { onCanvasDrop, draggingType, draggingId } = useDragDrop()
const { canvasWidth } = useResponsivePreview()

const blocks = computed(() => documentStore.doc.blocks)
const activeDropZone = ref<number | null>(null)

function handleCanvasClick() {
  selectionStore.select(null)
}

function handleDragOver(e: DragEvent, index: number) {
  e.preventDefault()
  if (e.dataTransfer) {
    e.dataTransfer.dropEffect = 'move'
  }
  activeDropZone.value = index
}

function handleDragLeave() {
  activeDropZone.value = null
}

function handleDrop(e: DragEvent, index: number) {
  e.preventDefault()
  activeDropZone.value = null
  onCanvasDrop(index)
}

const isDragging = computed(() => draggingType.value !== null || draggingId.value !== null)
</script>

<template>
  <div class="email-canvas-wrapper" @click="handleCanvasClick">
    <div class="email-canvas" :style="{ width: canvasWidth + 'px' }">
      <template v-if="blocks.length === 0">
        <div
          class="drop-zone drop-zone-empty"
          :class="{ active: activeDropZone === 0 }"
          @dragover="handleDragOver($event, 0)"
          @dragleave="handleDragLeave"
          @drop="handleDrop($event, 0)"
        >
          <CanvasPlaceholder />
        </div>
      </template>

      <template v-else>
        <div
          class="drop-zone"
          :class="{ active: activeDropZone === 0, visible: isDragging }"
          @dragover="handleDragOver($event, 0)"
          @dragleave="handleDragLeave"
          @drop="handleDrop($event, 0)"
        ></div>

        <template v-for="(block, index) in blocks" :key="block.id">
          <CanvasBlock :block="block" />
          <div
            class="drop-zone"
            :class="{ active: activeDropZone === index + 1, visible: isDragging }"
            @dragover="handleDragOver($event, index + 1)"
            @dragleave="handleDragLeave"
            @drop="handleDrop($event, index + 1)"
          ></div>
        </template>
      </template>
    </div>
  </div>
</template>

<style scoped>
.email-canvas-wrapper {
  display: flex;
  justify-content: center;
  min-height: 100%;
}

.email-canvas {
  background: #ffffff;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1), 0 1px 2px rgba(0, 0, 0, 0.06);
  border-radius: 4px;
  min-height: 400px;
  padding: 0;
  position: relative;
}

.drop-zone {
  height: 4px;
  transition: all 0.15s;
  border-radius: 2px;
  margin: 0 4px;
}

.drop-zone.visible {
  height: 8px;
  background: #e2e8f0;
}

.drop-zone.active {
  height: 8px;
  background: #3b82f6;
}

.drop-zone-empty {
  height: auto;
  margin: 16px;
}

.drop-zone-empty.active {
  height: auto;
  background: #eff6ff;
  border-radius: 8px;
}
</style>
