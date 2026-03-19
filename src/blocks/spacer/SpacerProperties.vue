<script setup lang="ts">
import type { BlockNode } from '@/types'
import InputNumber from 'primevue/inputnumber'
import Slider from 'primevue/slider'

defineProps<{ block: BlockNode }>()
const emit = defineEmits<{ update: [patch: Record<string, unknown>] }>()

function update(value: unknown) {
  emit('update', { height: value })
}
</script>

<template>
  <div class="property-group">
    <label>Height</label>
    <InputNumber
      :modelValue="block.props.height as number"
      @update:modelValue="update($event)"
      :min="8"
      :max="200"
      suffix="px"
    />
  </div>

  <div class="property-group">
    <Slider
      :modelValue="block.props.height as number"
      @update:modelValue="update($event)"
      :min="8"
      :max="200"
    />
  </div>
</template>

<style scoped>
.property-group { margin-bottom: 16px; }
.property-group label { display: block; font-size: 12px; font-weight: 600; color: #64748b; margin-bottom: 6px; text-transform: uppercase; }
</style>
