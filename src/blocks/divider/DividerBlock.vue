<script setup lang="ts">
import type { BlockNode } from '@/types'

defineProps<{ block: BlockNode }>()
</script>

<template>
  <div
    class="divider-block"
    :style="{
      textAlign: block.props.align as string,
      paddingTop: (block.props.padding as { top: number }).top + 'px',
      paddingBottom: (block.props.padding as { bottom: number }).bottom + 'px',
      paddingLeft: (block.props.padding as { left: number }).left + 'px',
      paddingRight: (block.props.padding as { right: number }).right + 'px',
    }"
  >
    <hr
      :style="{
        border: 'none',
        borderTop: (block.props.thickness as number) + 'px solid ' + (block.props.color as string),
        width: (block.props.width as number) + '%',
        margin: (block.props.align === 'left' ? '0 auto 0 0' : block.props.align === 'right' ? '0 0 0 auto' : '0 auto'),
      }"
    />
  </div>
</template>
