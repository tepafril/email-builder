import { computed, type Component } from 'vue'

export interface BlockDefinition {
  type: string
  label: string
  icon: string
  defaultProps: Record<string, unknown>
  canvasComponent: Component
  propertiesComponent: Component
  renderer: (props: Record<string, unknown>) => string
}

const registry = new Map<string, BlockDefinition>()

export function useBlockRegistry() {
  function registerBlock(def: BlockDefinition) {
    registry.set(def.type, def)
  }

  function getDefinition(type: string): BlockDefinition {
    const def = registry.get(type)
    if (!def) throw new Error(`Block type "${type}" not registered`)
    return def
  }

  function getDefaults(type: string): Record<string, unknown> {
    return structuredClone(getDefinition(type).defaultProps)
  }

  const allBlocks = computed(() => [...registry.values()])

  return { registerBlock, getDefinition, getDefaults, allBlocks }
}
