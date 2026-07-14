import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';

import { SummaryCard, Lead } from '../models/dashboard.model';

@Injectable({
  providedIn: 'root'
})
export class DashboardService {

  private http = inject(HttpClient);

  getSummary() {
    return this.http.get<SummaryCard[]>(
      'http://localhost:3000/summary'
    );
  }

  getLeads() {
    return this.http.get<Lead[]>(
      'http://localhost:3000/leads'
    );
  }

}