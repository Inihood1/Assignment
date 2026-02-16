/**
 * TransactionCard — renders a single transaction in the list.
 * Shows merchant, category, amount, date, and status.
 */
import React, { memo } from 'react';
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    Dimensions,
} from 'react-native';
import { Transaction } from '../types';
import { getCategoryInfo } from '../constants/categories';
import { formatAmount, formatDate } from '../utils/formatters';

interface TransactionCardProps {
    transaction: Transaction;
    onPress: (transaction: Transaction) => void;
}

const TransactionCard: React.FC<TransactionCardProps> = ({
    transaction,
    onPress,
}) => {
    const categoryInfo = getCategoryInfo(transaction.category);
    const isNegative = transaction.amount < 0;

    return (
        <TouchableOpacity
            style={styles.container}
            onPress={() => onPress(transaction)}
            activeOpacity={0.7}
            accessibilityRole="button"
            accessibilityLabel={`${transaction.merchant}, ${formatAmount(transaction.amount)}`}
        >
            {/* Category Icon */}
            <View
                style={[
                    styles.iconContainer,
                    { backgroundColor: categoryInfo.bgColor },
                ]}
            >
                <Text style={styles.icon}>{categoryInfo.icon}</Text>
            </View>

            {/* Merchant & Category */}
            <View style={styles.details}>
                <Text style={styles.merchant} numberOfLines={1}>
                    {transaction.merchant}
                </Text>
                <View style={styles.metaRow}>
                    <Text style={[styles.category, { color: categoryInfo.color }]}>
                        {transaction.category}
                    </Text>
                    <Text style={styles.dot}>•</Text>
                    <Text style={styles.date}>{formatDate(transaction.date)}</Text>
                </View>
            </View>

            {/* Amount & Status */}
            <View style={styles.amountContainer}>
                <Text
                    style={[
                        styles.amount,
                        { color: isNegative ? '#e74c3c' : '#2ecc71' },
                    ]}
                >
                    {formatAmount(transaction.amount)}
                </Text>
                <View
                    style={[
                        styles.statusBadge,
                        {
                            backgroundColor:
                                transaction.status === 'completed'
                                    ? '#e8f8f0'
                                    : transaction.status === 'pending'
                                        ? '#fef9e7'
                                        : '#fdedec',
                        },
                    ]}
                >
                    <Text
                        style={[
                            styles.statusText,
                            {
                                color:
                                    transaction.status === 'completed'
                                        ? '#2ecc71'
                                        : transaction.status === 'pending'
                                            ? '#f39c12'
                                            : '#e74c3c',
                            },
                        ]}
                    >
                        {transaction.status}
                    </Text>
                </View>
            </View>
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#fff',
        marginHorizontal: 16,
        marginVertical: 5,
        padding: 14,
        borderRadius: 14,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.06,
        shadowRadius: 4,
        elevation: 2,
    },
    iconContainer: {
        width: 44,
        height: 44,
        borderRadius: 12,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 12,
    },
    icon: {
        fontSize: 20,
    },
    details: {
        flex: 1,
        marginRight: 8,
    },
    merchant: {
        fontSize: 15,
        fontWeight: '600',
        color: '#1a1a2e',
        marginBottom: 3,
    },
    metaRow: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    category: {
        fontSize: 12,
        fontWeight: '500',
    },
    dot: {
        fontSize: 10,
        color: '#c0c0c0',
        marginHorizontal: 5,
    },
    date: {
        fontSize: 12,
        color: '#95a5a6',
    },
    amountContainer: {
        alignItems: 'flex-end',
    },
    amount: {
        fontSize: 15,
        fontWeight: '700',
        marginBottom: 3,
    },
    statusBadge: {
        paddingHorizontal: 8,
        paddingVertical: 2,
        borderRadius: 8,
    },
    statusText: {
        fontSize: 10,
        fontWeight: '600',
        textTransform: 'capitalize',
    },
});

export default memo(TransactionCard);
