/**
 * Utility functions for formatting amounts and dates.
 */

/**
 * Format a number as a currency string (USD).
 * Negative amounts display with a minus sign.
 */
export const formatAmount = (amount: number): string => {
    const absAmount = Math.abs(amount);
    const formatted = absAmount.toLocaleString('en-US', {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
    });
    return amount < 0 ? `-₦${formatted}` : `+₦${formatted}`;
};

/**
 * Format a date string (YYYY-MM-DD) into a readable form.
 * e.g., "2024-02-10" → "Feb 10, 2024"
 */
export const formatDate = (dateStr: string): string => {
    const date = new Date(dateStr + 'T00:00:00');
    return date.toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
    });
};

/**
 * Format a date string into a long readable form.
 * e.g., "2024-02-10" → "Saturday, February 10, 2024"
 */
export const formatDateLong = (dateStr: string): string => {
    const date = new Date(dateStr + 'T00:00:00');
    return date.toLocaleDateString('en-US', {
        weekday: 'long',
        month: 'long',
        day: 'numeric',
        year: 'numeric',
    });
};

/**
 * Convert a Date object to YYYY-MM-DD string.
 */
export const toDateString = (date: Date): string => {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
};
