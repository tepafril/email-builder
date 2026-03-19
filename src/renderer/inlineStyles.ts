import type { Padding } from '@/types'

export function paddingStyle(padding: Padding): string {
  return `padding: ${padding.top}px ${padding.right}px ${padding.bottom}px ${padding.left}px`
}

export function fontStyle(props: {
  fontFamily?: string
  fontSize?: number
  color?: string
  lineHeight?: number
}): string {
  const parts: string[] = []
  if (props.fontFamily) parts.push(`font-family: ${props.fontFamily}`)
  if (props.fontSize) parts.push(`font-size: ${props.fontSize}px`)
  if (props.color) parts.push(`color: ${props.color}`)
  if (props.lineHeight) parts.push(`line-height: ${props.lineHeight}`)
  return parts.join('; ')
}
