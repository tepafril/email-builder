<script setup lang="ts">
import { computed } from 'vue'
import type { BlockNode } from '@/types'
import InputText from 'primevue/inputtext'
import InputNumber from 'primevue/inputnumber'
import SelectButton from 'primevue/selectbutton'

const props = defineProps<{ block: BlockNode }>()
const emit = defineEmits<{ update: [patch: Record<string, unknown>] }>()

const padding = computed(() => props.block.props.padding as { top: number; bottom: number; left: number; right: number })

const alignOptions = [
  { label: 'Left', value: 'left' },
  { label: 'Center', value: 'center' },
  { label: 'Right', value: 'right' },
]

function update(key: string, value: unknown) {
  emit('update', { [key]: value })
}

function updatePadding(side: string, value: number) {
  emit('update', { padding: { ...padding.value, [side]: value } })
}
</script>

<template>
  <div class="property-group">
    <label>Image URL</label>
    <InputText
      :modelValue="block.props.src as string"
      @update:modelValue="update('src', $event)"
      placeholder="https://example.com/image.png"
      class="w-full"
    />
  </div>

  <div class="property-group">
    <label>Alt Text</label>
    <InputText
      :modelValue="block.props.alt as string"
      @update:modelValue="update('alt', $event)"
      class="w-full"
    />
  </div>

  <div class="property-group">
    <label>Width</label>
    <InputNumber
      :modelValue="block.props.width as number"
      @update:modelValue="update('width', $event)"
      :min="50"
      :max="600"
      suffix="px"
    />
  </div>

  <div class="property-group">
    <label>Alignment</label>
    <SelectButton
      :modelValue="block.props.align"
      @update:modelValue="update('align', $event)"
      :options="alignOptions"
      optionLabel="label"
      optionValue="value"
    />
  </div>

  <div class="property-group">
    <label>Link URL (optional)</label>
    <InputText
      :modelValue="block.props.href as string"
      @update:modelValue="update('href', $event)"
      placeholder="https://example.com"
      class="w-full"
    />
  </div>

  <div class="property-group">
    <label>Padding</label>
    <div class="padding-grid">
      <div class="padding-input">
        <span>Top</span>
        <InputNumber :modelValue="padding.top" @update:modelValue="updatePadding('top', $event ?? 0)" :min="0" suffix="px" />
      </div>
      <div class="padding-input">
        <span>Right</span>
        <InputNumber :modelValue="padding.right" @update:modelValue="updatePadding('right', $event ?? 0)" :min="0" suffix="px" />
      </div>
      <div class="padding-input">
        <span>Bottom</span>
        <InputNumber :modelValue="padding.bottom" @update:modelValue="updatePadding('bottom', $event ?? 0)" :min="0" suffix="px" />
      </div>
      <div class="padding-input">
        <span>Left</span>
        <InputNumber :modelValue="padding.left" @update:modelValue="updatePadding('left', $event ?? 0)" :min="0" suffix="px" />
      </div>
    </div>
  </div>
</template>

<style scoped>
.property-group { margin-bottom: 16px; }
.property-group label { display: block; font-size: 12px; font-weight: 600; color: #64748b; margin-bottom: 6px; text-transform: uppercase; }
.w-full { width: 100%; }
.padding-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }
.padding-input { display: flex; flex-direction: column; gap: 4px; }
.padding-input span { font-size: 11px; color: #94a3b8; }
</style>
