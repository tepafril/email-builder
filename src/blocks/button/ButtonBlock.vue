<script setup lang="ts">
import type { BlockNode } from '@/types'

defineProps<{ block: BlockNode }>()
</script>

<template>
  <div
    class="button-block"
    :style="{
      textAlign: block.props.align as string,
      paddingTop: (block.props.padding as { top: number }).top + 'px',
      paddingBottom: (block.props.padding as { bottom: number }).bottom + 'px',
      paddingLeft: (block.props.padding as { left: number }).left + 'px',
      paddingRight: (block.props.padding as { right: number }).right + 'px',
    }"
  >
    <a
      class="email-button"
      :style="{
        backgroundColor: block.props.backgroundColor as string,
        color: block.props.textColor as string,
        borderRadius: (block.props.borderRadius as number) + 'px',
        fontSize: (block.props.fontSize as number) + 'px',
        fontFamily: block.props.fontFamily as string,
      }"
    >
      {{ block.props.label }}
    </a>
  </div>
</template>

<style scoped>
.email-button {
  display: inline-block;
  padding: 12px 32px;
  text-decoration: none;
  font-weight: 600;
  cursor: pointer;
}
</style>
