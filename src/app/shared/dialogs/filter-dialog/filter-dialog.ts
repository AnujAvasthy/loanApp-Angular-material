import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { MatSelectModule } from '@angular/material/select';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';

export interface FilterDialogResult {
  status: string;
  loanType: string;
  fromDate: Date | null;
  toDate: Date | null;
}

@Component({
  selector: 'app-filter-dialog',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatDialogModule,
    MatButtonModule,
    MatSelectModule,
    MatFormFieldModule,
    MatInputModule,
    MatDatepickerModule,
    MatNativeDateModule
  ],
  templateUrl: './filter-dialog.html',
  styleUrl: './filter-dialog.scss'
})
export class FilterDialog {

  private dialogRef = inject(MatDialogRef<FilterDialog>);

  status = '';

  loanType = '';

  fromDate: Date | null = null;

  toDate: Date | null = null;

  // ✅ Active -> Approved
  statuses: string[] = [
    'Pending',
    'Approved',
    'Rejected',
    'Disbursed'
  ];

  // ✅ Vehicle Loan add kiya
  loanTypes: string[] = [
    'Personal Loan',
    'Business Loan',
    'Home Loan',
    'Gold Loan',
    'Vehicle Loan'
  ];

  apply(): void {

    this.dialogRef.close({
      status: this.status,
      loanType: this.loanType,
      fromDate: this.fromDate,
      toDate: this.toDate
    });

  }

  reset(): void {

    this.status = '';
    this.loanType = '';
    this.fromDate = null;
    this.toDate = null;

    // Dashboard ko reset data bhejo
    this.dialogRef.close({
      status: '',
      loanType: '',
      fromDate: null,
      toDate: null
    });

  }

  cancel(): void {

    this.dialogRef.close();

  }

}