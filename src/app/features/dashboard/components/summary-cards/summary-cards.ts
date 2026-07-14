import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { Input } from '@angular/core';

import { SummaryCard } from '../../../../core/models/dashboard.model';

@Component({
  selector: 'app-summary-cards',
  standalone: true,
  imports: [
    CommonModule,
    MatIconModule
  ],
  templateUrl: './summary-cards.html',
  styleUrl: './summary-cards.scss'
})
export class SummaryCards {

    @Input({ required: true })
cards: SummaryCard[] = [];

}