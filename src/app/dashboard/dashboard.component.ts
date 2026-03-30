import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { TransactionService } from '../service/transaction.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss'
})
export class DashboardComponent {
  private transactionService = inject(TransactionService);
  transactionsCount = this.transactionService.transactionsCount
  lastTransactions = this.transactionService.lastFiveTransactionRecord
  balance = this.transactionService.balance

  resetTransaction() {
    this.transactionService.resetTransaction();
  }

  removeTransaction() {
    this.transactionService.removeTransaction();
  }

  addTransaction() {
    this.transactionService.addTransaction()
  }
}
