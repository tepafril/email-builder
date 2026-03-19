<script setup lang="ts">
import { computed } from 'vue'
import type { BlockNode } from '@/types'
import InputText from 'primevue/inputtext'
import InputNumber from 'primevue/inputnumber'
import ColorPicker from 'primevue/colorpicker'
import Select from 'primevue/select'
import SelectButton from 'primevue/selectbutton'
import Textarea from 'primevue/textarea'

const props = defineProps<{ block: BlockNode }>()
const emit = defineEmits<{ update: [patch: Record<string, unknown>] }>()

const padding = computed(() => props.block.props.padding as { top: number; bottom: number; left: number; right: number })

const fontOptions = [
  { label: 'Arial', value: 'Arial, sans-serif' },
  { label: 'Helvetica', value: 'Helvetica, Arial, sans-serif' },
  { label: 'Georgia', value: 'Georgia, serif' },
  { label: 'Times New Roman', value: "'Times New Roman', Times, serif" },
  { label: 'Courier New', value: "'Courier New', Courier, monospace" },
  { label: 'Verdana', value: 'Verdana, Geneva, sans-serif' },
]

const alignOptions = [
  { label: 'Left', value: 'left', icon: 'pi pi-align-left' },
  { label: 'Center', value: 'center', icon: 'pi pi-align-center' },
  { label: 'Right', value: 'right', icon: 'pi pi-align-right' },
]

function update(key: string, value: unknown) {
  emit('update', { [key]: value })
}

function updatePadding(side: string, value: number) {
  emit('update', { padding: { ...padding.value, [side]: value } })
}

function onColorChange(value: string) {
  emit('update', { color: '#' + value })
}
</script>

<template>
  <div class="property-group">
    <label>Content</label>
    <Textarea
      :modelValue="block.props.content as string"
      @update:modelValue="update('content', $event)"
      rows="4"
      class="w-full"
    />
  </div>

  <div class="property-group">
    <label>Font Family</label>
    <Select
      :modelValue="block.props.fontFamily"
      @update:modelValue="update('fontFamily', $event)"
      :options="fontOptions"
      optionLabel="label"
      optionValue="value"
      class="w-full"
    />
  </div>

  <div class="property-row">
    <div class="property-group">
      <label>Font Size</label>
      <InputNumber
        :modelValue="block.props.fontSize as number"
        @update:modelValue="update('fontSize', $event)"
        :min="8"
        :max="72"
        suffix="px"
      />
    </div>
    <div class="property-group">
      <label>Line Height</label>
      <InputNumber
        :modelValue="block.props.lineHeight as number"
        @update:modelValue="update('lineHeight', $event)"
        :min="1"
        :max="3"
        :step="0.1"
        :minFractionDigits="1"
      />
    </div>
  </div>

  <div class="property-group">
    <label>Text Color</label>
    <div class="color-row">
      <ColorPicker
        :modelValue="(block.props.color as string).replace('#', '')"
        @update:modelValue="onColorChange($event as string)"
      />
      <InputText
        :modelValue="block.props.color as string"
        @update:modelValue="update('color', $event)"
        class="color-input"
      />
    </div>
  </div>

  <div class="property-group">
    <label>Text Align</label>
    <SelectButton
      :modelValue="block.props.textAlign"
      @update:modelValue="update('textAlign', $event)"
      :options="alignOptions"
      optionLabel="label"
      optionValue="value"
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

.property-row {
  display: flex;
  gap: 12px;
}

.property-row .property-group {
  flex: 1;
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

.padding-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 8px;
}

.padding-input {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.padding-input span {
  font-size: 11px;
  color: #94a3b8;
}
</style>
