// app/shared/TransactionDetailScreen.tsx
import React from "react";
import { View, Text, StyleSheet, TouchableOpacity, Share } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { TRANSACTION_CATEGORIES } from "../../src/constants";
import { COLORS, FONTS, SPACING, RADIUS } from "../../src/theme";
import { formatDate, formatTime } from "../../src/utils/date";
import { formatCurrency } from "../../src/utils/currency";

function DetailRow({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.row}>
      <Text style={styles.rowLabel}>{label}</Text>
      <Text style={styles.rowValue}>{value}</Text>
    </View>
  );
}

export default function TransactionDetailScreen({ route, navigation }: any) {
  const { transaction } = route.params;
  const category = TRANSACTION_CATEGORIES[transaction.category];
  const isCredit = transaction.type === "credit";

  const handleShare = async () => {
    await Share.share({
      message: `${transaction.title}\n${isCredit ? "+" : "-"}${formatCurrency(transaction.amount)}\nRef: ${transaction.reference}`,
    });
  };

  return (
    <SafeAreaView style={styles.container} edges={["top", "bottom"]}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={styles.backBtn}
        >
          <Ionicons name="arrow-back" size={22} color={COLORS.textPrimary} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Transaction Details</Text>
        <TouchableOpacity onPress={handleShare} style={styles.shareBtn}>
          <Ionicons name="share-outline" size={20} color={COLORS.primary} />
        </TouchableOpacity>
      </View>

      {/* Hero amount */}
      <View style={styles.hero}>
        <View
          style={[
            styles.categoryIcon,
            { backgroundColor: category.color + "20" },
          ]}
        >
          <Text style={styles.categoryIconText}>{category.icon}</Text>
        </View>
        <Text
          style={[
            styles.amount,
            { color: isCredit ? COLORS.credit : COLORS.debit },
          ]}
        >
          {isCredit ? "+" : "-"}
          {formatCurrency(transaction.amount)}
        </Text>
        <View style={styles.statusBadge}>
          <View
            style={[styles.statusDot, { backgroundColor: COLORS.success }]}
          />
          <Text style={styles.statusText}>
            {transaction.status === "success"
              ? "Successful"
              : transaction.status}
          </Text>
        </View>
      </View>

      {/* Details card */}
      <View style={styles.card}>
        <DetailRow label="Title" value={transaction.title} />
        <DetailRow label="Description" value={transaction.description} />
        {transaction.merchant && (
          <DetailRow label="Merchant" value={transaction.merchant} />
        )}
        <DetailRow label="Category" value={category.label} />
        <DetailRow label="Date" value={formatDate(transaction.timestamp)} />
        <DetailRow label="Time" value={formatTime(transaction.timestamp)} />
        <DetailRow label="Reference ID" value={transaction.reference} />
      </View>

      {/* Actions */}
      <TouchableOpacity style={styles.actionBtn} onPress={handleShare}>
        <Ionicons name="download-outline" size={18} color={COLORS.primary} />
        <Text style={styles.actionText}>Download Receipt</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.bg },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: SPACING.lg,
    paddingBottom: SPACING.md,
  },
  backBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: COLORS.bgCard,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  headerTitle: {
    fontSize: FONTS.md,
    fontWeight: FONTS.bold,
    color: COLORS.textPrimary,
  },
  shareBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: COLORS.primaryMuted,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: COLORS.borderAccent,
  },
  hero: {
    alignItems: "center",
    paddingVertical: SPACING.xl,
    gap: SPACING.sm,
  },
  categoryIcon: {
    width: 64,
    height: 64,
    borderRadius: 32,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: SPACING.xs,
  },
  categoryIconText: { fontSize: 28 },
  amount: { fontSize: FONTS.xxxl, fontWeight: FONTS.black, letterSpacing: -1 },
  statusBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    backgroundColor: COLORS.successMuted,
    paddingHorizontal: SPACING.md,
    paddingVertical: 4,
    borderRadius: RADIUS.full,
  },
  statusDot: { width: 6, height: 6, borderRadius: 3 },
  statusText: {
    fontSize: FONTS.sm,
    color: COLORS.success,
    fontWeight: FONTS.medium,
  },
  card: {
    marginHorizontal: SPACING.lg,
    backgroundColor: COLORS.bgCard,
    borderRadius: RADIUS.lg,
    padding: SPACING.lg,
    borderWidth: 1,
    borderColor: COLORS.border,
    gap: SPACING.sm,
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: SPACING.xs,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  rowLabel: { fontSize: FONTS.sm, color: COLORS.textMuted },
  rowValue: {
    fontSize: FONTS.sm,
    color: COLORS.textPrimary,
    fontWeight: FONTS.medium,
    maxWidth: "60%",
    textAlign: "right",
  },
  actionBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: SPACING.sm,
    marginHorizontal: SPACING.lg,
    marginTop: SPACING.lg,
    paddingVertical: SPACING.md,
    borderRadius: RADIUS.full,
    borderWidth: 1,
    borderColor: COLORS.primary,
  },
  actionText: {
    fontSize: FONTS.base,
    fontWeight: FONTS.semibold,
    color: COLORS.primary,
  },
});
