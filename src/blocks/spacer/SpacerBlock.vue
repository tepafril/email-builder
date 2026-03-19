<script setup lang="ts">
import type { BlockNode } from '@/types'

defineProps<{ block: BlockNode }>()
</script>

<template>
  <div
    class="spacer-block"
    :style="{ height: (block.props.height as number) + 'px' }"
  >
    <span class="spacer-label">{{ block.props.height }}px</span>
  </div>
</template>

<style scoped>
.spacer-block {
  display: flex;
  align-items: center;
  justify-content: center;
  background: repeating-linear-gradient(
    45deg,
    transparent,
    transparent 5px,
    #f1f5f9 5px,
    #f1f5f9 10px
  );
  position: relative;
  min-height: 16px;
}

.spacer-label {
  font-size: 11px;
  color: #94a3b8;
  background: white;
  padding: 2px 8px;
  border-radius: 3px;
  border: 1px solid #e2e8f0;
}
</style>
