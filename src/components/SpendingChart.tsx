// src/components/SpendingChart.tsx
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Svg, { Path, Circle, Defs, LinearGradient as SvgGradient, Stop } from 'react-native-svg';
import { COLORS, FONTS, SPACING, RADIUS } from '../theme';

interface Props {
    data: number[];
    labels: string[];
}

export default function SpendingChart({ data, labels }: Props) {
    const W = 320, H = 100;
    const pad = 10;
    const max = Math.max(...data);
    const min = Math.min(...data);
    const range = max - min || 1;

    const points = data.map((v, i) => [
        pad + (i / (data.length - 1)) * (W - pad * 2),
        pad + (H - pad * 2) - ((v - min) / range) * (H - pad * 2),
    ]);

    const linePath = points.map(([x, y], i) => `${i === 0 ? 'M' : 'L'}${x},${y}`).join(' ');
    const areaPath = `${linePath} L${points[points.length - 1][0]},${H} L${points[0][0]},${H} Z`;

    return (
        <View style={styles.card}>
            <View style={styles.header}>
                <Text style={styles.title}>This Week's Spending</Text>
                <Text style={styles.subtitle}>Last 7 days</Text>
            </View>

            <Svg width="100%" height={H} viewBox={`0 0 ${W} ${H}`}>
                <Defs>
                    <SvgGradient id="areaGrad" x1="0" y1="0" x2="0" y2="1">
                        <Stop offset="0%" stopColor={COLORS.primary} stopOpacity={0.3} />
                        <Stop offset="100%" stopColor={COLORS.primary} stopOpacity={0} />
                    </SvgGradient>
                </Defs>
                <Path d={areaPath} fill="url(#areaGrad)" />
                <Path d={linePath} stroke={COLORS.primary} strokeWidth={2} fill="none" />
                {points.map(([x, y], i) => (
                    <Circle key={i} cx={x} cy={y} r={3} fill={COLORS.primary} />
                ))}
            </Svg>

            <View style={styles.labelsRow}>
                {labels.map((label, i) => (
                    <Text key={i} style={styles.dayLabel}>{label}</Text>
                ))}
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    card: {
        backgroundColor: COLORS.bgCard,
        borderRadius: RADIUS.lg,
        padding: SPACING.lg,
        marginBottom: SPACING.lg,
        borderWidth: 1,
        borderColor: COLORS.border,
    },
    header: { marginBottom: SPACING.sm },
    title: { fontSize: FONTS.base, fontWeight: FONTS.semibold, color: COLORS.textPrimary },
    subtitle: { fontSize: FONTS.xs, color: COLORS.textMuted, marginTop: 2 },
    labelsRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginTop: SPACING.xs,
        paddingHorizontal: 4,
    },
    dayLabel: { fontSize: FONTS.xs, color: COLORS.textMuted },
});