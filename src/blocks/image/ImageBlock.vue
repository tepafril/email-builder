<script setup lang="ts">
import type { BlockNode } from '@/types'

defineProps<{ block: BlockNode }>()
</script>

<template>
  <div
    class="image-block"
    :style="{
      textAlign: block.props.align as string,
      paddingTop: (block.props.padding as { top: number }).top + 'px',
      paddingBottom: (block.props.padding as { bottom: number }).bottom + 'px',
      paddingLeft: (block.props.padding as { left: number }).left + 'px',
      paddingRight: (block.props.padding as { right: number }).right + 'px',
    }"
  >
    <img
      v-if="block.props.src"
      :src="block.props.src as string"
      :alt="block.props.alt as string"
      :style="{ width: (block.props.width as number) + 'px', maxWidth: '100%', height: 'auto' }"
    />
    <div v-else class="image-placeholder">
      <i class="pi pi-image" style="font-size: 32px;"></i>
      <span>Add an image URL</span>
    </div>
  </div>
</template>

<style scoped>
.image-block img {
  display: inline-block;
}

.image-placeholder {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 32px;
  background: #f1f5f9;
  border: 2px dashed #cbd5e1;
  border-radius: 4px;
  color: #94a3b8;
  font-size: 14px;
}
</style>
