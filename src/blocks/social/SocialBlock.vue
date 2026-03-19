<script setup lang="ts">
import type { BlockNode } from '@/types'
import type { SocialLink } from './schema'

defineProps<{ block: BlockNode }>()
</script>

<template>
  <div
    class="social-block"
    :style="{
      textAlign: block.props.align as string,
      paddingTop: (block.props.padding as { top: number }).top + 'px',
      paddingBottom: (block.props.padding as { bottom: number }).bottom + 'px',
      paddingLeft: (block.props.padding as { left: number }).left + 'px',
      paddingRight: (block.props.padding as { right: number }).right + 'px',
    }"
  >
    <a
      v-for="(link, i) in (block.props.links as SocialLink[])"
      :key="i"
      :href="link.url"
      class="social-icon"
      :style="{ marginRight: i < (block.props.links as SocialLink[]).length - 1 ? (block.props.spacing as number) + 'px' : '0' }"
    >
      <img
        :src="link.iconUrl"
        :alt="link.platform"
        :style="{ width: (block.props.iconSize as number) + 'px', height: (block.props.iconSize as number) + 'px' }"
      />
    </a>
  </div>
</template>

<style scoped>
.social-block {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
}

.social-block[style*="text-align: left"] {
  justify-content: flex-start;
}

.social-block[style*="text-align: right"] {
  justify-content: flex-end;
}

.social-icon {
  display: inline-block;
}

.social-icon img {
  display: block;
  border-radius: 4px;
}
</style>
