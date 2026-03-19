# Prompt: Build Email Template Builder

You are building an in-browser drag-and-drop email template builder using **Vue 3**, **PrimeVue 4**, **Pinia**, and **TypeScript**. The app lets users assemble email templates from blocks, edit properties, and export email-safe HTML (table-based, inline CSS).

## Reference Files

- `email_builder_plan.md` — Full architecture, document model, store code, composables, component specs, and HTML rendering pipeline. This is your primary reference. Follow it closely.
- `tasks.md` — Task breakdown with dependency graph. Complete tasks in order, respecting dependencies.

## Instructions

1. **Read `email_builder_plan.md` fully before writing any code.** It contains the exact interfaces, store implementations, composable signatures, component behavior, folder structure, and renderer code you should use.

2. **Read `tasks.md` and follow the task order.** Start with Task 1.1 and work through each phase. Tasks within a phase can be done in parallel if they have no dependencies on each other. Do not skip ahead to later phases.

3. **For each task:**
   - Create only the files specified in that task
   - Follow the folder structure from the plan exactly: `src/blocks/`, `src/components/`, `src/composables/`, `src/stores/`, `src/renderer/`, `src/types/`
   - Use the code samples in the plan as your starting point — adapt and complete them into working code
   - Use PrimeVue 4 components (Button, InputText, ColorPicker, Dialog, Accordion, SelectButton, Drawer, Toast) wherever the plan specifies
   - Use `nanoid` for IDs, `@vueuse/core` for utilities
   - Mark each task done before moving to the next

4. **Key architecture rules:**
   - The Pinia document store is the single source of truth. Canvas and HTML export both read from the same JSON tree.
   - Every mutation goes through the Command pattern via `historyStore.execute()` for undo/redo support.
   - Each block is a self-contained plugin: schema, canvas component, properties component, and HTML renderer.
   - The block registry is a module-level Map exposed via the `useBlockRegistry` composable.
   - HTML output must be email-safe: table-based layout, inline styles, no divs for structure.

5. **Tech stack (do not deviate):**
   - Vue 3 (Composition API + `<script setup>`)
   - PrimeVue 4 for all UI components
   - Pinia for state management
   - TypeScript throughout
   - Vite as build tool
   - `nanoid` for unique IDs
   - `@vueuse/core` for `useEventListener`, `useDebounceFn`, `useLocalStorage`
   - Native HTML5 Drag and Drop API (no external DnD library)

6. **Quality expectations:**
   - All files use TypeScript with proper types — no `any`
   - Components use `<script setup lang="ts">`
   - Props and emits are typed
   - The app must compile and run without errors after each phase is complete
   - Verify `npm run dev` works after completing each phase

Start now with Task 1.1: scaffold the Vue 3 project.
