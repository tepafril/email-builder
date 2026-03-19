# Email Template Builder — AI Agent Tasks

Each task is self-contained with clear inputs, outputs, and acceptance criteria.

---

## Phase 1 — Project Setup & Foundation

### Task 1.1: Scaffold Vue 3 Project

- Initialize a Vue 3 project with Vite + TypeScript
- Install dependencies: `pinia`, `primevue@4`, `primeicons`, `nanoid`, `@vueuse/core`
- Configure PrimeVue plugin in `main.ts` with a default theme
- Configure path alias `@/` → `src/`
- Verify the app runs with `npm run dev`

**Output:** A working Vue 3 + PrimeVue skeleton app that renders a "Hello World" page.

---

### Task 1.2: Define TypeScript Types

- Create `src/types/index.ts`
- Define `BlockNode` interface (`id`, `type`, `props`, optional `children`)
- Define `EmailDocument` interface (`version`, `meta`, `blocks`)
- Define `Command` interface (`execute()`, `undo()`, `description`)
- Define `Padding` type (`top`, `bottom`, `left`, `right` — all numbers)

**Output:** `src/types/index.ts` with all exported interfaces.

---

### Task 1.3: Create the History Store

- Create `src/stores/historyStore.ts`
- Implement `execute(cmd)`, `undo()`, `redo()` using the Command pattern
- Expose `canUndo` and `canRedo` computed refs
- `execute()` clears the redo stack

**Output:** A working Pinia store with undo/redo logic. No dependencies on other stores.

---

### Task 1.4: Create the Selection Store

- Create `src/stores/selectionStore.ts`
- State: `selectedId: string | null`
- Actions: `select(id)`, computed `isSelected(id)`

**Output:** A minimal Pinia store for tracking the selected block.

---

### Task 1.5: Create the UI Store

- Create `src/stores/uiStore.ts`
- State: `previewMode` (`'desktop' | 'mobile'`), `panelOpen` (boolean)
- Action: `togglePreview()`

**Output:** A Pinia store for UI state.

---

### Task 1.6: Create the Block Registry Composable

- Create `src/composables/useBlockRegistry.ts`
- Define `BlockDefinition` interface (`type`, `label`, `icon`, `defaultProps`, `canvasComponent`, `propertiesComponent`, `renderer`)
- Implement `registerBlock(def)`, `getDefinition(type)`, `getDefaults(type)`
- Expose `allBlocks` computed (array of all registered definitions)
- Use a module-level `Map` for the registry

**Output:** A composable that block plugins will use to register themselves.

---

### Task 1.7: Create the Document Store

- Create `src/stores/documentStore.ts`
- State: `doc` ref holding an `EmailDocument` with sensible defaults
- Actions: `insertBlock(type, atIndex)`, `moveBlock(from, to)`, `updateBlockProps(id, patch)`, `removeBlock(id)`, `updateMeta(patch)`, `loadDocument(doc)`
- Each mutation wraps itself in a `Command` and delegates to `historyStore.execute()`
- `insertBlock` reads default props from the block registry

**Output:** The core document store, integrated with history and block registry.

---

### Task 1.8: Create the App Shell Layout

- Create a 3-column layout in `App.vue`: left sidebar (palette), center (canvas), right sidebar (properties)
- Use CSS Grid or Flexbox
- Left sidebar: ~250px fixed width
- Right sidebar: ~300px fixed width, collapsible via `uiStore.panelOpen`
- Center: fills remaining space, scrollable
- Apply a basic PrimeVue theme and set background colors so the three zones are visually distinct

**Output:** `App.vue` rendering three placeholder panels with correct layout.

---

## Phase 2 — Canvas & Drag-and-Drop

### Task 2.1: Create the CanvasPlaceholder Component

- Create `src/components/canvas/CanvasPlaceholder.vue`
- Shows an empty state message: "Drag a block here to get started"
- Centered text with a dashed border or subtle icon
- Displayed when `documentStore.doc.blocks` is empty

**Output:** A simple placeholder component.

---

### Task 2.2: Create the CanvasBlock Wrapper Component

- Create `src/components/canvas/CanvasBlock.vue`
- Props: `block: BlockNode`
- Looks up the block's `canvasComponent` from the registry and renders it via `<component :is="...">`
- On click: calls `selectionStore.select(block.id)`
- Shows a blue outline when selected (`selectionStore.isSelected(block.id)`)
- On hover: shows a drag handle icon (`pi-bars`) and a delete button (`pi-trash`)
- Delete button calls `documentStore.removeBlock(block.id)`
- The wrapper div has `draggable="true"` for reordering

**Output:** A reusable wrapper that decorates any block with selection + controls.

---

### Task 2.3: Create the EmailCanvas Component

- Create `src/components/canvas/EmailCanvas.vue`
- Renders `doc.blocks` using `v-for` with `CanvasBlock` for each block
- Between each block (and at top/bottom), render a drop zone `<div>`
- Drop zones highlight on drag-over
- When `doc.blocks` is empty, show `CanvasPlaceholder`
- Clicking on the canvas background (not a block) calls `selectionStore.select(null)`
- Style the canvas to look like an email body (white card, centered, `doc.meta.width` px wide)

**Output:** The main canvas component with drop zones and block rendering.

---

### Task 2.4: Create the Drag-and-Drop Composable

- Create `src/composables/useDragDrop.ts`
- Track `draggingType` (from palette) and `draggingId` (reorder on canvas)
- `onPaletteDragStart(type)` — sets `draggingType`
- `onCanvasDragStart(id)` — sets `draggingId`
- `onCanvasDrop(targetIndex)` — calls `insertBlock` or `moveBlock` depending on which ref is set, then resets both
- `onDragEnd()` — resets both refs

**Output:** A composable that handles both palette-to-canvas and canvas-reorder drag flows.

---

### Task 2.5: Create the Undo/Redo Composable & Keyboard Shortcuts

- Create `src/composables/useUndoRedo.ts`
- Listen for `Ctrl+Z` / `Cmd+Z` → `history.undo()`
- Listen for `Ctrl+Y` / `Cmd+Shift+Z` → `history.redo()`
- Use `@vueuse/core` `useEventListener`
- Initialize this composable in `App.vue`

**Output:** Global undo/redo keyboard shortcut support.

---

## Phase 3 — Block Library

### Task 3.1: Create the Text Block

- Create `src/blocks/text/schema.ts` — default props: `content`, `fontSize`, `color`, `fontFamily`, `lineHeight`, `textAlign`, `padding`
- Create `src/blocks/text/TextBlock.vue` — canvas renderer, displays the HTML content with applied styles
- Create `src/blocks/text/TextProperties.vue` — property panel with inputs for font size, color (PrimeVue ColorPicker), font family select, line height, text align (SelectButton), padding (4 number inputs)
- Create `src/blocks/text/textRenderer.ts` — returns an HTML `<tr><td>` string with inline styles
- Register in `src/blocks/index.ts`

**Output:** A fully functional text block (canvas + properties + email HTML renderer).

---

### Task 3.2: Create the Image Block

- Create `src/blocks/image/schema.ts` — default props: `src`, `alt`, `width`, `align`, `href` (optional link), `padding`
- Create `src/blocks/image/ImageBlock.vue` — canvas renderer, shows the image or a placeholder if no src
- Create `src/blocks/image/ImageProperties.vue` — inputs for src URL (InputText), alt text, width (slider or number), alignment (SelectButton: left/center/right), optional link URL, padding
- Create `src/blocks/image/imageRenderer.ts` — returns `<tr><td align="..."><img ...></td></tr>` with inline styles; if `href` is set, wrap img in `<a>`
- Register in `src/blocks/index.ts`

**Output:** A fully functional image block.

---

### Task 3.3: Create the Button Block

- Create `src/blocks/button/schema.ts` — default props: `label`, `href`, `backgroundColor`, `textColor`, `borderRadius`, `fontSize`, `fontFamily`, `padding`, `align`
- Create `src/blocks/button/ButtonBlock.vue` — canvas renderer, shows a styled button preview
- Create `src/blocks/button/ButtonProperties.vue` — inputs for label, href, bg color, text color, border radius, font size, alignment, padding
- Create `src/blocks/button/buttonRenderer.ts` — returns bulletproof button HTML using the table+VML approach for Outlook compatibility
- Register in `src/blocks/index.ts`

**Output:** A fully functional button block with email-safe HTML output.

---

### Task 3.4: Create the Divider Block

- Create `src/blocks/divider/schema.ts` — default props: `color`, `thickness`, `width` (percentage), `align`, `padding`
- Create `src/blocks/divider/DividerBlock.vue` — canvas renderer, shows an `<hr>`-like element
- Create `src/blocks/divider/DividerProperties.vue` — inputs for color, thickness, width %, alignment, padding
- Create `src/blocks/divider/dividerRenderer.ts` — returns `<tr><td><table>` with a border-based divider
- Register in `src/blocks/index.ts`

**Output:** A fully functional divider block.

---

### Task 3.5: Create the Spacer Block

- Create `src/blocks/spacer/schema.ts` — default props: `height`
- Create `src/blocks/spacer/SpacerBlock.vue` — canvas renderer, shows a visual spacer with the height displayed
- Create `src/blocks/spacer/SpacerProperties.vue` — height number input or slider
- Create `src/blocks/spacer/spacerRenderer.ts` — returns `<tr><td height="..." style="..."></td></tr>`
- Register in `src/blocks/index.ts`

**Output:** A fully functional spacer block.

---

### Task 3.6: Create the Columns (2-Column Layout) Block

- Create `src/blocks/columns/schema.ts` — default props: `columns` (array of 2 objects, each with `width` percentage and `children: BlockNode[]`), `padding`
- Create `src/blocks/columns/ColumnsBlock.vue` — canvas renderer, renders two side-by-side columns; each column is a nested drop zone that accepts child blocks
- Create `src/blocks/columns/ColumnsProperties.vue` — column width ratio control (50/50, 33/67, 67/33), padding
- Create `src/blocks/columns/columnsRenderer.ts` — returns nested table HTML with two `<td>` cells; recursively renders child blocks
- Register in `src/blocks/index.ts`

**Output:** A 2-column layout block with nested block support.

---

### Task 3.7: Create the Social Links Block

- Create `src/blocks/social/schema.ts` — default props: `links` (array of `{ platform, url, iconUrl }`), `iconSize`, `align`, `spacing`, `padding`
- Create `src/blocks/social/SocialBlock.vue` — canvas renderer, shows a row of social icons
- Create `src/blocks/social/SocialProperties.vue` — editable list of social links (add/remove), icon size, alignment, spacing
- Create `src/blocks/social/socialRenderer.ts` — returns a row of linked images in a table cell
- Register in `src/blocks/index.ts`

**Output:** A fully functional social links block.

---

### Task 3.8: Create the Block Registration Bootstrap

- Create `src/blocks/index.ts` with `registerAllBlocks()` function
- Import and register all block types (text, image, button, divider, spacer, columns, social)
- Call `registerAllBlocks()` in `main.ts` after Pinia is initialized

**Output:** All blocks registered and available in the app.

---

## Phase 4 — Palette & Property Panel

### Task 4.1: Create the PaletteItem Component

- Create `src/components/palette/PaletteItem.vue`
- Props: `blockDef: BlockDefinition`
- Renders the block's icon and label
- `draggable="true"`, on dragstart calls `useDragDrop().onPaletteDragStart(blockDef.type)`
- Styled as a card/tile with hover effect

**Output:** A draggable palette item component.

---

### Task 4.2: Create the BlockPalette Component

- Create `src/components/palette/BlockPalette.vue`
- Reads `allBlocks` from the block registry
- Groups blocks into categories using PrimeVue `Accordion`:
  - **Content**: Text, Button
  - **Media**: Image, Social
  - **Layout**: Columns, Divider, Spacer
- Renders `PaletteItem` for each block in each group

**Output:** A complete sidebar palette with categorized, draggable blocks.

---

### Task 4.3: Create Shared Property Controls

- Create `src/components/properties/shared/ColorPicker.vue` — wraps PrimeVue ColorPicker with a label and v-model
- Create `src/components/properties/shared/SpacingControl.vue` — 4 number inputs (top, right, bottom, left) with a padding object v-model
- Create `src/components/properties/shared/FontControl.vue` — font family dropdown, font size input
- Create `src/components/properties/shared/LinkControl.vue` — URL input with validation hint

**Output:** Reusable property controls used across all block property panels.

---

### Task 4.4: Create the PropertyPanel Component

- Create `src/components/properties/PropertyPanel.vue`
- Reads `selectionStore.selectedId`
- If a block is selected: find it in `documentStore.doc.blocks`, look up its `propertiesComponent` from the registry, render it with `<component :is="..." :block="block" @update="updateBlockProps">`
- If nothing is selected: show a document-level meta editor (title input, email width, background color, preview text)
- Wrap in a PrimeVue `Drawer` or a fixed sidebar panel
- Show the block type name as a header when a block is selected

**Output:** A dynamic property panel that switches between block editing and document settings.

---

## Phase 5 — Toolbar

### Task 5.1: Create the AppToolbar Component

- Create `src/components/toolbar/AppToolbar.vue`
- Template title: editable `InputText` bound to `doc.meta.title`
- Undo button: `pi-undo`, disabled when `!canUndo`, calls `history.undo()`
- Redo button: `pi-redo`, disabled when `!canRedo`, calls `history.redo()`
- Desktop/mobile toggle: PrimeVue `SelectButton` with `desktop` / `mobile` options, bound to `uiStore.previewMode`
- Export HTML button: calls `useExport().downloadHtml()`
- Save JSON button: calls `useExport().exportJson()` and triggers a download

**Output:** A top toolbar with all primary actions.

---

## Phase 6 — HTML Rendering & Export

### Task 6.1: Create the HTML Renderer

- Create `src/renderer/htmlRenderer.ts`
- Implement `renderToHtml(doc: EmailDocument): string`
- Generates a full HTML document with `<!DOCTYPE>`, `<html>`, `<head>` (with reset styles), `<body>`
- Outer table: 100% width, background color from meta
- Inner table: fixed width from meta, centered
- Iterates `doc.blocks`, calls each block's registered `renderer(props)` function
- Concatenates all block HTML inside the inner table

**Output:** A function that converts the JSON document to a complete email-safe HTML string.

---

### Task 6.2: Create the Inline Styles Utility

- Create `src/renderer/inlineStyles.ts`
- Utility function `paddingStyle(padding: Padding): string` — returns `padding: Xpx Xpx Xpx Xpx`
- Utility function `fontStyle(props): string` — returns font-family, font-size, color, line-height as inline style string
- Used by individual block renderers to keep them DRY

**Output:** Shared style utilities for block renderers.

---

### Task 6.3: Create the Export Composable

- Create `src/composables/useExport.ts`
- `exportHtml()` — calls `renderToHtml(doc)` and returns the HTML string
- `downloadHtml()` — creates a Blob, generates an object URL, triggers a download as `.html`
- `exportJson()` — returns `JSON.stringify(doc, null, 2)`
- `downloadJson()` — same download pattern but as `.json`

**Output:** A composable for exporting the document in HTML and JSON formats.

---

### Task 6.4: Create the HTML Preview Modal

- Create `src/components/preview/HtmlPreviewModal.vue`
- Uses PrimeVue `Dialog` (full-screen or large)
- Renders the exported HTML inside a sandboxed `<iframe>` using `srcdoc`
- Toggle between desktop (600px) and mobile (320px) iframe widths
- A "Copy HTML" button that copies the HTML string to clipboard
- A "Download" button that triggers `downloadHtml()`

**Output:** A preview modal that shows the final email HTML in an iframe.

---

## Phase 7 — Polish & UX

### Task 7.1: Implement Responsive Canvas Preview

- Create `src/composables/useResponsivePreview.ts`
- When `uiStore.previewMode` is `'mobile'`, scale the canvas to 320px width with a CSS transform
- When `'desktop'`, use `doc.meta.width` (default 600px)
- Apply the scaling in `EmailCanvas.vue`

**Output:** The canvas visually switches between desktop and mobile widths.

---

### Task 7.2: Implement Autosave to localStorage

- In `documentStore.ts`, watch `doc` deeply and debounce-save to `localStorage` (key: `email-builder-doc`)
- On app init, check `localStorage` for a saved document and `loadDocument()` if found
- Use `@vueuse/core` `useDebounceFn` for the debounce
- Add a "New Document" action in the toolbar that clears localStorage and resets to defaults

**Output:** The document persists across page reloads.

---

### Task 7.3: Implement Duplicate Block Action

- Add a `duplicateBlock(id: string)` action in `documentStore`
- Deep-clone the block, assign a new `nanoid()`, insert it right after the original
- Wrap in a Command for undo/redo support
- Add a duplicate button (`pi-copy`) to the `CanvasBlock` hover controls

**Output:** Users can duplicate blocks with one click, and it's undoable.

---

### Task 7.4: Implement Template Gallery / Starter Templates

- Create `src/data/starterTemplates.ts` with 2–3 pre-built `EmailDocument` objects (e.g., "Welcome Email", "Newsletter", "Promotion")
- Create `src/components/toolbar/TemplateGallery.vue` — a PrimeVue Dialog with cards for each template
- Clicking a template calls `documentStore.loadDocument(template)`
- Add a "Templates" button in the toolbar that opens the gallery

**Output:** Users can start from a pre-designed template.

---

### Task 7.5: Import JSON Document

- Add an "Import JSON" button in the toolbar
- Opens a file picker (`<input type="file" accept=".json">`)
- Reads the file, parses JSON, validates it has the correct `EmailDocument` shape
- Calls `documentStore.loadDocument(parsed)`
- Show an error toast (PrimeVue `Toast`) if the JSON is invalid

**Output:** Users can import previously exported JSON documents.

---

### Task 7.6: PrimeVue Theme Customization

- Configure PrimeVue's theming system to set a custom primary color and overall look
- Ensure consistent styling across all PrimeVue components used (Button, InputText, ColorPicker, Dialog, Accordion, SelectButton, Drawer)
- Style the app shell (toolbar, sidebars, canvas area) to feel cohesive

**Output:** A polished, branded look for the entire application.

---

## Task Dependency Graph

```
1.1 → 1.2 → 1.3, 1.4, 1.5, 1.6 → 1.7 → 1.8
                                         ↓
                               2.1, 2.2, 2.3, 2.4, 2.5
                                         ↓
                         3.1–3.7 (parallel) → 3.8
                                         ↓
                              4.1, 4.2, 4.3 → 4.4
                                         ↓
                                        5.1
                                         ↓
                               6.1, 6.2 → 6.3 → 6.4
                                         ↓
                              7.1–7.6 (parallel)
```

Tasks within the same phase can often be worked on in parallel. Tasks in later phases depend on earlier phases being complete.
