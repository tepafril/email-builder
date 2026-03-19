<script setup lang="ts">
import { computed } from 'vue'
import type { BlockNode } from '@/types'
import type { SocialLink } from './schema'
import InputText from 'primevue/inputtext'
import InputNumber from 'primevue/inputnumber'
import Button from 'primevue/button'
import SelectButton from 'primevue/selectbutton'

const props = defineProps<{ block: BlockNode }>()
const emit = defineEmits<{ update: [patch: Record<string, unknown>] }>()

const links = computed(() => props.block.props.links as SocialLink[])
const padding = computed(() => props.block.props.padding as { top: number; bottom: number; left: number; right: number })

const alignOptions = [
  { label: 'Left', value: 'left' },
  { label: 'Center', value: 'center' },
  { label: 'Right', value: 'right' },
]

function update(key: string, value: unknown) {
  emit('update', { [key]: value })
}

function updateLink(index: number, field: keyof SocialLink, value: string) {
  const updated = links.value.map((link, i) =>
    i === index ? { ...link, [field]: value } : link
  )
  emit('update', { links: updated })
}

function addLink() {
  emit('update', {
    links: [...links.value, { platform: 'Link', url: 'https://', iconUrl: '' }],
  })
}

function removeLink(index: number) {
  emit('update', { links: links.value.filter((_, i) => i !== index) })
}

function updatePadding(side: string, value: number) {
  emit('update', { padding: { ...padding.value, [side]: value } })
}
</script>

<template>
  <div class="property-group">
    <label>Social Links</label>
    <div v-for="(link, i) in links" :key="i" class="link-item">
      <div class="link-header">
        <span>{{ link.platform || 'Link ' + (i + 1) }}</span>
        <Button icon="pi pi-trash" severity="danger" text size="small" @click="removeLink(i)" />
      </div>
      <InputText :modelValue="link.platform" @update:modelValue="updateLink(i, 'platform', $event as string)" placeholder="Platform name" class="w-full" />
      <InputText :modelValue="link.url" @update:modelValue="updateLink(i, 'url', $event as string)" placeholder="URL" class="w-full" />
      <InputText :modelValue="link.iconUrl" @update:modelValue="updateLink(i, 'iconUrl', $event as string)" placeholder="Icon URL" class="w-full" />
    </div>
    <Button label="Add Link" icon="pi pi-plus" severity="secondary" size="small" @click="addLink" />
  </div>

  <div class="property-row">
    <div class="property-group">
      <label>Icon Size</label>
      <InputNumber :modelValue="block.props.iconSize as number" @update:modelValue="update('iconSize', $event)" :min="16" :max="64" suffix="px" />
    </div>
    <div class="property-group">
      <label>Spacing</label>
      <InputNumber :modelValue="block.props.spacing as number" @update:modelValue="update('spacing', $event)" :min="0" :max="32" suffix="px" />
    </div>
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
.link-item { margin-bottom: 12px; padding: 8px; background: #f8fafc; border-radius: 6px; display: flex; flex-direction: column; gap: 6px; }
.link-header { display: flex; justify-content: space-between; align-items: center; font-size: 13px; font-weight: 500; }
.padding-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }
.padding-input { display: flex; flex-direction: column; gap: 4px; }
.padding-input span { font-size: 11px; color: #94a3b8; }
</style>
