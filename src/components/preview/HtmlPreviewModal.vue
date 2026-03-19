<script setup lang="ts">
import { ref, computed } from 'vue'
import { useExport } from '@/composables/useExport'
import Dialog from 'primevue/dialog'
import Button from 'primevue/button'
import SelectButton from 'primevue/selectbutton'
import { useToast } from 'primevue/usetoast'

const props = defineProps<{ visible: boolean }>()
const emit = defineEmits<{ 'update:visible': [value: boolean] }>()

const { exportHtml, downloadHtml } = useExport()
const toast = useToast()

const previewWidth = ref<'desktop' | 'mobile'>('desktop')
const widthOptions = [
  { label: 'Desktop', value: 'desktop' },
  { label: 'Mobile', value: 'mobile' },
]

const htmlContent = computed(() => exportHtml())
const iframeWidth = computed(() => previewWidth.value === 'desktop' ? '600px' : '320px')

async function copyHtml() {
  try {
    await navigator.clipboard.writeText(htmlContent.value)
    toast.add({ severity: 'success', summary: 'Copied!', detail: 'HTML copied to clipboard', life: 3000 })
  } catch {
    toast.add({ severity: 'error', summary: 'Error', detail: 'Failed to copy to clipboard', life: 3000 })
  }
}
</script>

<template>
  <Dialog
    :visible="props.visible"
    @update:visible="emit('update:visible', $event)"
    header="HTML Preview"
    modal
    :style="{ width: '90vw', maxWidth: '900px' }"
    :contentStyle="{ padding: '0' }"
  >
    <div class="preview-toolbar">
      <SelectButton v-model="previewWidth" :options="widthOptions" optionLabel="label" optionValue="value" />
      <div class="preview-actions">
        <Button label="Copy HTML" icon="pi pi-copy" severity="secondary" size="small" @click="copyHtml" />
        <Button label="Download" icon="pi pi-download" size="small" @click="downloadHtml" />
      </div>
    </div>
    <div class="preview-container">
      <iframe
        :srcdoc="htmlContent"
        :style="{ width: iframeWidth, height: '500px', border: 'none', margin: '0 auto', display: 'block' }"
        sandbox="allow-same-origin"
      ></iframe>
    </div>
  </Dialog>
</template>

<style scoped>
.preview-toolbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px 16px;
  border-bottom: 1px solid #e2e8f0;
  background: #f8fafc;
}

.preview-actions {
  display: flex;
  gap: 8px;
}

.preview-container {
  padding: 16px;
  background: #f1f5f9;
  min-height: 520px;
  display: flex;
  justify-content: center;
}
</style>
