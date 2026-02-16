/**
 * Category constants with associated colors and icons.
 */
import { Category } from '../types';

interface CategoryInfo {
    label: Category;
    color: string;
    icon: string;
    bgColor: string;
}

export const CATEGORIES: CategoryInfo[] = [
    { label: 'Groceries', color: '#2ecc71', icon: '🛒', bgColor: '#e8f8f0' },
    { label: 'Transportation', color: '#3498db', icon: '🚗', bgColor: '#eaf2f8' },
    { label: 'Dining', color: '#e67e22', icon: '🍽️', bgColor: '#fdf2e9' },
    { label: 'Entertainment', color: '#9b59b6', icon: '🎬', bgColor: '#f4ecf7' },
    { label: 'Healthcare', color: '#e74c3c', icon: '🏥', bgColor: '#fdedec' },
    { label: 'Shopping', color: '#f39c12', icon: '🛍️', bgColor: '#fef9e7' },
    { label: 'Utilities', color: '#1abc9c', icon: '💡', bgColor: '#e8f6f3' },
];

export const ALL_CATEGORIES: Category[] = CATEGORIES.map((c) => c.label);

/**
 * Get category info by label.
 */
export const getCategoryInfo = (category: Category): CategoryInfo => {
    return (
        CATEGORIES.find((c) => c.label === category) ?? {
            label: category,
            color: '#95a5a6',
            icon: '📌',
            bgColor: '#f0f0f0',
        }
    );
};
