import type { ColumnsProps } from './schema'
import { useBlockRegistry } from '@/composables/useBlockRegistry'

export function renderColumns(props: Record<string, unknown>): string {
  const p = props as unknown as ColumnsProps
  const pad = p.padding
  const { getDefinition } = useBlockRegistry()

  const colsHtml = p.columns.map(col => {
    const childrenHtml = col.children
      .map(child => getDefinition(child.type).renderer(child.props))
      .join('\n')

    return `
      <td width="${col.width}%" valign="top" style="vertical-align: top;">
        <table width="100%" cellpadding="0" cellspacing="0" border="0">
          ${childrenHtml}
        </table>
      </td>`
  }).join('\n')

  return `
<tr>
  <td style="padding: ${pad.top}px ${pad.right}px ${pad.bottom}px ${pad.left}px;">
    <table width="100%" cellpadding="0" cellspacing="0" border="0">
      <tr>
        ${colsHtml}
      </tr>
    </table>
  </td>
</tr>`
}
