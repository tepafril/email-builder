import type { SpacerProps } from './schema'

export function renderSpacer(props: Record<string, unknown>): string {
  const p = props as unknown as SpacerProps
  return `
<tr>
  <td height="${p.height}" style="font-size: ${p.height}px; line-height: ${p.height}px;">&nbsp;</td>
</tr>`
}
