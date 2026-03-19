<script setup lang="ts">
import { useDocumentStore } from '@/stores/documentStore'
import { starterTemplates } from '@/data/starterTemplates'
import Dialog from 'primevue/dialog'
import Button from 'primevue/button'
import { nanoid } from 'nanoid'
import type { EmailDocument, BlockNode } from '@/types'

const props = defineProps<{ visible: boolean }>()
const emit = defineEmits<{ 'update:visible': [value: boolean] }>()

const documentStore = useDocumentStore()

function cloneWithNewIds(doc: EmailDocument): EmailDocument {
  const clone = JSON.parse(JSON.stringify(doc)) as EmailDocument
  clone.blocks = clone.blocks.map((block: BlockNode) => ({
    ...block,
    id: nanoid(),
  }))
  return clone
}

function loadTemplate(template: EmailDocument) {
  documentStore.loadDocument(cloneWithNewIds(template))
  emit('update:visible', false)
}
</script>

<template>
  <Dialog
    :visible="props.visible"
    @update:visible="emit('update:visible', $event)"
    header="Starter Templates"
    modal
    :style="{ width: '700px' }"
  >
    <div class="template-grid">
      <div
        v-for="tmpl in starterTemplates"
        :key="tmpl.name"
        class="template-card"
        @click="loadTemplate(tmpl.template)"
      >
        <div class="template-icon">
          <i class="pi pi-file" style="font-size: 32px; color: #64748b;"></i>
        </div>
        <h3>{{ tmpl.name }}</h3>
        <p>{{ tmpl.description }}</p>
        <Button label="Use Template" size="small" severity="secondary" outlined />
      </div>
    </div>
  </Dialog>
</template>

<style scoped>
.template-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
  padding: 8px 0;
}

.template-card {
  border: 1px solid #e2e8f0;
  border-radius: 8px;
  padding: 20px;
  text-align: center;
  cursor: pointer;
  transition: all 0.15s;
}

.template-card:hover {
  border-color: #93c5fd;
  box-shadow: 0 2px 8px rgba(59, 130, 246, 0.1);
}

.template-icon {
  margin-bottom: 12px;
}

.template-card h3 {
  margin: 0 0 4px;
  font-size: 15px;
  color: #1e293b;
}

.template-card p {
  margin: 0 0 12px;
  font-size: 12px;
  color: #94a3b8;
}
</style>
