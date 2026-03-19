import type { EmailDocument } from '@/types'
import { useBlockRegistry } from '@/composables/useBlockRegistry'

export function renderToHtml(doc: EmailDocument): string {
  const { getDefinition } = useBlockRegistry()
  const blocksHtml = doc.blocks
    .map(block => getDefinition(block.type).renderer(block.props))
    .join('\n')

  return `<!DOCTYPE html>
<html lang="en" xmlns="http://www.w3.org/1999/xhtml">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta http-equiv="X-UA-Compatible" content="IE=edge">
  <title>${escapeHtml(doc.meta.title)}</title>
  ${doc.meta.previewText ? `<span style="display:none;font-size:1px;color:#ffffff;line-height:1px;max-height:0px;max-width:0px;opacity:0;overflow:hidden;">${escapeHtml(doc.meta.previewText)}</span>` : ''}
  <style>
    body { margin: 0; padding: 0; background-color: ${doc.meta.backgroundColor}; -webkit-text-size-adjust: 100%; -ms-text-size-adjust: 100%; }
    table { border-collapse: collapse; mso-table-lspace: 0pt; mso-table-rspace: 0pt; }
    img { border: 0; display: block; outline: none; text-decoration: none; -ms-interpolation-mode: bicubic; }
    a { color: inherit; text-decoration: none; }
  </style>
</head>
<body style="margin: 0; padding: 0; background-color: ${doc.meta.backgroundColor};">
  <table width="100%" cellpadding="0" cellspacing="0" border="0" role="presentation"
    style="background-color: ${doc.meta.backgroundColor};">
    <tr>
      <td align="center" style="padding: 0;">
        <table width="${doc.meta.width}" cellpadding="0" cellspacing="0" border="0" role="presentation"
          style="width: ${doc.meta.width}px; background-color: #ffffff;">
          ${blocksHtml}
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`
}

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
}
