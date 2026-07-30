// src/components/TransactionItem.tsx
import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Transaction } from '../types';
import { TRANSACTION_CATEGORIES } from '../constants';
import { COLORS, FONTS, SPACING, RADIUS } from '../theme';
import { formatCurrency } from '../utils/currency';
import { formatTime } from '../utils/date';

interface Props {
    transaction: Transaction;
    onPress?: () => void;
}

export default function TransactionItem({ transaction, onPress }: Props) {
    const category = TRANSACTION_CATEGORIES[transaction.category];
    const isCredit = transaction.type === 'credit';

    return (
        <TouchableOpacity style={styles.row} onPress={onPress} activeOpacity={0.7}>
            <View style={[styles.iconCircle, { backgroundColor: category.color + '20' }]}>
                <Text style={styles.icon}>{category.icon}</Text>
            </View>

            <View style={styles.details}>
                <Text style={styles.title} numberOfLines={1}>{transaction.title}</Text>
                <Text style={styles.time}>{formatTime(transaction.timestamp)}</Text>
            </View>

            <Text style={[styles.amount, { color: isCredit ? COLORS.credit : COLORS.debit }]}>
                {isCredit ? '+' : '-'}{formatCurrency(transaction.amount)}
            </Text>
        </TouchableOpacity>
    );
}

const styles = StyleSheet.create({
    row: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: SPACING.sm,
        gap: SPACING.md,
    },
    iconCircle: {
        width: 44,
        height: 44,
        borderRadius: RADIUS.full,
        alignItems: 'center',
        justifyContent: 'center',
    },
    icon: { fontSize: 20 },
    details: { flex: 1 },
    title: { fontSize: FONTS.base, fontWeight: FONTS.medium, color: COLORS.textPrimary },
    time: { fontSize: FONTS.xs, color: COLORS.textMuted, marginTop: 2 },
    amount: { fontSize: FONTS.base, fontWeight: FONTS.bold },
});