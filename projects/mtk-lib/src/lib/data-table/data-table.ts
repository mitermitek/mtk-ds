import { Component, input } from '@angular/core';
import type { DataTableColumn, DataTableRow } from './data-table.types';

@Component({
  selector: 'mtk-data-table',
  imports: [],
  templateUrl: './data-table.html',
  styleUrl: './data-table.css',
})
export class MtkDataTable {
  readonly columns = input.required<readonly DataTableColumn[]>();
  readonly rows = input.required<readonly DataTableRow[]>();
}
