/**
 * CategoryChip — a filter chip for selecting a transaction category.
 */
import React, { memo } from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';
import { getCategoryInfo } from '../constants/categories';
import { Category } from '../types';

interface CategoryChipProps {
    category: Category | 'All';
    isSelected: boolean;
    onPress: () => void;
}

const CategoryChip: React.FC<CategoryChipProps> = ({
    category,
    isSelected,
    onPress,
}) => {
    const isAll = category === 'All';
    const info = isAll ? null : getCategoryInfo(category as Category);
    const activeColor = isAll ? '#1a1a2e' : info!.color;

    return (
        <TouchableOpacity
            style={[
                styles.chip,
                isSelected
                    ? { backgroundColor: activeColor }
                    : { backgroundColor: '#f0f0f5', borderColor: '#e0e0e5', borderWidth: 1 },
            ]}
            onPress={onPress}
            activeOpacity={0.7}
        >
            {!isAll && <Text style={styles.emoji}>{info!.icon}</Text>}
            <Text
                style={[
                    styles.label,
                    { color: isSelected ? '#fff' : '#555' },
                ]}
            >
                {category}
            </Text>
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    chip: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 14,
        paddingVertical: 8,
        borderRadius: 20,
        marginRight: 8,
    },
    emoji: {
        fontSize: 14,
        marginRight: 4,
    },
    label: {
        fontSize: 13,
        fontWeight: '600',
    },
});

export default memo(CategoryChip);
