import { Component, inject, signal } from '@angular/core';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';

import { SummaryCards } from '../../components/summary-cards/summary-cards';
import { FilterBar } from '../../components/filter-bar/filter-bar';
import { LeadTable } from '../../components/lead-table/lead-table';

import { DashboardService } from '../../../../core/services/dashboard';
import {
  FilterDialog,
  FilterDialogResult
} from '../../../../shared/dialogs/filter-dialog/filter-dialog';

import {
  SummaryCard,
  Lead
} from '../../../../core/models/dashboard.model';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [
    SummaryCards,
    FilterBar,
    LeadTable,
    MatDialogModule
  ],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss'
})
export class Dashboard {

  private dashboardService = inject(DashboardService);

  private dialog = inject(MatDialog);

  summaryCards = signal<SummaryCard[]>([]);

  // Original API Data
  allLeads = signal<Lead[]>([]);

  // Table Data
  leads = signal<Lead[]>([]);

  loading = signal(false);

  constructor() {
    this.loadDashboard();
  }

  loadDashboard(): void {

    this.loading.set(true);

    this.dashboardService.getSummary().subscribe({
      next: (response) => {
        this.summaryCards.set(response);
      },
      error: (error) => {
        console.error(error);
      }
    });

    this.dashboardService.getLeads().subscribe({
      next: (response) => {

        this.allLeads.set(response);

        this.leads.set(response);

        this.loading.set(false);

      },
      error: (error) => {

        console.error(error);

        this.loading.set(false);

      }
    });

  }

  onApplyFilter(): void {

    const dialogRef = this.dialog.open(FilterDialog, {
      width: '550px',
      disableClose: true
    });

    dialogRef.afterClosed().subscribe((result: FilterDialogResult | undefined) => {

      if (!result) {
        return;
      }

      let filtered = [...this.allLeads()];

      // Status Filter
      if (result.status) {
        filtered = filtered.filter(item => item.status === result.status);
      }

      // Loan Type Filter
      if (result.loanType) {
        filtered = filtered.filter(item => item.loanType === result.loanType);
      }

      // From Date Filter
      if (result.fromDate) {

        const from = new Date(result.fromDate);

        filtered = filtered.filter(item => {

          const created = new Date(item.createdDate);

          return created >= from;

        });

      }

      // To Date Filter
      if (result.toDate) {

        const to = new Date(result.toDate);

        filtered = filtered.filter(item => {

          const created = new Date(item.createdDate);

          return created <= to;

        });

      }

      this.leads.set(filtered);

    });

  }

  onCalendar(): void {

    console.log('Calendar Click');

  }

  onDownload(): void {

    console.log('Download Click');

  }

  resetFilters(): void {

    this.leads.set(this.allLeads());

  }

}