import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

type Status = 'PENDING' | 'APPROVED' | 'REJECTED';

@Component({
  selector: 'app-status-board',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './status-board.component.html',
  styleUrls: ['./status-board.component.scss']
})
export class StatusBoardComponent {

  items: { name: string; status: Status }[] = [
    { name: 'Lab Report', status: 'PENDING' },
    { name: 'Billing Payment', status: 'APPROVED' },
    { name: 'Insurance Claim', status: 'REJECTED' },
    { name: 'Doctor Approval', status: 'PENDING' }
  ];

  getStatusClass(status: Status) {
    return {
      pending: status === 'PENDING',
      approved: status === 'APPROVED',
      rejected: status === 'REJECTED'
    };
  }
}
