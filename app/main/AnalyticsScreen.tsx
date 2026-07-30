// app/main/AnalyticsScreen.tsx
import React, { useMemo } from "react";
import { View, Text, StyleSheet, ScrollView } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useTransactions } from "../../src/hooks/useTransactions";
import CategoryPieChart from "../../src/components/CategoryPieChart";
import MonthlyBarChart from "../../src/components/MonthlyBarChart";
import { TransactionCategory } from "../../src/types";
import { COLORS, FONTS, SPACING } from "../../src/theme";

const MONTH_NAMES = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

export default function AnalyticsScreen() {
  const transactions = useTransactions();

  // ── Derive category spend from real transactions ──────────
  const categorySpend = useMemo(() => {
    const debits = transactions.filter((t) => t.type === "debit");
    const grouped: Record<string, number> = {};

    debits.forEach((t) => {
      grouped[t.category] = (grouped[t.category] || 0) + t.amount;
    });

    return Object.entries(grouped)
      .map(([category, amount]) => ({
        category: category as TransactionCategory,
        amount,
      }))
      .sort((a, b) => b.amount - a.amount);
  }, [transactions]);

  // ── Derive monthly spending trend from real transactions ───
  const { monthlyData, monthLabels } = useMemo(() => {
    const now = new Date();
    // Build the last 6 months, ending with current month
    const months: { year: number; month: number; label: string }[] = [];
    for (let i = 5; i >= 0; i--) {
      const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
      months.push({
        year: d.getFullYear(),
        month: d.getMonth(),
        label: MONTH_NAMES[d.getMonth()],
      });
    }

    const debits = transactions.filter((t) => t.type === "debit");

    const totals = months.map(({ year, month }) => {
      return debits
        .filter((t) => {
          const d = new Date(t.timestamp);
          return d.getFullYear() === year && d.getMonth() === month;
        })
        .reduce((sum, t) => sum + t.amount, 0);
    });

    return {
      monthlyData: totals,
      monthLabels: months.map((m) => m.label),
    };
  }, [transactions]);

  const hasSpendingData = categorySpend.length > 0;
  const hasMonthlyData = monthlyData.some((v) => v > 0);

  return (
    <SafeAreaView style={styles.container} edges={["top", "bottom"]}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.title}>Analytics</Text>
        <Text style={styles.subtitle}>Track your spending patterns</Text>

        {!hasSpendingData ? (
          <View style={styles.emptyState}>
            <Text style={styles.emptyText}>Not enough data yet</Text>
            <Text style={styles.emptySubtext}>
              Make some transactions to see your spending breakdown
            </Text>
          </View>
        ) : (
          <>
            <CategoryPieChart data={categorySpend} />
            {hasMonthlyData && (
              <MonthlyBarChart data={monthlyData} labels={monthLabels} />
            )}
          </>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.bg },
  scrollContent: { padding: SPACING.lg, paddingBottom: SPACING.xxxl },
  title: {
    fontSize: FONTS.xl,
    fontWeight: FONTS.black,
    color: COLORS.textPrimary,
  },
  subtitle: {
    fontSize: FONTS.sm,
    color: COLORS.textSecondary,
    marginTop: 4,
    marginBottom: SPACING.lg,
  },
  emptyState: {
    alignItems: "center",
    paddingVertical: SPACING.xxl,
    gap: SPACING.sm,
  },
  emptyText: {
    fontSize: FONTS.base,
    fontWeight: FONTS.semibold,
    color: COLORS.textPrimary,
  },
  emptySubtext: {
    fontSize: FONTS.sm,
    color: COLORS.textMuted,
    textAlign: "center",
  },
});
