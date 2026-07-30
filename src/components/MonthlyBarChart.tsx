// src/components/MonthlyBarChart.tsx
import React from "react";
import { View, Text, StyleSheet } from "react-native";
import Svg, { Rect } from "react-native-svg";
import { COLORS, FONTS, SPACING, RADIUS } from "../theme";

interface Props {
  data: number[];
  labels: string[];
}

export default function MonthlyBarChart({ data, labels }: Props) {
  const W = 320,
    H = 140;
  const pad = 20;
  const max = Math.max(...data, 1); // guard against all-zero data
  const barWidth = ((W - pad * 2) / data.length) * 0.6;
  const gap = (W - pad * 2) / data.length;

  return (
    <View style={styles.card}>
      <Text style={styles.title}>Monthly Spending Trend</Text>

      <Svg width="100%" height={H} viewBox={`0 0 ${W} ${H}`}>
        {data.map((value, i) => {
          const barHeight = (value / max) * (H - pad * 2);
          const x = pad + i * gap + (gap - barWidth) / 2;
          const y = H - pad - barHeight;

          return (
            <Rect
              key={i}
              x={x}
              y={y}
              width={barWidth}
              height={barHeight}
              rx={4}
              fill={COLORS.primary}
              opacity={i === data.length - 1 ? 1 : 0.5}
            />
          );
        })}
      </Svg>

      <View style={styles.labelsRow}>
        {labels.map((label, i) => (
          <Text key={i} style={styles.monthLabel}>
            {label}
          </Text>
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
  title: {
    fontSize: FONTS.base,
    fontWeight: FONTS.semibold,
    color: COLORS.textPrimary,
    marginBottom: SPACING.sm,
  },
  labelsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: SPACING.xs,
    paddingHorizontal: 4,
  },
  monthLabel: { fontSize: FONTS.xs, color: COLORS.textMuted },
});
