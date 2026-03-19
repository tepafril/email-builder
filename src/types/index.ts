export interface Padding {
  top: number
  bottom: number
  left: number
  right: number
}

export interface BlockNode {
  id: string
  type: string
  props: Record<string, unknown>
  children?: BlockNode[]
}

export interface EmailDocument {
  version: string
  meta: {
    title: string
    previewText: string
    width: number
    backgroundColor: string
  }
  blocks: BlockNode[]
}

export interface Command {
  execute(): void
  undo(): void
  description: string
}
