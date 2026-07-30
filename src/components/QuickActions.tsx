// src/components/QuickActions.tsx
import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, FONTS, SPACING, RADIUS } from '../theme';

const ACTIONS = [
    { id: 'send', icon: 'arrow-up', label: 'Send' },
    { id: 'receive', icon: 'arrow-down', label: 'Receive' },
    { id: 'pay', icon: 'card', label: 'Pay' },
    { id: 'scan', icon: 'qr-code', label: 'Scan' },
];

interface Props {
    onActionPress: (id: string) => void;
}

export default function QuickActions({ onActionPress }: Props) {
    return (
        <View style={styles.row}>
            {ACTIONS.map(action => (
                <TouchableOpacity
                    key={action.id}
                    style={styles.action}
                    onPress={() => onActionPress(action.id)}
                    activeOpacity={0.7}
                >
                    <View style={styles.iconCircle}>
                        <Ionicons name={action.icon as any} size={22} color={COLORS.primary} />
                    </View>
                    <Text style={styles.label}>{action.label}</Text>
                </TouchableOpacity>
            ))}
        </View>
    );
}

const styles = StyleSheet.create({
    row: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: SPACING.lg,
    },
    action: {
        alignItems: 'center',
        gap: SPACING.xs,
    },
    iconCircle: {
        width: 56,
        height: 56,
        borderRadius: RADIUS.full,
        backgroundColor: COLORS.primaryMuted,
        alignItems: 'center',
        justifyContent: 'center',
        borderWidth: 1,
        borderColor: COLORS.borderAccent,
    },
    label: {
        fontSize: FONTS.xs,
        color: COLORS.textSecondary,
        fontWeight: FONTS.medium,
    },
});