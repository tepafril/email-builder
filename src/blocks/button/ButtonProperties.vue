<script setup lang="ts">
import { computed } from 'vue'
import type { BlockNode } from '@/types'
import InputText from 'primevue/inputtext'
import InputNumber from 'primevue/inputnumber'
import ColorPicker from 'primevue/colorpicker'
import SelectButton from 'primevue/selectbutton'
import Select from 'primevue/select'

const props = defineProps<{ block: BlockNode }>()
const emit = defineEmits<{ update: [patch: Record<string, unknown>] }>()

const padding = computed(() => props.block.props.padding as { top: number; bottom: number; left: number; right: number })

const alignOptions = [
  { label: 'Left', value: 'left' },
  { label: 'Center', value: 'center' },
  { label: 'Right', value: 'right' },
]

const fontOptions = [
  { label: 'Arial', value: 'Arial, sans-serif' },
  { label: 'Helvetica', value: 'Helvetica, Arial, sans-serif' },
  { label: 'Georgia', value: 'Georgia, serif' },
  { label: 'Verdana', value: 'Verdana, Geneva, sans-serif' },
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
    <label>Button Label</label>
    <InputText :modelValue="block.props.label as string" @update:modelValue="update('label', $event)" class="w-full" />
  </div>

  <div class="property-group">
    <label>Link URL</label>
    <InputText :modelValue="block.props.href as string" @update:modelValue="update('href', $event)" class="w-full" />
  </div>

  <div class="property-group">
    <label>Background Color</label>
    <div class="color-row">
      <ColorPicker :modelValue="(block.props.backgroundColor as string).replace('#', '')" @update:modelValue="update('backgroundColor', '#' + $event)" />
      <InputText :modelValue="block.props.backgroundColor as string" @update:modelValue="update('backgroundColor', $event)" class="color-input" />
    </div>
  </div>

  <div class="property-group">
    <label>Text Color</label>
    <div class="color-row">
      <ColorPicker :modelValue="(block.props.textColor as string).replace('#', '')" @update:modelValue="update('textColor', '#' + $event)" />
      <InputText :modelValue="block.props.textColor as string" @update:modelValue="update('textColor', $event)" class="color-input" />
    </div>
  </div>

  <div class="property-row">
    <div class="property-group">
      <label>Border Radius</label>
      <InputNumber :modelValue="block.props.borderRadius as number" @update:modelValue="update('borderRadius', $event)" :min="0" :max="50" suffix="px" />
    </div>
    <div class="property-group">
      <label>Font Size</label>
      <InputNumber :modelValue="block.props.fontSize as number" @update:modelValue="update('fontSize', $event)" :min="10" :max="36" suffix="px" />
    </div>
  </div>

  <div class="property-group">
    <label>Font Family</label>
    <Select :modelValue="block.props.fontFamily" @update:modelValue="update('fontFamily', $event)" :options="fontOptions" optionLabel="label" optionValue="value" class="w-full" />
  </div>

  <div class="property-group">
    <label>Alignment</label>
    <SelectButton :modelValue="block.props.align" @update:modelValue="update('align', $event)" :options="alignOptions" optionLabel="label" optionValue="value" />
  </div>

  <div class="property-group">
    <label>Padding</label>
    <div class="padding-grid">
      <div class="padding-input"><span>Top</span><InputNumber :modelValue="padding.top" @update:modelValue="updatePadding('top', $event ?? 0)" :min="0" suffix="px" /></div>
      <div class="padding-input"><span>Right</span><InputNumber :modelValue="padding.right" @update:modelValue="updatePadding('right', $event ?? 0)" :min="0" suffix="px" /></div>
      <div class="padding-input"><span>Bottom</span><InputNumber :modelValue="padding.bottom" @update:modelValue="updatePadding('bottom', $event ?? 0)" :min="0" suffix="px" /></div>
      <div class="padding-input"><span>Left</span><InputNumber :modelValue="padding.left" @update:modelValue="updatePadding('left', $event ?? 0)" :min="0" suffix="px" /></div>
    </div>
  </div>
</template>

<style scoped>
.property-group { margin-bottom: 16px; }
.property-group label { display: block; font-size: 12px; font-weight: 600; color: #64748b; margin-bottom: 6px; text-transform: uppercase; }
.property-row { display: flex; gap: 12px; }
.property-row .property-group { flex: 1; }
.w-full { width: 100%; }
.color-row { display: flex; align-items: center; gap: 8px; }
.color-input { flex: 1; width: 100%; }
.padding-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }
.padding-input { display: flex; flex-direction: column; gap: 4px; }
.padding-input span { font-size: 11px; color: #94a3b8; }
</style>
