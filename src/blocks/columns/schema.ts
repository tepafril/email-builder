export const columnsDefaults: Record<string, unknown> = {
  columns: [
    { width: 50, children: [] },
    { width: 50, children: [] },
  ],
  padding: { top: 8, bottom: 8, left: 0, right: 0 },
}

export interface ColumnDef {
  width: number
  children: { id: string; type: string; props: Record<string, unknown> }[]
}

export interface ColumnsProps {
  columns: ColumnDef[]
  padding: { top: number; bottom: number; left: number; right: number }
}
