/**
 * AddTransactionScreen — form to add a new transaction.
 *
 * Features:
 * - Controlled form with proper validation
 * - Category picker (modal bottom sheet style)
 * - Date picker using native DateTimePicker
 * - Proper keyboard types for amount input
 * - Error messages for validation failures
 * - Adds transaction to Zustand store on submit
 */
import React, { useState, useCallback } from 'react';
import {
    View,
    Text,
    StyleSheet,
    TextInput,
    TouchableOpacity,
    ScrollView,
    Alert,
    Platform,
    Modal,
    FlatList,
    KeyboardAvoidingView,
} from 'react-native';
import DateTimePicker, {
    DateTimePickerEvent,
} from '@react-native-community/datetimepicker';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList, Category, TransactionStatus } from '../types';
import { useTransactionStore } from '../store/useTransactionStore';
import { CATEGORIES, getCategoryInfo } from '../constants/categories';
import { toDateString } from '../utils/formatters';

type Props = NativeStackScreenProps<RootStackParamList, 'AddTransaction'>;

interface FormErrors {
    amount?: string;
    merchant?: string;
    category?: string;
    date?: string;
}

const AddTransactionScreen: React.FC<Props> = ({ navigation }) => {
    // Form state
    const [amount, setAmount] = useState('');
    const [merchant, setMerchant] = useState('');
    const [category, setCategory] = useState<Category | null>(null);
    const [date, setDate] = useState(new Date());
    const [description, setDescription] = useState('');
    const [errors, setErrors] = useState<FormErrors>({});
    const [showDatePicker, setShowDatePicker] = useState(false);
    const [showCategoryPicker, setShowCategoryPicker] = useState(false);

    const addTransaction = useTransactionStore((s) => s.addTransaction);

    /**
     * Validate all form fields. Returns true if valid.
     */
    const validate = useCallback((): boolean => {
        const newErrors: FormErrors = {};

        // Amount validation
        if (!amount.trim()) {
            newErrors.amount = 'Amount is required.';
        } else {
            const parsed = parseFloat(amount);
            if (isNaN(parsed) || parsed <= 0) {
                newErrors.amount = 'Enter a valid amount greater than 0.';
            }
        }

        // Merchant validation
        if (!merchant.trim()) {
            newErrors.merchant = 'Merchant name is required.';
        } else if (merchant.trim().length < 2) {
            newErrors.merchant = 'Merchant name is too short.';
        }

        // Category validation
        if (!category) {
            newErrors.category = 'Please select a category.';
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    }, [amount, merchant, category]);

    /**
     * Handle form submission.
     */
    const handleSubmit = useCallback(() => {
        if (!validate()) return;

        const parsedAmount = parseFloat(amount);

        addTransaction({
            amount: -Math.abs(parsedAmount), // Expenses are negative
            merchant: merchant.trim(),
            category: category!,
            date: toDateString(date),
            status: 'completed' as TransactionStatus,
            description: description.trim() || undefined,
        });

        Alert.alert(
            'Transaction Added ✅',
            `₦${Math.abs(parsedAmount).toFixed(2)} at ${merchant.trim()} has been recorded.`,
            [
                {
                    text: 'OK',
                    onPress: () => navigation.goBack(),
                },
            ]
        );
    }, [amount, merchant, category, date, description, addTransaction, navigation, validate]);

    /**
     * Date picker change handler.
     */
    const onDateChange = useCallback(
        (_event: DateTimePickerEvent, selectedDate?: Date) => {
            setShowDatePicker(Platform.OS === 'ios');
            if (selectedDate) {
                setDate(selectedDate);
            }
        },
        []
    );

    /**
     * Category selection handler.
     */
    const handleCategorySelect = useCallback((cat: Category) => {
        setCategory(cat);
        setShowCategoryPicker(false);
        setErrors((prev) => ({ ...prev, category: undefined }));
    }, []);

    const categoryInfo = category ? getCategoryInfo(category) : null;

    return (
        <KeyboardAvoidingView
            style={styles.container}
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        >
            <ScrollView
                style={styles.scrollView}
                contentContainerStyle={styles.scrollContent}
                keyboardShouldPersistTaps="handled"
                showsVerticalScrollIndicator={false}
            >
                {/* Header */}
                <View style={styles.header}>
                    <Text style={styles.headerEmoji}>💸</Text>
                    <Text style={styles.headerTitle}>New Expense</Text>
                    <Text style={styles.headerSubtitle}>
                        Record a new transaction below.
                    </Text>
                </View>

                {/* Amount Field */}
                <View style={styles.fieldGroup}>
                    <Text style={styles.label}>Amount (₦) *</Text>
                    <View
                        style={[
                            styles.inputContainer,
                            errors.amount ? styles.inputError : undefined,
                        ]}
                    >
                        <Text style={styles.inputPrefix}>₦</Text>
                        <TextInput
                            style={styles.input}
                            value={amount}
                            onChangeText={(text) => {
                                setAmount(text);
                                if (errors.amount) setErrors((p) => ({ ...p, amount: undefined }));
                            }}
                            placeholder="0.00"
                            placeholderTextColor="#c0c0c0"
                            keyboardType="decimal-pad"
                            returnKeyType="next"
                        />
                    </View>
                    {errors.amount && <Text style={styles.errorText}>{errors.amount}</Text>}
                </View>

                {/* Merchant Field */}
                <View style={styles.fieldGroup}>
                    <Text style={styles.label}>Merchant *</Text>
                    <View
                        style={[
                            styles.inputContainer,
                            errors.merchant ? styles.inputError : undefined,
                        ]}
                    >
                        <TextInput
                            style={[styles.input, { paddingLeft: 16 }]}
                            value={merchant}
                            onChangeText={(text) => {
                                setMerchant(text);
                                if (errors.merchant) setErrors((p) => ({ ...p, merchant: undefined }));
                            }}
                            placeholder="e.g. Starbucks"
                            placeholderTextColor="#c0c0c0"
                            autoCapitalize="words"
                            returnKeyType="next"
                        />
                    </View>
                    {errors.merchant && (
                        <Text style={styles.errorText}>{errors.merchant}</Text>
                    )}
                </View>

                {/* Category Picker */}
                <View style={styles.fieldGroup}>
                    <Text style={styles.label}>Category *</Text>
                    <TouchableOpacity
                        style={[
                            styles.pickerButton,
                            errors.category ? styles.inputError : undefined,
                        ]}
                        onPress={() => setShowCategoryPicker(true)}
                        activeOpacity={0.7}
                    >
                        {categoryInfo ? (
                            <View style={styles.selectedCategory}>
                                <Text style={styles.categoryIcon}>{categoryInfo.icon}</Text>
                                <Text
                                    style={[styles.categoryText, { color: categoryInfo.color }]}
                                >
                                    {category}
                                </Text>
                            </View>
                        ) : (
                            <Text style={styles.placeholderText}>Select a category</Text>
                        )}
                        <Text style={styles.chevron}>▼</Text>
                    </TouchableOpacity>
                    {errors.category && (
                        <Text style={styles.errorText}>{errors.category}</Text>
                    )}
                </View>

                {/* Date Picker */}
                <View style={styles.fieldGroup}>
                    <Text style={styles.label}>Date *</Text>
                    <TouchableOpacity
                        style={styles.pickerButton}
                        onPress={() => setShowDatePicker(true)}
                        activeOpacity={0.7}
                    >
                        <Text style={styles.dateText}>
                            📅 {date.toLocaleDateString('en-US', {
                                weekday: 'short',
                                month: 'long',
                                day: 'numeric',
                                year: 'numeric',
                            })}
                        </Text>
                        <Text style={styles.chevron}>▼</Text>
                    </TouchableOpacity>

                    {showDatePicker && (
                        <DateTimePicker
                            value={date}
                            mode="date"
                            display={Platform.OS === 'ios' ? 'spinner' : 'default'}
                            onChange={onDateChange}
                            maximumDate={new Date()}
                        />
                    )}
                </View>

                {/* Description (optional) */}
                <View style={styles.fieldGroup}>
                    <Text style={styles.label}>Description (optional)</Text>
                    <View style={styles.inputContainer}>
                        <TextInput
                            style={[styles.input, styles.textArea, { paddingLeft: 16 }]}
                            value={description}
                            onChangeText={setDescription}
                            placeholder="Add a note about this transaction..."
                            placeholderTextColor="#c0c0c0"
                            multiline
                            numberOfLines={3}
                            textAlignVertical="top"
                        />
                    </View>
                </View>

                {/* Submit Button */}
                <TouchableOpacity
                    style={styles.submitButton}
                    onPress={handleSubmit}
                    activeOpacity={0.8}
                >
                    <Text style={styles.submitButtonText}>Add Transaction</Text>
                </TouchableOpacity>
            </ScrollView>

            {/* Category Picker Modal */}
            <Modal
                visible={showCategoryPicker}
                transparent
                animationType="slide"
                onRequestClose={() => setShowCategoryPicker(false)}
            >
                <TouchableOpacity
                    style={styles.modalOverlay}
                    activeOpacity={1}
                    onPress={() => setShowCategoryPicker(false)}
                >
                    <View style={styles.modalContent}>
                        <View style={styles.modalHandle} />
                        <Text style={styles.modalTitle}>Select Category</Text>
                        <FlatList
                            data={CATEGORIES}
                            keyExtractor={(item) => item.label}
                            renderItem={({ item }) => (
                                <TouchableOpacity
                                    style={[
                                        styles.categoryOption,
                                        category === item.label
                                            ? { backgroundColor: item.bgColor }
                                            : undefined,
                                    ]}
                                    onPress={() => handleCategorySelect(item.label)}
                                    activeOpacity={0.7}
                                >
                                    <Text style={styles.categoryOptionIcon}>{item.icon}</Text>
                                    <Text
                                        style={[
                                            styles.categoryOptionLabel,
                                            category === item.label
                                                ? { color: item.color, fontWeight: '700' }
                                                : undefined,
                                        ]}
                                    >
                                        {item.label}
                                    </Text>
                                    {category === item.label && (
                                        <Text style={styles.checkmark}>✓</Text>
                                    )}
                                </TouchableOpacity>
                            )}
                        />
                    </View>
                </TouchableOpacity>
            </Modal>
        </KeyboardAvoidingView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f5f5fa',
    },
    scrollView: {
        flex: 1,
    },
    scrollContent: {
        paddingBottom: 40,
    },
    header: {
        alignItems: 'center',
        paddingTop: 20,
        paddingBottom: 24,
        paddingHorizontal: 16,
    },
    headerEmoji: {
        fontSize: 40,
        marginBottom: 8,
    },
    headerTitle: {
        fontSize: 24,
        fontWeight: '800',
        color: '#1a1a2e',
        marginBottom: 4,
    },
    headerSubtitle: {
        fontSize: 14,
        color: '#95a5a6',
        fontWeight: '500',
    },
    fieldGroup: {
        marginHorizontal: 16,
        marginBottom: 18,
    },
    label: {
        fontSize: 14,
        fontWeight: '600',
        color: '#1a1a2e',
        marginBottom: 8,
    },
    inputContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#fff',
        borderRadius: 14,
        borderWidth: 1.5,
        borderColor: '#eee',
        overflow: 'hidden',
    },
    inputError: {
        borderColor: '#e74c3c',
    },
    inputPrefix: {
        fontSize: 18,
        fontWeight: '700',
        color: '#6c5ce7',
        paddingLeft: 16,
        paddingRight: 4,
    },
    input: {
        flex: 1,
        fontSize: 15,
        color: '#1a1a2e',
        paddingVertical: 14,
        paddingRight: 16,
    },
    textArea: {
        height: 80,
        paddingTop: 14,
    },
    errorText: {
        fontSize: 12,
        color: '#e74c3c',
        marginTop: 4,
        marginLeft: 4,
        fontWeight: '500',
    },
    pickerButton: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        backgroundColor: '#fff',
        borderRadius: 14,
        borderWidth: 1.5,
        borderColor: '#eee',
        paddingHorizontal: 16,
        paddingVertical: 14,
    },
    selectedCategory: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    categoryIcon: {
        fontSize: 18,
        marginRight: 8,
    },
    categoryText: {
        fontSize: 15,
        fontWeight: '600',
    },
    placeholderText: {
        fontSize: 15,
        color: '#c0c0c0',
    },
    chevron: {
        fontSize: 10,
        color: '#95a5a6',
    },
    dateText: {
        fontSize: 15,
        color: '#1a1a2e',
        fontWeight: '500',
    },
    submitButton: {
        marginHorizontal: 16,
        marginTop: 10,
        backgroundColor: '#6c5ce7',
        borderRadius: 16,
        paddingVertical: 16,
        alignItems: 'center',
        shadowColor: '#6c5ce7',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
        elevation: 5,
    },
    submitButtonText: {
        fontSize: 16,
        fontWeight: '700',
        color: '#fff',
    },
    // Modal styles
    modalOverlay: {
        flex: 1,
        justifyContent: 'flex-end',
        backgroundColor: 'rgba(0,0,0,0.4)',
    },
    modalContent: {
        backgroundColor: '#fff',
        borderTopLeftRadius: 24,
        borderTopRightRadius: 24,
        paddingTop: 12,
        paddingBottom: Platform.OS === 'ios' ? 34 : 20,
        maxHeight: '60%',
    },
    modalHandle: {
        width: 36,
        height: 4,
        borderRadius: 2,
        backgroundColor: '#e0e0e5',
        alignSelf: 'center',
        marginBottom: 16,
    },
    modalTitle: {
        fontSize: 18,
        fontWeight: '700',
        color: '#1a1a2e',
        paddingHorizontal: 20,
        marginBottom: 12,
    },
    categoryOption: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 20,
        paddingVertical: 14,
        borderRadius: 12,
        marginHorizontal: 8,
        marginVertical: 2,
    },
    categoryOptionIcon: {
        fontSize: 22,
        marginRight: 12,
    },
    categoryOptionLabel: {
        flex: 1,
        fontSize: 15,
        color: '#1a1a2e',
        fontWeight: '500',
    },
    checkmark: {
        fontSize: 16,
        color: '#6c5ce7',
        fontWeight: '700',
    },
});

export default AddTransactionScreen;
