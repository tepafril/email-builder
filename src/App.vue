<script setup lang="ts">
import { useUiStore } from '@/stores/uiStore'
import { useUndoRedo } from '@/composables/useUndoRedo'
import EmailCanvas from '@/components/canvas/EmailCanvas.vue'
import BlockPalette from '@/components/palette/BlockPalette.vue'
import PropertyPanel from '@/components/properties/PropertyPanel.vue'
import AppToolbar from '@/components/toolbar/AppToolbar.vue'
import Toast from 'primevue/toast'

const uiStore = useUiStore()
useUndoRedo()
</script>

<template>
  <div class="app-shell">
    <Toast />
    <AppToolbar />
    <div class="app-body">
      <aside class="sidebar-left">
        <div class="sidebar-header">
          <span class="pi pi-th-large" style="margin-right: 8px;"></span>
          <strong>Blocks</strong>
        </div>
        <div class="sidebar-content">
          <BlockPalette />
        </div>
      </aside>

      <main class="canvas-area">
        <EmailCanvas />
      </main>

      <aside v-if="uiStore.panelOpen" class="sidebar-right">
        <PropertyPanel />
      </aside>
    </div>
  </div>
</template>

<style scoped>
.app-shell {
  display: flex;
  flex-direction: column;
  height: 100vh;
  overflow: hidden;
}

.app-body {
  display: flex;
  flex: 1;
  overflow: hidden;
}

.sidebar-left {
  width: 250px;
  min-width: 250px;
  background: #ffffff;
  border-right: 1px solid #e2e8f0;
  display: flex;
  flex-direction: column;
  overflow-y: auto;
}

.sidebar-right {
  width: 300px;
  min-width: 300px;
  background: #ffffff;
  border-left: 1px solid #e2e8f0;
  display: flex;
  flex-direction: column;
  overflow-y: auto;
}

.sidebar-header {
  padding: 12px 16px;
  border-bottom: 1px solid #e2e8f0;
  font-size: 14px;
  display: flex;
  align-items: center;
}

.sidebar-content {
  flex: 1;
  overflow-y: auto;
}

.canvas-area {
  flex: 1;
  background: #f1f5f9;
  overflow-y: auto;
  padding: 24px;
}
</style>
