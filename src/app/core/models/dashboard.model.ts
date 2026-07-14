export interface SummaryItem {

  label: string;

  count: number;

}

export interface SummaryCard {

  id: number;

  icon: string;

  watermark: string;

  background: string;

  activeIndex: number;

  items: SummaryItem[];

}

export interface Lead {

  id: number;

  leadName: string;

  leadId: string;

  loanType: string;

  loanAmount: number;

  createdDate: string;

  status: string;

  creditScore: number;

}