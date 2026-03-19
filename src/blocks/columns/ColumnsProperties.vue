<script setup lang="ts">
import { computed } from 'vue'
import type { BlockNode } from '@/types'
import SelectButton from 'primevue/selectbutton'
import InputNumber from 'primevue/inputnumber'

const props = defineProps<{ block: BlockNode }>()
const emit = defineEmits<{ update: [patch: Record<string, unknown>] }>()

const padding = computed(() => props.block.props.padding as { top: number; bottom: number; left: number; right: number })

const ratioOptions = [
  { label: '50 / 50', value: '50-50' },
  { label: '33 / 67', value: '33-67' },
  { label: '67 / 33', value: '67-33' },
]

const currentRatio = computed(() => {
  const cols = props.block.props.columns as { width: number }[]
  if (!cols || cols.length < 2) return '50-50'
  return `${cols[0]!.width}-${cols[1]!.width}`
})

function updateRatio(value: string) {
  if (!value) return
  const [left, right] = value.split('-').map(Number)
  const cols = props.block.props.columns as { width: number; children: unknown[] }[]
  emit('update', {
    columns: [
      { ...cols[0], width: left },
      { ...cols[1], width: right },
    ],
  })
}

function updatePadding(side: string, value: number) {
  emit('update', { padding: { ...padding.value, [side]: value } })
}
</script>

<template>
  <div class="property-group">
    <label>Column Ratio</label>
    <SelectButton
      :modelValue="currentRatio"
      @update:modelValue="updateRatio($event as string)"
      :options="ratioOptions"
      optionLabel="label"
      optionValue="value"
    />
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
.padding-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }
.padding-input { display: flex; flex-direction: column; gap: 4px; }
.padding-input span { font-size: 11px; color: #94a3b8; }
</style>
