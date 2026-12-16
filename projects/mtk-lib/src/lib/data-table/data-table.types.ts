export type DataTableCellValue = string | number | boolean | null | undefined;

export interface DataTableColumn {
  readonly key: string;
  readonly label: string;
}

export type DataTableRow = Readonly<Record<string, DataTableCellValue>>;
