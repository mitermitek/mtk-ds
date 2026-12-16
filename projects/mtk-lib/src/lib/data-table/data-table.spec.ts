import { Component } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MtkDataTable } from './data-table';
import { DataTableColumn } from './data-table.types';

@Component({
  imports: [MtkDataTable],
  template: `<mtk-data-table [columns]="columns" [rows]="rows" />`,
})
class TestHost {
  readonly columns: readonly DataTableColumn[] = [
    { key: 'name', label: 'Name' },
    { key: 'count', label: 'Count' },
  ];
  readonly rows = [
    { name: 'Reports', count: 3 },
    { name: 'Invoices', count: 7 },
  ];
}

describe('MtkDataTable', () => {
  let fixture: ComponentFixture<TestHost>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TestHost],
    }).compileComponents();

    fixture = TestBed.createComponent(TestHost);
    await fixture.whenStable();
  });

  it('renders column labels and row values in a semantic table', () => {
    const table = fixture.nativeElement.querySelector('table');

    expect(table).not.toBeNull();
    expect(Array.from(table.querySelectorAll('th'), (cell: HTMLTableCellElement) => cell.textContent?.trim()))
      .toEqual(['Name', 'Count']);
    expect(Array.from(table.querySelectorAll('tbody tr'), (row: HTMLTableRowElement) =>
      Array.from(row.cells, (cell) => cell.textContent?.trim()),
    )).toEqual([
      ['Reports', '3'],
      ['Invoices', '7'],
    ]);
  });
});
