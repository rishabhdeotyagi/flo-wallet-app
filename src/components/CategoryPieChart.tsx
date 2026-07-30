// src/components/CategoryPieChart.tsx
import React from "react";
import { View, Text, StyleSheet } from "react-native";
import Svg, { Circle } from "react-native-svg";
import { COLORS, FONTS, SPACING, RADIUS } from "../theme";
import { TRANSACTION_CATEGORIES } from "../constants";
import { TransactionCategory } from "../types";

interface CategorySpend {
  category: TransactionCategory;
  amount: number;
}

interface Props {
  data: CategorySpend[];
}

const SIZE = 160;
const STROKE_WIDTH = 28;
const RADIUS_VAL = (SIZE - STROKE_WIDTH) / 2;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS_VAL;

export default function CategoryPieChart({ data }: Props) {
  const total = data.reduce((sum, d) => sum + d.amount, 0);

  let cumulativeOffset = 0;

  return (
    <View style={styles.container}>
      <View style={styles.chartWrapper}>
        <Svg width={SIZE} height={SIZE} viewBox={`0 0 ${SIZE} ${SIZE}`}>
          <Circle
            cx={SIZE / 2}
            cy={SIZE / 2}
            r={RADIUS_VAL}
            stroke={COLORS.bgElevated}
            strokeWidth={STROKE_WIDTH}
            fill="none"
          />

          {data.map((item) => {
            const percentage = item.amount / total;
            const segmentLength = percentage * CIRCUMFERENCE;
            const offset = cumulativeOffset;
            cumulativeOffset += segmentLength;

            return (
              <Circle
                key={item.category}
                cx={SIZE / 2}
                cy={SIZE / 2}
                r={RADIUS_VAL}
                stroke={TRANSACTION_CATEGORIES[item.category].color}
                strokeWidth={STROKE_WIDTH}
                strokeDasharray={`${segmentLength} ${CIRCUMFERENCE}`}
                strokeDashoffset={-offset}
                strokeLinecap="butt"
                fill="none"
                rotation="-90"
                origin={`${SIZE / 2}, ${SIZE / 2}`}
              />
            );
          })}
        </Svg>

        <View style={styles.centerLabel}>
          <Text style={styles.centerAmount}>
            ₹{total.toLocaleString("en-IN")}
          </Text>
          <Text style={styles.centerText}>Total Spent</Text>
        </View>
      </View>

      <View style={styles.legend}>
        {data.map((item) => {
          const cat = TRANSACTION_CATEGORIES[item.category];
          const pct = ((item.amount / total) * 100).toFixed(0);
          return (
            <View key={item.category} style={styles.legendRow}>
              <View
                style={[styles.legendDot, { backgroundColor: cat.color }]}
              />
              <Text style={styles.legendLabel}>{cat.label}</Text>
              <Text style={styles.legendPercent}>{pct}%</Text>
            </View>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: COLORS.bgCard,
    borderRadius: RADIUS.lg,
    padding: SPACING.lg,
    marginBottom: SPACING.lg,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  chartWrapper: {
    alignItems: "center",
    justifyContent: "center",
    marginBottom: SPACING.lg,
  },
  centerLabel: {
    position: "absolute",
    alignItems: "center",
  },
  centerAmount: {
    fontSize: FONTS.lg,
    fontWeight: FONTS.black,
    color: COLORS.textPrimary,
  },
  centerText: { fontSize: FONTS.xs, color: COLORS.textMuted, marginTop: 2 },
  legend: { gap: SPACING.xs },
  legendRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: SPACING.sm,
    paddingVertical: 4,
  },
  legendDot: { width: 10, height: 10, borderRadius: 5 },
  legendLabel: { flex: 1, fontSize: FONTS.sm, color: COLORS.textSecondary },
  legendPercent: {
    fontSize: FONTS.sm,
    fontWeight: FONTS.semibold,
    color: COLORS.textPrimary,
  },
});
