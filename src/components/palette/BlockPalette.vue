<script setup lang="ts">
import { computed } from 'vue'
import { useBlockRegistry, type BlockDefinition } from '@/composables/useBlockRegistry'
import Accordion from 'primevue/accordion'
import AccordionPanel from 'primevue/accordionpanel'
import AccordionHeader from 'primevue/accordionheader'
import AccordionContent from 'primevue/accordioncontent'
import PaletteItem from './PaletteItem.vue'

const { allBlocks } = useBlockRegistry()

const categories: { label: string; types: string[] }[] = [
  { label: 'Content', types: ['text', 'button'] },
  { label: 'Media', types: ['image', 'social'] },
  { label: 'Layout', types: ['columns', 'divider', 'spacer'] },
]

function getBlocksForCategory(types: string[]): BlockDefinition[] {
  return allBlocks.value.filter(b => types.includes(b.type))
}
</script>

<template>
  <div class="block-palette">
    <Accordion :value="['0', '1', '2']" multiple>
      <AccordionPanel v-for="(cat, i) in categories" :key="cat.label" :value="String(i)">
        <AccordionHeader>{{ cat.label }}</AccordionHeader>
        <AccordionContent>
          <PaletteItem
            v-for="blockDef in getBlocksForCategory(cat.types)"
            :key="blockDef.type"
            :blockDef="blockDef"
          />
        </AccordionContent>
      </AccordionPanel>
    </Accordion>
  </div>
</template>

<style scoped>
.block-palette {
  padding: 8px 0;
}
</style>
