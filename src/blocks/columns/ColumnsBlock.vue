<script setup lang="ts">
import type { BlockNode } from '@/types'

defineProps<{ block: BlockNode }>()
</script>

<template>
  <div
    class="columns-block"
    :style="{
      paddingTop: (block.props.padding as { top: number }).top + 'px',
      paddingBottom: (block.props.padding as { bottom: number }).bottom + 'px',
      paddingLeft: (block.props.padding as { left: number }).left + 'px',
      paddingRight: (block.props.padding as { right: number }).right + 'px',
    }"
  >
    <div
      v-for="(col, i) in (block.props.columns as { width: number; children: BlockNode[] }[])"
      :key="i"
      class="column"
      :style="{ width: col.width + '%' }"
    >
      <div v-if="col.children.length === 0" class="column-placeholder">
        Column {{ i + 1 }}
      </div>
      <div v-else class="column-content">
        <div v-for="child in col.children" :key="child.id" class="column-child">
          {{ child.type }} block
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.columns-block {
  display: flex;
  gap: 8px;
}

.column {
  min-height: 60px;
  border: 1px dashed #cbd5e1;
  border-radius: 4px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.column-placeholder {
  color: #94a3b8;
  font-size: 12px;
  text-align: center;
  padding: 16px;
}

.column-content {
  width: 100%;
  padding: 8px;
}

.column-child {
  padding: 8px;
  background: #f8fafc;
  border-radius: 4px;
  margin-bottom: 4px;
  font-size: 12px;
  color: #64748b;
}
</style>
