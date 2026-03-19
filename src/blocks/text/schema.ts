export const textDefaults: Record<string, unknown> = {
  content: '<p>Your text here</p>',
  fontSize: 16,
  color: '#333333',
  fontFamily: 'Arial, sans-serif',
  lineHeight: 1.6,
  textAlign: 'left',
  padding: { top: 8, bottom: 8, left: 24, right: 24 },
}

export interface TextProps {
  content: string
  fontSize: number
  color: string
  fontFamily: string
  lineHeight: number
  textAlign: string
  padding: { top: number; bottom: number; left: number; right: number }
}
