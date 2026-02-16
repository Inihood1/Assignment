/**
 * TransactionListScreen — main screen displaying all transactions.
 *
 * Features:
 * - FlatList with pull-to-refresh
 * - Search bar (filter by merchant name)
 * - Category filter chips (horizontal scroll)
 * - Summary card showing total expenses
 * - FAB to add new transaction
 */
import React, { useCallback, useMemo, useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    FlatList,
    TextInput,
    RefreshControl,
    TouchableOpacity,
    ScrollView,
    StatusBar,
    Platform,
} from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList, Transaction, Category } from '../types';
import { useTransactionStore } from '../store/useTransactionStore';
import { ALL_CATEGORIES } from '../constants/categories';
import TransactionCard from '../components/TransactionCard';
import CategoryChip from '../components/CategoryChip';
import EmptyState from '../components/EmptyState';
import { formatAmount } from '../utils/formatters';

type Props = NativeStackScreenProps<RootStackParamList, 'TransactionList'>;

const TransactionListScreen: React.FC<Props> = ({ navigation }) => {
    const [refreshing, setRefreshing] = useState(false);

    // Zustand state
    const searchQuery = useTransactionStore((s) => s.searchQuery);
    const selectedCategory = useTransactionStore((s) => s.selectedCategory);
    const setSearchQuery = useTransactionStore((s) => s.setSearchQuery);
    const setSelectedCategory = useTransactionStore((s) => s.setSelectedCategory);
    const transactions = useTransactionStore((s) => s.transactions);

    // Stable filtering with useMemo to prevent infinite loop errors
    const filteredTransactions = useMemo(() => {
        let filtered = transactions;

        if (selectedCategory) {
            filtered = filtered.filter((t) => t.category === selectedCategory);
        }

        if (searchQuery.trim()) {
            const query = searchQuery.toLowerCase().trim();
            filtered = filtered.filter((t) =>
                t.merchant.toLowerCase().includes(query)
            );
        }
        return filtered;
    }, [transactions, selectedCategory, searchQuery]);

    // Calculate total expense from visible transactions
    const totalExpense = useMemo(() => {
        return filteredTransactions.reduce((sum, t) => sum + t.amount, 0);
    }, [filteredTransactions]);

    // Pull-to-refresh handler
    const handleRefresh = useCallback(() => {
        setRefreshing(true);
        // Simulate network delay
        setTimeout(() => {
            setRefreshing(false);
        }, 1000);
    }, []);

    // Navigate to detail screen
    const handleTransactionPress = useCallback(
        (transaction: Transaction) => {
            navigation.navigate('TransactionDetail', {
                transactionId: transaction.id,
            });
        },
        [navigation]
    );

    // Category chip press handler
    const handleCategoryPress = useCallback(
        (category: Category | null) => {
            setSelectedCategory(category);
        },
        [setSelectedCategory]
    );

    // Render each transaction item
    const renderItem = useCallback(
        ({ item }: { item: Transaction }) => (
            <TransactionCard transaction={item} onPress={handleTransactionPress} />
        ),
        [handleTransactionPress]
    );

    // Optimized key extractor
    const keyExtractor = useCallback((item: Transaction) => item.id, []);

    // List header with summary card, search bar, and category filters
    const ListHeader = useMemo(
        () => (
            <View>
                {/* Summary Card */}
                <View style={styles.summaryCard}>
                    <Text style={styles.summaryLabel}>Total Expenses</Text>
                    <Text style={styles.summaryAmount}>
                        {formatAmount(totalExpense)}
                    </Text>
                    <Text style={styles.summaryCount}>
                        {filteredTransactions.length} transaction
                        {filteredTransactions.length !== 1 ? 's' : ''}
                    </Text>
                </View>

                {/* Search Bar */}
                <View style={styles.searchContainer}>
                    <Text style={styles.searchIcon}>🔍</Text>
                    <TextInput
                        style={styles.searchInput}
                        placeholder="Search by merchant name..."
                        placeholderTextColor="#a0a0b0"
                        value={searchQuery}
                        onChangeText={setSearchQuery}
                        returnKeyType="search"
                        autoCorrect={false}
                    />
                    {searchQuery.length > 0 && (
                        <TouchableOpacity
                            onPress={() => setSearchQuery('')}
                            style={styles.clearButton}
                        >
                            <Text style={styles.clearButtonText}>✕</Text>
                        </TouchableOpacity>
                    )}
                </View>

                {/* Category Filter Chips */}
                <ScrollView
                    horizontal
                    showsHorizontalScrollIndicator={false}
                    contentContainerStyle={styles.chipsContainer}
                >
                    <CategoryChip
                        category="All"
                        isSelected={selectedCategory === null}
                        onPress={() => handleCategoryPress(null)}
                    />
                    {ALL_CATEGORIES.map((cat) => (
                        <CategoryChip
                            key={cat}
                            category={cat}
                            isSelected={selectedCategory === cat}
                            onPress={() => handleCategoryPress(cat)}
                        />
                    ))}
                </ScrollView>

                {/* Section Header */}
                <View style={styles.sectionHeader}>
                    <Text style={styles.sectionTitle}>Recent Transactions</Text>
                </View>
            </View>
        ),
        [
            totalExpense,
            filteredTransactions.length,
            searchQuery,
            selectedCategory,
            handleCategoryPress,
            setSearchQuery,
        ]
    );

    return (
        <View style={styles.container}>
            <StatusBar barStyle="light-content" />

            <FlatList
                data={filteredTransactions}
                extraData={selectedCategory}
                renderItem={renderItem}
                keyExtractor={keyExtractor}
                ListHeaderComponent={ListHeader}
                ListEmptyComponent={<EmptyState />}
                refreshControl={
                    <RefreshControl
                        refreshing={refreshing}
                        onRefresh={handleRefresh}
                        tintColor="#6c5ce7"
                        colors={['#6c5ce7']}
                    />
                }
                contentContainerStyle={styles.listContent}
                showsVerticalScrollIndicator={false}
                keyboardDismissMode="on-drag"
            />

            {/* Floating Action Button */}
            <TouchableOpacity
                style={styles.fab}
                onPress={() => navigation.navigate('AddTransaction')}
                activeOpacity={0.8}
                accessibilityLabel="Add new transaction"
                accessibilityRole="button"
            >
                <Text style={styles.fabText}>+</Text>
            </TouchableOpacity>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f5f5fa',
    },
    listContent: {
        paddingBottom: 100,
    },
    summaryCard: {
        marginHorizontal: 16,
        marginTop: 16,
        marginBottom: 12,
        padding: 24,
        backgroundColor: '#6c5ce7',
        borderRadius: 20,
        alignItems: 'center',
        shadowColor: '#6c5ce7',
        shadowOffset: { width: 0, height: 6 },
        shadowOpacity: 0.3,
        shadowRadius: 12,
        elevation: 8,
    },
    summaryLabel: {
        fontSize: 14,
        color: 'rgba(255,255,255,0.8)',
        fontWeight: '500',
        marginBottom: 4,
    },
    summaryAmount: {
        fontSize: 32,
        fontWeight: '800',
        color: '#fff',
        marginBottom: 4,
    },
    summaryCount: {
        fontSize: 13,
        color: 'rgba(255,255,255,0.7)',
        fontWeight: '500',
    },
    searchContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#fff',
        marginHorizontal: 16,
        marginBottom: 12,
        borderRadius: 14,
        paddingHorizontal: 14,
        height: 48,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.04,
        shadowRadius: 3,
        elevation: 1,
    },
    searchIcon: {
        fontSize: 16,
        marginRight: 8,
    },
    searchInput: {
        flex: 1,
        fontSize: 15,
        color: '#1a1a2e',
        paddingVertical: 0,
    },
    clearButton: {
        padding: 4,
    },
    clearButtonText: {
        fontSize: 16,
        color: '#95a5a6',
        fontWeight: '600',
    },
    chipsContainer: {
        paddingHorizontal: 16,
        paddingBottom: 8,
    },
    sectionHeader: {
        paddingHorizontal: 16,
        paddingTop: 8,
        paddingBottom: 4,
    },
    sectionTitle: {
        fontSize: 16,
        fontWeight: '700',
        color: '#1a1a2e',
    },
    fab: {
        position: 'absolute',
        right: 20,
        bottom: Platform.OS === 'ios' ? 36 : 24,
        width: 56,
        height: 56,
        borderRadius: 28,
        backgroundColor: '#6c5ce7',
        justifyContent: 'center',
        alignItems: 'center',
        shadowColor: '#6c5ce7',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.4,
        shadowRadius: 8,
        elevation: 6,
    },
    fabText: {
        fontSize: 28,
        color: '#fff',
        fontWeight: '300',
        marginTop: -1,
    },
});

export default TransactionListScreen;
