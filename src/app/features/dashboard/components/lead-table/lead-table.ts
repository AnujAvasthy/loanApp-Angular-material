import {
  Component,
  Input
} from '@angular/core';

import {
  CommonModule,
  CurrencyPipe,
  DatePipe
} from '@angular/common';

import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

import { Lead } from '../../../../core/models/dashboard.model';

@Component({
  selector: 'app-lead-table',
  standalone: true,
  imports: [
    CommonModule,
    MatTableModule,
    MatButtonModule,
    MatIconModule,
    CurrencyPipe,
    DatePipe
  ],
  templateUrl: './lead-table.html',
  styleUrl: './lead-table.scss'
})
export class LeadTable {

  @Input({ required: true })
  data: Lead[] = [];

  displayedColumns = [
    'leadName',
    'leadId',
    'loanType',
    'loanAmount',
    'createdDate',
    'status',
    'action'
  ];

  // Pagination

  currentPage = 1;

  pageSize = 9;

  get totalRecords(): number {

    return this.data.length;

  }

  get totalPages(): number {

    return Math.ceil(this.totalRecords / this.pageSize);

  }

  get pages(): number[] {

    return Array.from(
      { length: this.totalPages },
      (_, i) => i + 1
    );

  }

  get pagedData(): Lead[] {

    const start = (this.currentPage - 1) * this.pageSize;

    return this.data.slice(
      start,
      start + this.pageSize
    );

  }

  changePage(page: number): void {

    if (page >= 1 && page <= this.totalPages) {

      this.currentPage = page;

    }

  }

  previous(): void {

    if (this.currentPage > 1) {

      this.currentPage--;

    }

  }

  next(): void {

    if (this.currentPage < this.totalPages) {

      this.currentPage++;

    }

  }

  view(row: Lead): void {

    console.log(row);

  }

}