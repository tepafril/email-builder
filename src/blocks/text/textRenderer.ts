import type { TextProps } from './schema'

export function renderText(props: Record<string, unknown>): string {
  const p = props as unknown as TextProps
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
