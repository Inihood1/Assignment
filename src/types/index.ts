/**
 * Core type definitions for the Expense Tracker app.
 */

export type TransactionStatus = 'completed' | 'pending' | 'failed';

export type Category =
    | 'Groceries'
    | 'Transportation'
    | 'Dining'
    | 'Entertainment'
    | 'Healthcare'
    | 'Shopping'
    | 'Utilities';

export interface Transaction {
    id: string;
    amount: number;
    merchant: string;
    category: Category;
    date: string; // ISO date string (YYYY-MM-DD)
    status: TransactionStatus;
    description?: string;
}

export type RootStackParamList = {
    TransactionList: undefined;
    TransactionDetail: { transactionId: string };
    AddTransaction: undefined;
};
