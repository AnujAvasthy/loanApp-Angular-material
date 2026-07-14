import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-filter-bar',
  standalone: true,
  imports: [
    CommonModule,
    MatButtonModule,
    MatIconModule
  ],
  templateUrl: './filter-bar.html',
  styleUrl: './filter-bar.scss'
})
export class FilterBar {

  @Output()
  applyFilter = new EventEmitter<void>();

  @Output()
  openCalendar = new EventEmitter<void>();

  @Output()
  download = new EventEmitter<void>();

  onApplyFilter(): void {
    this.applyFilter.emit();
  }

  onCalendar(): void {
    this.openCalendar.emit();
  }

  onDownload(): void {
    this.download.emit();
  }

}