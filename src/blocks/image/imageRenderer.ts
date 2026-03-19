import type { ImageProps } from './schema'

export function renderImage(props: Record<string, unknown>): string {
  const p = props as unknown as ImageProps
  const pad = p.padding
  const imgTag = `<img src="${p.src}" alt="${p.alt}" width="${p.width}" style="display: block; max-width: 100%; height: auto;" />`
  const content = p.href ? `<a href="${p.href}" target="_blank">${imgTag}</a>` : imgTag

  return `
<tr>
  <td align="${p.align}" style="
    padding: ${pad.top}px ${pad.right}px ${pad.bottom}px ${pad.left}px;
  ">
    ${content}
  </td>
</tr>`
}
