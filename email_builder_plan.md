# Email Template Builder
### Vue 3 · PrimeVue · Pinia · Composables

---

## Table of contents

1. [Project overview](#1-project-overview)
2. [Architecture overview](#2-architecture-overview)
3. [Folder structure](#3-folder-structure)
4. [Document model](#4-document-model)
5. [Pinia stores](#5-pinia-stores)
6. [Composables](#6-composables)
7. [Component breakdown](#7-component-breakdown)
8. [Block plugin system](#8-block-plugin-system)
9. [HTML rendering pipeline](#9-html-rendering-pipeline)
10. [Implementation phases](#10-implementation-phases)
11. [Tech decisions & libraries](#11-tech-decisions--libraries)

---

## 1. Project overview

An in-browser, drag-and-drop email template builder that outputs **email-safe HTML** (table-based, inline CSS). The user assembles a template from a palette of blocks, edits properties in a side panel, and exports clean HTML ready to send via any ESP.

**Core user flow:**
```
Drag block from palette → Drop onto canvas → Edit properties → Preview → Export HTML
```

---

## 2. Architecture overview

```
┌─────────────────────────────────────────────────────────┐
│                        App Shell                        │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐  │
│  │ BlockPalette │  │    Canvas    │  │ PropertyPanel│  │
│  │  (drag src)  │  │ (drop target)│  │  (inspector) │  │
│  └──────────────┘  └──────────────┘  └──────────────┘  │
│                          │                              │
│              ┌───────────▼───────────┐                  │
│              │    Pinia Doc Store    │                   │
│              │   (JSON document)    │                   │
│              └───────────┬───────────┘                  │
│                ┌─────────┴──────────┐                   │
│         Canvas renderer       HTML renderer             │
│         (live preview)        (email export)            │
└─────────────────────────────────────────────────────────┘
```

**Key principle:** The Pinia document store is the single source of truth. The canvas and the HTML export renderer both read from the same JSON tree — they are never coupled to each other.

---

## 3. Folder structure

```
src/
├── assets/
├── blocks/                        # Block plugin registry
│   ├── index.ts                   # registerBlock() + registry map
│   ├── text/
│   │   ├── TextBlock.vue          # Canvas renderer
│   │   ├── TextProperties.vue     # Property panel
│   │   ├── textRenderer.ts        # → email HTML string
│   │   └── schema.ts              # Default props + types
│   ├── image/
│   ├── button/
│   ├── divider/
│   ├── spacer/
│   ├── columns/
│   └── social/
├── components/
│   ├── canvas/
│   │   ├── EmailCanvas.vue        # Main drop zone
│   │   ├── CanvasBlock.vue        # Wrapper: selection + drag handle
│   │   └── CanvasPlaceholder.vue  # Empty state
│   ├── palette/
│   │   ├── BlockPalette.vue
│   │   └── PaletteItem.vue
│   ├── properties/
│   │   ├── PropertyPanel.vue      # Dynamic panel host
│   │   └── shared/
│   │       ├── ColorPicker.vue
│   │       ├── SpacingControl.vue
│   │       ├── FontControl.vue
│   │       └── LinkControl.vue
│   ├── toolbar/
│   │   ├── AppToolbar.vue
│   │   └── PreviewToggle.vue
│   └── preview/
│       └── HtmlPreviewModal.vue
├── composables/
│   ├── useBlockRegistry.ts
│   ├── useDragDrop.ts
│   ├── useUndoRedo.ts
│   ├── useSelection.ts
│   ├── useExport.ts
│   └── useResponsivePreview.ts
├── stores/
│   ├── documentStore.ts           # The JSON document tree
│   ├── selectionStore.ts          # Active block id
│   ├── historyStore.ts            # Undo/redo command stack
│   └── uiStore.ts                 # Preview mode, panel state
├── renderer/
│   ├── htmlRenderer.ts            # JSON → email-safe HTML
│   ├── mjmlRenderer.ts            # (optional) JSON → MJML → HTML
│   └── inlineStyles.ts            # CSS prop → inline style string
├── types/
│   └── index.ts                   # Block, Document, Command interfaces
├── App.vue
└── main.ts
```

---

## 4. Document model

The entire template is a single JSON object stored in Pinia. Every block is a node.

### Types (`src/types/index.ts`)

```ts
export interface BlockNode {
  id: string
  type: string          // 'text' | 'image' | 'button' | etc.
  props: Record<string, unknown>
  children?: BlockNode[]
}

export interface EmailDocument {
  version: string
  meta: {
    title: string
    previewText: string
    width: number         // email width in px, default 600
    backgroundColor: string
  }
  blocks: BlockNode[]
}

// Command pattern for undo/redo
export interface Command {
  execute(): void
  undo(): void
  description: string
}
```

### Example document

```json
{
  "version": "1.0",
  "meta": {
    "title": "Welcome Email",
    "previewText": "Thanks for signing up!",
    "width": 600,
    "backgroundColor": "#f4f4f4"
  },
  "blocks": [
    {
      "id": "block-001",
      "type": "image",
      "props": {
        "src": "https://example.com/logo.png",
        "alt": "Logo",
        "width": "200",
        "align": "center",
        "padding": { "top": 24, "bottom": 16, "left": 0, "right": 0 }
      }
    },
    {
      "id": "block-002",
      "type": "text",
      "props": {
        "content": "<p>Hello <strong>world</strong></p>",
        "fontSize": 16,
        "color": "#333333",
        "lineHeight": 1.6,
        "padding": { "top": 0, "bottom": 16, "left": 24, "right": 24 }
      }
    },
    {
      "id": "block-003",
      "type": "button",
      "props": {
        "label": "Get started",
        "href": "https://example.com",
        "backgroundColor": "#4F46E5",
        "textColor": "#ffffff",
        "borderRadius": 6,
        "padding": { "top": 16, "bottom": 16, "left": 0, "right": 0 }
      }
    }
  ]
}
```

---

## 5. Pinia stores

### `documentStore.ts` — core store

```ts
import { defineStore } from 'pinia'
import { ref } from 'vue'
import type { EmailDocument, BlockNode } from '@/types'
import { useHistoryStore } from './historyStore'
import { nanoid } from 'nanoid'

export const useDocumentStore = defineStore('document', () => {
  const doc = ref<EmailDocument>(defaultDocument())

  const history = useHistoryStore()

  // Insert a new block at a given index
  function insertBlock(type: string, atIndex: number) {
    const registry = useBlockRegistry()
    const newBlock: BlockNode = {
      id: nanoid(),
      type,
      props: registry.getDefaults(type),
    }
    history.execute({
      description: `Add ${type} block`,
      execute: () => doc.value.blocks.splice(atIndex, 0, newBlock),
      undo: () => doc.value.blocks.splice(atIndex, 1),
    })
  }

  // Move a block from one index to another
  function moveBlock(fromIndex: number, toIndex: number) {
    history.execute({
      description: 'Move block',
      execute: () => {
        const [block] = doc.value.blocks.splice(fromIndex, 1)
        doc.value.blocks.splice(toIndex, 0, block)
      },
      undo: () => {
        const [block] = doc.value.blocks.splice(toIndex, 1)
        doc.value.blocks.splice(fromIndex, 0, block)
      },
    })
  }

  // Update a block's props (deep merge)
  function updateBlockProps(id: string, patch: Record<string, unknown>) {
    const block = doc.value.blocks.find(b => b.id === id)
    if (!block) return
    const previous = { ...block.props }
    history.execute({
      description: 'Update block',
      execute: () => Object.assign(block.props, patch),
      undo: () => { block.props = previous },
    })
  }

  // Remove a block
  function removeBlock(id: string) {
    const index = doc.value.blocks.findIndex(b => b.id === id)
    if (index === -1) return
    const removed = doc.value.blocks[index]
    history.execute({
      description: 'Remove block',
      execute: () => doc.value.blocks.splice(index, 1),
      undo: () => doc.value.blocks.splice(index, 0, removed),
    })
  }

  function updateMeta(patch: Partial<EmailDocument['meta']>) {
    Object.assign(doc.value.meta, patch)
  }

  function loadDocument(incoming: EmailDocument) {
    doc.value = incoming
  }

  return { doc, insertBlock, moveBlock, updateBlockProps, removeBlock, updateMeta, loadDocument }
})
```

### `selectionStore.ts`

```ts
export const useSelectionStore = defineStore('selection', () => {
  const selectedId = ref<string | null>(null)
  const select = (id: string | null) => { selectedId.value = id }
  const isSelected = (id: string) => selectedId.value === id
  return { selectedId, select, isSelected }
})
```

### `historyStore.ts`

```ts
export const useHistoryStore = defineStore('history', () => {
  const past = ref<Command[]>([])
  const future = ref<Command[]>([])

  function execute(cmd: Command) {
    cmd.execute()
    past.value.push(cmd)
    future.value = []          // clear redo on new action
  }

  function undo() {
    const cmd = past.value.pop()
    if (!cmd) return
    cmd.undo()
    future.value.push(cmd)
  }

  function redo() {
    const cmd = future.value.pop()
    if (!cmd) return
    cmd.execute()
    past.value.push(cmd)
  }

  const canUndo = computed(() => past.value.length > 0)
  const canRedo = computed(() => future.value.length > 0)

  return { execute, undo, redo, canUndo, canRedo }
})
```

### `uiStore.ts`

```ts
export const useUiStore = defineStore('ui', () => {
  const previewMode = ref<'desktop' | 'mobile'>('desktop')
  const panelOpen = ref(true)
  const togglePreview = () => {
    previewMode.value = previewMode.value === 'desktop' ? 'mobile' : 'desktop'
  }
  return { previewMode, panelOpen, togglePreview }
})
```

---

## 6. Composables

### `useBlockRegistry.ts` — the plugin system

```ts
import type { Component } from 'vue'

interface BlockDefinition {
  type: string
  label: string
  icon: string                        // PrimeVue icon name e.g. 'pi pi-image'
  defaultProps: Record<string, unknown>
  canvasComponent: Component
  propertiesComponent: Component
  renderer: (props: Record<string, unknown>) => string   // → HTML string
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

  function getDefaults(type: string) {
    return structuredClone(getDefinition(type).defaultProps)
  }

  const allBlocks = computed(() => [...registry.values()])

  return { registerBlock, getDefinition, getDefaults, allBlocks }
}
```

### `useDragDrop.ts`

```ts
// Wraps native HTML5 drag events (no extra library needed for basic use)
// For complex reordering, swap this with @vueuse/gesture or a custom sortable

export function useDragDrop() {
  const draggingType = ref<string | null>(null)    // palette drag
  const draggingId = ref<string | null>(null)      // canvas reorder drag

  function onPaletteDragStart(type: string) {
    draggingType.value = type
  }

  function onCanvasDrop(targetIndex: number) {
    const docStore = useDocumentStore()
    if (draggingType.value) {
      docStore.insertBlock(draggingType.value, targetIndex)
      draggingType.value = null
    }
    if (draggingId.value) {
      const fromIndex = docStore.doc.blocks.findIndex(b => b.id === draggingId.value)
      docStore.moveBlock(fromIndex, targetIndex)
      draggingId.value = null
    }
  }

  return { draggingType, draggingId, onPaletteDragStart, onCanvasDrop }
}
```

### `useUndoRedo.ts`

```ts
// Thin composable — delegates to historyStore, exposes keyboard shortcuts
export function useUndoRedo() {
  const history = useHistoryStore()

  useEventListener('keydown', (e: KeyboardEvent) => {
    if ((e.ctrlKey || e.metaKey) && e.key === 'z' && !e.shiftKey) {
      e.preventDefault()
      history.undo()
    }
    if ((e.ctrlKey || e.metaKey) && (e.key === 'y' || (e.key === 'z' && e.shiftKey))) {
      e.preventDefault()
      history.redo()
    }
  })

  return { undo: history.undo, redo: history.redo, canUndo: history.canUndo, canRedo: history.canRedo }
}
```

### `useExport.ts`

```ts
export function useExport() {
  const docStore = useDocumentStore()

  function exportHtml(): string {
    return renderToHtml(docStore.doc)    // see renderer/htmlRenderer.ts
  }

  function downloadHtml() {
    const html = exportHtml()
    const blob = new Blob([html], { type: 'text/html' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `${docStore.doc.meta.title || 'email'}.html`
    a.click()
    URL.revokeObjectURL(url)
  }

  function exportJson(): string {
    return JSON.stringify(docStore.doc, null, 2)
  }

  return { exportHtml, downloadHtml, exportJson }
}
```

---

## 7. Component breakdown

### `EmailCanvas.vue`

- Renders `doc.blocks` as a vertical list of `CanvasBlock` components
- Listens for drag-over and drop events between blocks (drop zones)
- Uses `v-for` with a drop zone `<div>` between each block
- Clicking outside a block calls `selectionStore.select(null)`

### `CanvasBlock.vue`

Props: `block: BlockNode`

- Wraps the block's registered canvas component
- Shows selection outline when `selectionStore.isSelected(block.id)`
- Shows a drag handle (PrimeVue `pi-bars`) and delete button on hover
- Emits `click` → `selectionStore.select(block.id)`

### `BlockPalette.vue`

- Reads `allBlocks` from the registry
- Renders `PaletteItem` for each block type
- Each item is `draggable="true"` and calls `onPaletteDragStart(type)`
- Group blocks into sections (Layout, Content, Media) using PrimeVue `Accordion`

### `PropertyPanel.vue`

- Reads `selectionStore.selectedId`
- Looks up the block in `documentStore`
- Dynamically renders the block's registered `propertiesComponent` using `<component :is="...">`
- If nothing is selected, shows document-level meta settings (email width, bg color, preview text)
- Uses PrimeVue `Drawer` (slide-in panel)

### `AppToolbar.vue`

- Undo / redo buttons (PrimeVue `Button` with `pi-undo` / `pi-redo`)
- Desktop / mobile preview toggle (PrimeVue `SelectButton`)
- Save JSON, Export HTML buttons
- Template title input (PrimeVue `InputText`)

---

## 8. Block plugin system

Each block is self-contained. Register all blocks in `main.ts` (or a `blocks/index.ts` bootstrap file).

### Example: registering the text block

```ts
// blocks/text/schema.ts
export const textDefaults = {
  content: '<p>Your text here</p>',
  fontSize: 16,
  color: '#333333',
  fontFamily: 'Arial, sans-serif',
  lineHeight: 1.6,
  textAlign: 'left',
  padding: { top: 8, bottom: 8, left: 24, right: 24 },
}
```

```ts
// blocks/index.ts
import { useBlockRegistry } from '@/composables/useBlockRegistry'
import TextBlock from './text/TextBlock.vue'
import TextProperties from './text/TextProperties.vue'
import { renderText } from './text/textRenderer'
import { textDefaults } from './text/schema'
// ... import other blocks

export function registerAllBlocks() {
  const { registerBlock } = useBlockRegistry()

  registerBlock({
    type: 'text',
    label: 'Text',
    icon: 'pi pi-align-left',
    defaultProps: textDefaults,
    canvasComponent: TextBlock,
    propertiesComponent: TextProperties,
    renderer: renderText,
  })

  // registerBlock({ type: 'image', ... })
  // registerBlock({ type: 'button', ... })
  // registerBlock({ type: 'divider', ... })
  // registerBlock({ type: 'spacer', ... })
  // registerBlock({ type: 'columns', ... })
}
```

```ts
// main.ts
import { registerAllBlocks } from '@/blocks'
registerAllBlocks()
```

---

## 9. HTML rendering pipeline

This is the hardest part. Email clients require table-based HTML with inline styles.

### `renderer/htmlRenderer.ts`

```ts
import type { EmailDocument, BlockNode } from '@/types'
import { useBlockRegistry } from '@/composables/useBlockRegistry'

export function renderToHtml(doc: EmailDocument): string {
  const { getDefinition } = useBlockRegistry()
  const blocksHtml = doc.blocks
    .map(block => getDefinition(block.type).renderer(block.props))
    .join('\n')

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta http-equiv="X-UA-Compatible" content="IE=edge">
  <title>${doc.meta.title}</title>
  <style>
    body { margin: 0; padding: 0; background-color: ${doc.meta.backgroundColor}; }
    img { border: 0; display: block; }
    a { color: inherit; }
  </style>
</head>
<body>
  <table width="100%" cellpadding="0" cellspacing="0" border="0"
    style="background-color: ${doc.meta.backgroundColor};">
    <tr><td align="center">
      <table width="${doc.meta.width}" cellpadding="0" cellspacing="0" border="0"
        style="width: ${doc.meta.width}px;">
        ${blocksHtml}
      </table>
    </td></tr>
  </table>
</body>
</html>`
}
```

### Example block renderer: `blocks/text/textRenderer.ts`

```ts
export function renderText(props: Record<string, unknown>): string {
  const p = props as typeof import('./schema').textDefaults
  const pad = p.padding
  return `
<tr>
  <td style="
    padding: ${pad.top}px ${pad.right}px ${pad.bottom}px ${pad.left}px;
    font-family: ${p.fontFamily};
    font-size: ${p.fontSize}px;
    color: ${p.color};
    line-height: ${p.lineHeight};
    text-align: ${p.textAlign};
  ">
    ${p.content}
  </td>
</tr>`
}
```

> **Tip:** Consider using **MJML** as an intermediate format. Each block renders to an MJML component string, then you compile the whole template with the MJML browser build. This handles cross-client quirks (especially Outlook) so you don't have to.

---

## 10. Implementation phases

### Phase 1 — Foundation (week 1–2)

- [ ] Set up Vue 3 + PrimeVue + Pinia project
- [ ] Define `EmailDocument` and `BlockNode` types
- [ ] Build `documentStore`, `selectionStore`, `historyStore`
- [ ] Scaffold block registry and `registerAllBlocks()`
- [ ] Basic 3-column layout: palette | canvas | properties

### Phase 2 — Canvas & drag-and-drop (week 2–3)

- [ ] `EmailCanvas.vue` with `CanvasBlock.vue` wrappers
- [ ] Drop zones between blocks (palette → canvas)
- [ ] Canvas block reordering (drag existing blocks)
- [ ] Selection highlight + delete block
- [ ] Undo / redo with keyboard shortcuts

### Phase 3 — Block library (week 3–5)

- [ ] Text block (with Tiptap or PrimeVue Editor for rich text)
- [ ] Image block (URL input + basic upload)
- [ ] Button block
- [ ] Divider block
- [ ] Spacer block
- [ ] 2-column layout block (with nested drop zones)

### Phase 4 — Property panel (week 4–5)

- [ ] Dynamic `PropertyPanel.vue` driven by selection
- [ ] Shared controls: `ColorPicker`, `SpacingControl`, `FontControl`
- [ ] Document-level meta editor (width, background, preview text)
- [ ] Mobile/desktop preview toggle

### Phase 5 — Export & output (week 5–6)

- [ ] `htmlRenderer.ts` — JSON → email-safe HTML
- [ ] HTML preview modal (rendered in `<iframe>`)
- [ ] Download as `.html`
- [ ] Export / import JSON document
- [ ] (Optional) MJML integration for better Outlook compatibility

### Phase 6 — Polish (week 6–7)

- [ ] PrimeVue theming to match your brand
- [ ] Responsive canvas preview (mobile width simulation)
- [ ] Template gallery / starter templates
- [ ] Autosave to `localStorage`
- [ ] Copy block, duplicate block actions

---

## 11. Tech decisions & libraries

| Need | Recommendation | Notes |
|---|---|---|
| UI components | PrimeVue 4 | Drawer, Accordion, SelectButton, ColorPicker |
| State | Pinia | One store per concern |
| Drag & drop | Native HTML5 DnD API | Sufficient for palette → canvas; use `Sortable.js` for smoother reordering |
| Rich text | Tiptap 2 | Headless, composable-friendly, works well with Vue 3 |
| Email HTML | Custom table renderer | Start here — add MJML later if Outlook compat is needed |
| MJML (optional) | `mjml-browser` | npm package, runs in browser, handles Outlook quirks |
| Unique IDs | `nanoid` | Lightweight, URL-safe |
| Utilities | `@vueuse/core` | `useEventListener`, `useLocalStorage`, `useDebounceFn` |
| Icons | PrimeIcons | Already bundled with PrimeVue |
