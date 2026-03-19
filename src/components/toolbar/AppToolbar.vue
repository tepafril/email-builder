<script setup lang="ts">
import { ref } from 'vue'
import { useDocumentStore } from '@/stores/documentStore'
import { useHistoryStore } from '@/stores/historyStore'
import { useUiStore } from '@/stores/uiStore'
import { useExport } from '@/composables/useExport'
import type { EmailDocument } from '@/types'
import Button from 'primevue/button'
import InputText from 'primevue/inputtext'
import SelectButton from 'primevue/selectbutton'
import { useToast } from 'primevue/usetoast'
import HtmlPreviewModal from '@/components/preview/HtmlPreviewModal.vue'
import TemplateGallery from '@/components/toolbar/TemplateGallery.vue'

const documentStore = useDocumentStore()
const historyStore = useHistoryStore()
const uiStore = useUiStore()
const { downloadHtml, downloadJson } = useExport()
const toast = useToast()

const showPreview = ref(false)
const showTemplates = ref(false)
const fileInput = ref<HTMLInputElement | null>(null)

const previewOptions = [
  { label: 'Desktop', value: 'desktop', icon: 'pi pi-desktop' },
  { label: 'Mobile', value: 'mobile', icon: 'pi pi-mobile' },
]

function updateTitle(value: string) {
  documentStore.updateMeta({ title: value })
}

function importJson() {
  fileInput.value?.click()
}

function handleFileSelect(e: Event) {
  const input = e.target as HTMLInputElement
  const file = input.files?.[0]
  if (!file) return

  const reader = new FileReader()
  reader.onload = () => {
    try {
      const parsed = JSON.parse(reader.result as string) as EmailDocument
      if (!parsed.version || !parsed.meta || !Array.isArray(parsed.blocks)) {
        throw new Error('Invalid document format')
      }
      documentStore.loadDocument(parsed)
      toast.add({ severity: 'success', summary: 'Imported', detail: 'Document loaded successfully', life: 3000 })
    } catch {
      toast.add({ severity: 'error', summary: 'Import Error', detail: 'Invalid JSON document format', life: 5000 })
    }
    input.value = ''
  }
  reader.readAsText(file)
}
</script>

<template>
  <div class="app-toolbar">
    <div class="toolbar-left">
      <strong class="app-title">Email Builder</strong>
      <InputText
        :modelValue="documentStore.doc.meta.title"
        @update:modelValue="updateTitle($event as string)"
        placeholder="Email title..."
        class="title-input"
      />
    </div>

    <div class="toolbar-center">
      <Button
        icon="pi pi-undo"
        severity="secondary"
        text
        :disabled="!historyStore.canUndo"
        @click="historyStore.undo()"
        v-tooltip.bottom="'Undo (Ctrl+Z)'"
      />
      <Button
        icon="pi pi-redo"
        severity="secondary"
        text
        :disabled="!historyStore.canRedo"
        @click="historyStore.redo()"
        v-tooltip.bottom="'Redo (Ctrl+Y)'"
      />
      <div class="separator"></div>
      <SelectButton
        v-model="uiStore.previewMode"
        :options="previewOptions"
        optionLabel="label"
        optionValue="value"
        :allowEmpty="false"
      />
    </div>

    <div class="toolbar-right">
      <Button
        label="New"
        icon="pi pi-file"
        severity="secondary"
        text
        size="small"
        @click="documentStore.newDocument()"
      />
      <Button
        label="Templates"
        icon="pi pi-book"
        severity="secondary"
        outlined
        size="small"
        @click="showTemplates = true"
      />
      <div class="separator"></div>
      <Button
        label="Preview"
        icon="pi pi-eye"
        severity="secondary"
        outlined
        size="small"
        @click="showPreview = true"
      />
      <Button
        label="Export HTML"
        icon="pi pi-download"
        size="small"
        @click="downloadHtml"
      />
      <Button
        icon="pi pi-save"
        severity="secondary"
        text
        @click="downloadJson"
        v-tooltip.bottom="'Save JSON'"
      />
      <Button
        icon="pi pi-upload"
        severity="secondary"
        text
        @click="importJson"
        v-tooltip.bottom="'Import JSON'"
      />
    </div>
  </div>

  <input
    ref="fileInput"
    type="file"
    accept=".json"
    style="display: none;"
    @change="handleFileSelect"
  />

  <HtmlPreviewModal v-model:visible="showPreview" />
  <TemplateGallery v-model:visible="showTemplates" />
</template>

<style scoped>
.app-toolbar {
  display: flex;
  align-items: center;
  padding: 8px 16px;
  background: #ffffff;
  border-bottom: 1px solid #e2e8f0;
  gap: 16px;
  min-height: 52px;
}

.toolbar-left {
  display: flex;
  align-items: center;
  gap: 12px;
  flex: 1;
}

.app-title {
  font-size: 16px;
  color: #1e293b;
  white-space: nowrap;
}

.title-input {
  max-width: 200px;
}

.toolbar-center {
  display: flex;
  align-items: center;
  gap: 4px;
}

.separator {
  width: 1px;
  height: 24px;
  background: #e2e8f0;
  margin: 0 8px;
}

.toolbar-right {
  display: flex;
  align-items: center;
  gap: 8px;
}
</style>
