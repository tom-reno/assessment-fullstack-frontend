import {Component, input, output, OutputEmitterRef} from '@angular/core';
import {
  MatCell,
  MatCellDef,
  MatColumnDef,
  MatHeaderCell,
  MatHeaderCellDef,
  MatHeaderRow,
  MatHeaderRowDef,
  MatRow,
  MatRowDef,
  MatTable,
  MatTableDataSource
} from '@angular/material/table';
import {NgClass, NgForOf, NgIf} from '@angular/common';
import {TableHeaderOptions} from "./table.options";
import {MatSort, MatSortHeader, Sort} from "@angular/material/sort";

@Component({
  selector: 'aff-table',
  imports: [MatTable, MatHeaderCellDef, MatHeaderCell, MatCellDef, MatCell, NgForOf, MatColumnDef, MatHeaderRowDef,
    MatHeaderRow, MatRow, MatRowDef, MatSort, MatSortHeader, NgClass, NgIf],
  templateUrl: './table.component.html',
  styleUrl: './table.component.scss'
})
export class TableComponent<T extends object> {

  id = input<string>();
  headerOptions = input.required<{ [key: string]: TableHeaderOptions }>();
  data = input<T[] | null>();
  noDataText = input<string>("No data found");

  rowClicked: OutputEmitterRef<T> = output<T>();
  tableSorted: OutputEmitterRef<Sort | null> = output<Sort>()

  dataSource: MatTableDataSource<T> = new MatTableDataSource<T>();

  readonly objectKeys = Object.keys;

  ngOnChanges() {
    this.dataSource.data = this.data() || [];
  }

  onRowClick(row: T) {
    this.rowClicked.emit(row);
  }

  onSortChange(sort: Sort) {
    if (!sort.direction) {
      this.tableSorted.emit(null);
    } else {
      this.tableSorted.emit(sort);
    }
  }

}
