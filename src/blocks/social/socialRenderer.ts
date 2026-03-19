import type { SocialProps } from './schema'

export function renderSocial(props: Record<string, unknown>): string {
  const p = props as unknown as SocialProps
  const pad = p.padding

  const iconsHtml = p.links.map((link, i) => {
    const marginRight = i < p.links.length - 1 ? p.spacing : 0
    return `
      <td style="padding-right: ${marginRight}px;">
        <a href="${link.url}" target="_blank">
          <img src="${link.iconUrl}" alt="${link.platform}" width="${p.iconSize}" height="${p.iconSize}" style="display: block; border: 0; border-radius: 4px;" />
        </a>
      </td>`
  }).join('\n')

  return `
<tr>
  <td align="${p.align}" style="
    padding: ${pad.top}px ${pad.right}px ${pad.bottom}px ${pad.left}px;
  ">
    <table cellpadding="0" cellspacing="0" border="0" ${p.align === 'center' ? 'align="center"' : p.align === 'right' ? 'align="right"' : ''}>
      <tr>
        ${iconsHtml}
      </tr>
    </table>
  </td>
</tr>`
}
