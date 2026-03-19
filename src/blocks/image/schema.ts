export const imageDefaults: Record<string, unknown> = {
  src: '',
  alt: 'Image',
  width: 600,
  align: 'center',
  href: '',
  padding: { top: 8, bottom: 8, left: 0, right: 0 },
}

export interface ImageProps {
  src: string
  alt: string
  width: number
  align: string
  href: string
  padding: { top: number; bottom: number; left: number; right: number }
}
