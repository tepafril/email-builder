export const buttonDefaults: Record<string, unknown> = {
  label: 'Click me',
  href: 'https://example.com',
  backgroundColor: '#4F46E5',
  textColor: '#ffffff',
  borderRadius: 6,
  fontSize: 16,
  fontFamily: 'Arial, sans-serif',
  padding: { top: 16, bottom: 16, left: 0, right: 0 },
  align: 'center',
}

export interface ButtonProps {
  label: string
  href: string
  backgroundColor: string
  textColor: string
  borderRadius: number
  fontSize: number
  fontFamily: string
  padding: { top: number; bottom: number; left: number; right: number }
  align: string
}
