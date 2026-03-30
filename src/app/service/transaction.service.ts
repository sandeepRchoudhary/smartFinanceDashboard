import { computed, effect, Injectable, Signal, signal, WritableSignal } from "@angular/core";
import { Action } from "../models/transactions.models";

@Injectable({
    providedIn: 'root'
})
export class TransactionService {
    readonly TRANSACTION_VALUE = 100;
    lastFiveTransactionRecord: WritableSignal<Action[]> = signal([]);
    balance = computed(() => this.transactionsCount() * this.TRANSACTION_VALUE);
    private _transactionsCount = signal<number>(0);
    transactionsCount = this._transactionsCount.asReadonly();

    constructor() {
        effect(() => {
            const count = this._transactionsCount();
            const balance = this.balance();
            console.log(`Transaction: ${count}, Balance: ${balance}`);
        });
    }

    addTransaction() {
        this._transactionsCount.update((count) => count + 1);
        this.addToHistory("ADD");
    };

    removeTransaction() {
        this._transactionsCount.update((count) => count > 0 ? count - 1 : count);
        this.addToHistory("REMOVE");
    };

    resetTransaction() {
        this._transactionsCount.set(0);
        this.addToHistory("RESET");
    };

    addToHistory(action: Action) {
        this.lastFiveTransactionRecord.update(val => {
            const updated = [action, ...val]
            return updated.slice(0, 5);
        });
    };


}