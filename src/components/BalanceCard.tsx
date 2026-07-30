// src/components/BalanceCard.tsx
import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useDispatch } from 'react-redux';
import Animated, {
    useSharedValue,
    useAnimatedStyle,
    withTiming,
} from 'react-native-reanimated';
import { toggleBalanceVisibility } from '../store/slices/walletSlice';
import { COLORS, FONTS, SPACING, RADIUS, SHADOWS } from '../theme';
import { formatCurrency, maskBalance } from '../utils/currency';

interface Props {
    balance: number;
    isHidden: boolean;
}

export default function BalanceCard({ balance, isHidden }: Props) {
    const dispatch = useDispatch();
    const fadeAnim = useSharedValue(1);

    useEffect(() => {
        fadeAnim.value = 0;
        fadeAnim.value = withTiming(1, { duration: 300 });
    }, [isHidden]);

    const animatedStyle = useAnimatedStyle(() => ({
        opacity: fadeAnim.value,
    }));

    return (
        <LinearGradient
            colors={COLORS.gradientPrimary}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={[styles.card, SHADOWS.primary]}
        >
            <View style={styles.header}>
                <Text style={styles.label}>Total Balance</Text>
                <TouchableOpacity
                    onPress={() => dispatch(toggleBalanceVisibility())}
                    hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
                >
                    <Ionicons
                        name={isHidden ? 'eye-off-outline' : 'eye-outline'}
                        size={20}
                        color={COLORS.white}
                    />
                </TouchableOpacity>
            </View>

            <Animated.Text style={[styles.balance, animatedStyle]}>
                {isHidden ? maskBalance(balance) : formatCurrency(balance)}
            </Animated.Text>

            <View style={styles.footer}>
                <View style={styles.footerItem}>
                    <Ionicons name="arrow-down-circle" size={16} color={COLORS.white} />
                    <Text style={styles.footerText}>Income</Text>
                </View>
                <View style={styles.footerItem}>
                    <Ionicons name="arrow-up-circle" size={16} color={COLORS.white} />
                    <Text style={styles.footerText}>Expense</Text>
                </View>
            </View>
        </LinearGradient>
    );
}

const styles = StyleSheet.create({
    card: {
        borderRadius: RADIUS.xl,
        padding: SPACING.lg,
        marginBottom: SPACING.lg,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: SPACING.sm,
    },
    label: {
        fontSize: FONTS.sm,
        color: 'rgba(255,255,255,0.8)',
        letterSpacing: 0.5,
    },
    balance: {
        fontSize: FONTS.xxxl,
        fontWeight: FONTS.black,
        color: COLORS.white,
        letterSpacing: -1,
        marginBottom: SPACING.md,
    },
    footer: {
        flexDirection: 'row',
        gap: SPACING.lg,
    },
    footerItem: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: SPACING.xs,
    },
    footerText: {
        fontSize: FONTS.xs,
        color: 'rgba(255,255,255,0.8)',
    },
});