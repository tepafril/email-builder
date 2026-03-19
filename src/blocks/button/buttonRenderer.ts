import type { ButtonProps } from './schema'

export function renderButton(props: Record<string, unknown>): string {
  const p = props as unknown as ButtonProps
  const pad = p.padding
  return `
<tr>
  <td align="${p.align}" style="
    padding: ${pad.top}px ${pad.right}px ${pad.bottom}px ${pad.left}px;
  ">
    <table cellpadding="0" cellspacing="0" border="0" style="border-collapse: separate;">
      <tr>
        <td align="center" style="
          background-color: ${p.backgroundColor};
          border-radius: ${p.borderRadius}px;
          padding: 12px 32px;
          font-family: ${p.fontFamily};
          font-size: ${p.fontSize}px;
        ">
          <a href="${p.href}" target="_blank" style="
            color: ${p.textColor};
            text-decoration: none;
            font-weight: 600;
            display: inline-block;
          ">${p.label}</a>
        </td>
      </tr>
    </table>
  </td>
</tr>`
}
