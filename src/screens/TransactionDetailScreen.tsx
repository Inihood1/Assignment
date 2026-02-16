/**
 * TransactionDetailScreen — displays full details of a single transaction.
 *
 * Receives transactionId via route params and looks it up from the store.
 * Shows amount, merchant, category, date, status, and description.
 */
import React, { useMemo } from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    Platform,
} from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types';
import { useTransactionStore } from '../store/useTransactionStore';
import { getCategoryInfo } from '../constants/categories';
import { formatAmount, formatDateLong } from '../utils/formatters';

type Props = NativeStackScreenProps<RootStackParamList, 'TransactionDetail'>;

const TransactionDetailScreen: React.FC<Props> = ({ route }) => {
    const { transactionId } = route.params;

    const transaction = useTransactionStore((state) =>
        state.transactions.find((t) => t.id === transactionId)
    );

    // Guard: transaction not found
    if (!transaction) {
        return (
            <View style={styles.errorContainer}>
                <Text style={styles.errorEmoji}>⚠️</Text>
                <Text style={styles.errorText}>Transaction not found.</Text>
            </View>
        );
    }

    const categoryInfo = getCategoryInfo(transaction.category);
    const isNegative = transaction.amount < 0;

    // Status styling helper
    const statusStyle = useMemo(() => {
        switch (transaction.status) {
            case 'completed':
                return { bg: '#e8f8f0', color: '#2ecc71', label: 'Completed' };
            case 'pending':
                return { bg: '#fef9e7', color: '#f39c12', label: 'Pending' };
            case 'failed':
                return { bg: '#fdedec', color: '#e74c3c', label: 'Failed' };
            default:
                return { bg: '#f0f0f5', color: '#95a5a6', label: transaction.status };
        }
    }, [transaction.status]);

    return (
        <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
            {/* Amount Hero Section */}
            <View style={styles.heroSection}>
                <View
                    style={[
                        styles.categoryBadgeLarge,
                        { backgroundColor: categoryInfo.bgColor },
                    ]}
                >
                    <Text style={styles.categoryIconLarge}>{categoryInfo.icon}</Text>
                </View>

                <Text style={styles.merchantName}>{transaction.merchant}</Text>

                <Text
                    style={[
                        styles.amount,
                        { color: isNegative ? '#e74c3c' : '#2ecc71' },
                    ]}
                >
                    {formatAmount(transaction.amount)}
                </Text>

                <View
                    style={[styles.statusPill, { backgroundColor: statusStyle.bg }]}
                >
                    <View
                        style={[styles.statusDot, { backgroundColor: statusStyle.color }]}
                    />
                    <Text style={[styles.statusLabel, { color: statusStyle.color }]}>
                        {statusStyle.label}
                    </Text>
                </View>
            </View>

            {/* Detail Rows */}
            <View style={styles.detailsCard}>
                <DetailRow
                    label="Category"
                    value={transaction.category}
                    icon={categoryInfo.icon}
                    valueColor={categoryInfo.color}
                />
                <View style={styles.divider} />

                <DetailRow
                    label="Date"
                    value={formatDateLong(transaction.date)}
                    icon="📅"
                />
                <View style={styles.divider} />

                <DetailRow
                    label="Status"
                    value={statusStyle.label}
                    icon="📊"
                    valueColor={statusStyle.color}
                />
                <View style={styles.divider} />

                <DetailRow
                    label="Transaction ID"
                    value={`#${transaction.id}`}
                    icon="🔗"
                />

                {transaction.description && (
                    <>
                        <View style={styles.divider} />
                        <DetailRow
                            label="Description"
                            value={transaction.description}
                            icon="📝"
                        />
                    </>
                )}
            </View>
        </ScrollView>
    );
};

/** Detail row sub-component */
interface DetailRowProps {
    label: string;
    value: string;
    icon: string;
    valueColor?: string;
}

const DetailRow: React.FC<DetailRowProps> = ({
    label,
    value,
    icon,
    valueColor,
}) => (
    <View style={styles.detailRow}>
        <View style={styles.detailLeft}>
            <Text style={styles.detailIcon}>{icon}</Text>
            <Text style={styles.detailLabel}>{label}</Text>
        </View>
        <Text
            style={[
                styles.detailValue,
                valueColor ? { color: valueColor } : undefined,
            ]}
            numberOfLines={2}
        >
            {value}
        </Text>
    </View>
);

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f5f5fa',
    },
    errorContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#f5f5fa',
    },
    errorEmoji: {
        fontSize: 48,
        marginBottom: 12,
    },
    errorText: {
        fontSize: 16,
        color: '#95a5a6',
        fontWeight: '600',
    },
    heroSection: {
        alignItems: 'center',
        paddingTop: 24,
        paddingBottom: 28,
        paddingHorizontal: 16,
        backgroundColor: '#fff',
        borderBottomLeftRadius: 28,
        borderBottomRightRadius: 28,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 8,
        elevation: 3,
    },
    categoryBadgeLarge: {
        width: 72,
        height: 72,
        borderRadius: 20,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 16,
    },
    categoryIconLarge: {
        fontSize: 36,
    },
    merchantName: {
        fontSize: 22,
        fontWeight: '700',
        color: '#1a1a2e',
        marginBottom: 8,
        textAlign: 'center',
    },
    amount: {
        fontSize: 36,
        fontWeight: '800',
        marginBottom: 12,
    },
    statusPill: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 14,
        paddingVertical: 6,
        borderRadius: 16,
    },
    statusDot: {
        width: 8,
        height: 8,
        borderRadius: 4,
        marginRight: 6,
    },
    statusLabel: {
        fontSize: 13,
        fontWeight: '600',
        textTransform: 'capitalize',
    },
    detailsCard: {
        backgroundColor: '#fff',
        marginHorizontal: 16,
        marginTop: 20,
        marginBottom: 32,
        borderRadius: 18,
        padding: 20,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.05,
        shadowRadius: 6,
        elevation: 2,
    },
    detailRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingVertical: 14,
    },
    detailLeft: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    detailIcon: {
        fontSize: 18,
        marginRight: 10,
    },
    detailLabel: {
        fontSize: 14,
        color: '#95a5a6',
        fontWeight: '500',
    },
    detailValue: {
        fontSize: 14,
        color: '#1a1a2e',
        fontWeight: '600',
        textAlign: 'right',
        maxWidth: '50%',
    },
    divider: {
        height: 1,
        backgroundColor: '#f0f0f5',
    },
});

export default TransactionDetailScreen;
