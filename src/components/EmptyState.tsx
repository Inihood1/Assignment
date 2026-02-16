/**
 * EmptyState — displayed when no transactions match filters.
 */
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

interface EmptyStateProps {
    title?: string;
    message?: string;
}

const EmptyState: React.FC<EmptyStateProps> = ({
    title = 'No transactions found',
    message = 'Try adjusting your search or filters.',
}) => {
    return (
        <View style={styles.container}>
            <Text style={styles.emoji}>🔍</Text>
            <Text style={styles.title}>{title}</Text>
            <Text style={styles.message}>{message}</Text>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal: 32,
        paddingVertical: 60,
    },
    emoji: {
        fontSize: 48,
        marginBottom: 16,
    },
    title: {
        fontSize: 18,
        fontWeight: '700',
        color: '#1a1a2e',
        marginBottom: 8,
        textAlign: 'center',
    },
    message: {
        fontSize: 14,
        color: '#95a5a6',
        textAlign: 'center',
        lineHeight: 20,
    },
});

export default EmptyState;
