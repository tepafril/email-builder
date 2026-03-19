import type { DividerProps } from './schema'

export function renderDivider(props: Record<string, unknown>): string {
  const p = props as unknown as DividerProps
  const pad = p.padding
  return `
<tr>
  <td align="${p.align}" style="
    padding: ${pad.top}px ${pad.right}px ${pad.bottom}px ${pad.left}px;
  ">
    <table width="${p.width}%" cellpadding="0" cellspacing="0" border="0" ${p.align === 'center' ? 'align="center"' : p.align === 'right' ? 'align="right"' : ''}>
      <tr>
        <td style="border-top: ${p.thickness}px solid ${p.color}; font-size: 1px; line-height: 1px;">&nbsp;</td>
      </tr>
    </table>
  </td>
</tr>`
}
