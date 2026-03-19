<script setup lang="ts">
</script>

<template>
  <div class="canvas-placeholder">
    <span class="pi pi-inbox" style="font-size: 48px; color: #cbd5e1;"></span>
    <p>Drag a block here to get started</p>
  </div>
</template>

<style scoped>
.canvas-placeholder {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 16px;
  padding: 64px 24px;
  border: 2px dashed #cbd5e1;
  border-radius: 8px;
  color: #94a3b8;
  font-size: 16px;
  user-select: none;
}
</style>
