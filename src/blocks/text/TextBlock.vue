<script setup lang="ts">
import type { BlockNode } from '@/types'

defineProps<{ block: BlockNode }>()
</script>

<template>
  <div
    class="text-block"
    :style="{
      fontFamily: block.props.fontFamily as string,
      fontSize: (block.props.fontSize as number) + 'px',
      color: block.props.color as string,
      lineHeight: block.props.lineHeight as number,
      textAlign: block.props.textAlign as string,
      paddingTop: (block.props.padding as { top: number }).top + 'px',
      paddingBottom: (block.props.padding as { bottom: number }).bottom + 'px',
      paddingLeft: (block.props.padding as { left: number }).left + 'px',
      paddingRight: (block.props.padding as { right: number }).right + 'px',
    }"
    v-html="block.props.content"
  ></div>
</template>

<style scoped>
.text-block {
  word-wrap: break-word;
}
</style>
