import { useDocumentStore } from '@/stores/documentStore'
import { renderToHtml } from '@/renderer/htmlRenderer'

export function useExport() {
  const docStore = useDocumentStore()

  function exportHtml(): string {
    return renderToHtml(docStore.doc)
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

  function downloadJson() {
    const json = exportJson()
    const blob = new Blob([json], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `${docStore.doc.meta.title || 'email'}.json`
    a.click()
    URL.revokeObjectURL(url)
  }

  return { exportHtml, downloadHtml, exportJson, downloadJson }
}
