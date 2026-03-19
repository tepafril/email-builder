export const dividerDefaults: Record<string, unknown> = {
  color: '#e2e8f0',
  thickness: 1,
  width: 100,
  align: 'center',
  padding: { top: 16, bottom: 16, left: 24, right: 24 },
}

export interface DividerProps {
  color: string
  thickness: number
  width: number
  align: string
  padding: { top: number; bottom: number; left: number; right: number }
}
