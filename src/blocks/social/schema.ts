export interface SocialLink {
  platform: string
  url: string
  iconUrl: string
}

export const socialDefaults: Record<string, unknown> = {
  links: [
    { platform: 'Facebook', url: 'https://facebook.com', iconUrl: 'https://cdn-icons-png.flaticon.com/512/733/733547.png' },
    { platform: 'Twitter', url: 'https://twitter.com', iconUrl: 'https://cdn-icons-png.flaticon.com/512/733/733579.png' },
    { platform: 'Instagram', url: 'https://instagram.com', iconUrl: 'https://cdn-icons-png.flaticon.com/512/733/733558.png' },
  ],
  iconSize: 32,
  align: 'center',
  spacing: 8,
  padding: { top: 16, bottom: 16, left: 24, right: 24 },
}

export interface SocialProps {
  links: SocialLink[]
  iconSize: number
  align: string
  spacing: number
  padding: { top: number; bottom: number; left: number; right: number }
}
