/**
 * Zustand store for transaction state management.
 *
 * Handles:
 * - Transaction list (initialized from mock data)
 * - Adding new transactions
 * - Search query and category filter state
 * - Derived filtered transactions via selector
 */
import { create } from 'zustand';
import { Transaction, Category } from '../types';
import { MOCK_TRANSACTIONS } from '../data/transactions';

interface TransactionState {
    transactions: Transaction[];
    searchQuery: string;
    selectedCategory: Category | null;

    // Actions
    addTransaction: (transaction: Omit<Transaction, 'id'>) => void;
    setSearchQuery: (query: string) => void;
    setSelectedCategory: (category: Category | null) => void;
    resetFilters: () => void;
}

/**
 * Generate a simple unique ID.
 */
const generateId = (): string => {
    return Date.now().toString(36) + Math.random().toString(36).substring(2);
};

export const useTransactionStore = create<TransactionState>((set) => ({
    transactions: MOCK_TRANSACTIONS,
    searchQuery: '',
    selectedCategory: null,

    addTransaction: (transaction) =>
        set((state) => ({
            transactions: [
                { ...transaction, id: generateId() },
                ...state.transactions,
            ],
        })),

    setSearchQuery: (query) => set({ searchQuery: query }),

    setSelectedCategory: (category) => set({ selectedCategory: category }),

    resetFilters: () => set({ searchQuery: '', selectedCategory: null }),
}));

/**
 * Selector: returns transactions filtered by search query and category.
 * Used via useTransactionStore(selectFilteredTransactions).
 */
export const selectFilteredTransactions = (
    state: TransactionState
): Transaction[] => {
    let filtered = state.transactions;

    // Filter by category
    if (state.selectedCategory) {
        filtered = filtered.filter((t) => t.category === state.selectedCategory);
    }

    // Filter by merchant name (case-insensitive)
    if (state.searchQuery.trim()) {
        const query = state.searchQuery.toLowerCase().trim();
        filtered = filtered.filter((t) =>
            t.merchant.toLowerCase().includes(query)
        );
    }

    return filtered;
};
