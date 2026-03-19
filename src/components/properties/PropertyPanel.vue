<script setup lang="ts">
import { computed } from 'vue'
import { useSelectionStore } from '@/stores/selectionStore'
import { useDocumentStore } from '@/stores/documentStore'
import { useBlockRegistry } from '@/composables/useBlockRegistry'
import InputText from 'primevue/inputtext'
import InputNumber from 'primevue/inputnumber'
import ColorPicker from 'primevue/colorpicker'

const selectionStore = useSelectionStore()
const documentStore = useDocumentStore()
const { getDefinition } = useBlockRegistry()

const selectedBlock = computed(() => {
  if (!selectionStore.selectedId) return null
  return documentStore.doc.blocks.find(b => b.id === selectionStore.selectedId) ?? null
})

const blockDef = computed(() => {
  if (!selectedBlock.value) return null
  try {
    return getDefinition(selectedBlock.value.type)
  } catch {
    return null
  }
})

function handleUpdate(patch: Record<string, unknown>) {
  if (selectedBlock.value) {
    documentStore.updateBlockProps(selectedBlock.value.id, patch)
  }
}

function updateMeta(key: string, value: unknown) {
  documentStore.updateMeta({ [key]: value } as Partial<typeof documentStore.doc.meta>)
}
</script>

<template>
  <div class="property-panel">
    <!-- Block properties -->
    <template v-if="selectedBlock && blockDef">
      <div class="panel-header">
        <i :class="blockDef.icon" style="margin-right: 8px;"></i>
        <strong>{{ blockDef.label }}</strong>
      </div>
      <div class="panel-body">
        <component
          :is="blockDef.propertiesComponent"
          :block="selectedBlock"
          @update="handleUpdate"
        />
      </div>
    </template>

    <!-- Document meta editor -->
    <template v-else>
      <div class="panel-header">
        <i class="pi pi-file" style="margin-right: 8px;"></i>
        <strong>Document Settings</strong>
      </div>
      <div class="panel-body">
        <div class="property-group">
          <label>Email Title</label>
          <InputText
            :modelValue="documentStore.doc.meta.title"
            @update:modelValue="updateMeta('title', $event)"
            class="w-full"
          />
        </div>

        <div class="property-group">
          <label>Preview Text</label>
          <InputText
            :modelValue="documentStore.doc.meta.previewText"
            @update:modelValue="updateMeta('previewText', $event)"
            class="w-full"
            placeholder="Preview text shown in inbox..."
          />
        </div>

        <div class="property-group">
          <label>Email Width</label>
          <InputNumber
            :modelValue="documentStore.doc.meta.width"
            @update:modelValue="updateMeta('width', $event)"
            :min="320"
            :max="800"
            suffix="px"
          />
        </div>

        <div class="property-group">
          <label>Background Color</label>
          <div class="color-row">
            <ColorPicker
              :modelValue="documentStore.doc.meta.backgroundColor.replace('#', '')"
              @update:modelValue="updateMeta('backgroundColor', '#' + $event)"
            />
            <InputText
              :modelValue="documentStore.doc.meta.backgroundColor"
              @update:modelValue="updateMeta('backgroundColor', $event)"
              class="color-input"
            />
          </div>
        </div>
      </div>
    </template>
  </div>
</template>

<style scoped>
.property-panel {
  height: 100%;
  display: flex;
  flex-direction: column;
}

.panel-header {
  padding: 12px 16px;
  border-bottom: 1px solid #e2e8f0;
  font-size: 14px;
  display: flex;
  align-items: center;
}

.panel-body {
  padding: 16px;
  flex: 1;
  overflow-y: auto;
}

.property-group {
  margin-bottom: 16px;
}

.property-group label {
  display: block;
  font-size: 12px;
  font-weight: 600;
  color: #64748b;
  margin-bottom: 6px;
  text-transform: uppercase;
}

.w-full {
  width: 100%;
}

.color-row {
  display: flex;
  align-items: center;
  gap: 8px;
}

.color-input {
  flex: 1;
  width: 100%;
}
</style>
